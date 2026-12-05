// This client uses only a Supabase publishable/legacy anon key and the user's
// access token. It never accepts a service role key and never stores sessions.
export class TreeraApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export function createTreeraApi({url, publishableKey, getToken, fetchImpl=globalThis.fetch}) {
  const origin=new URL(url);
  if (origin.protocol!=="https:" || !/^[a-z0-9]+\.supabase\.co$/.test(origin.hostname) ||
      origin.port || origin.username || origin.password || origin.pathname!=="/" || origin.search || origin.hash) {
    throw new Error("Geçerli bir Supabase proje URL’si gerekli (https://…supabase.co).");
  }
  const key=String(publishableKey||"").trim();
  let legacyRole="";
  if(key.startsWith("eyJ")) {
    try{legacyRole=JSON.parse(atob(key.split(".")[1].replaceAll("-","+").replaceAll("_","/"))).role}catch{}
  }
  if(!/^sb_publishable_[a-z0-9_-]+$/i.test(key)&&legacyRole!=="anon") {
    throw new Error("Yalnız publishable veya eski anon anahtarı kullanılabilir.");
  }
  if(typeof getToken!=="function")throw new Error("Kullanıcı oturumu sağlayıcısı gerekli.");
  async function request(path,{query,method="GET",body}={}){
    const token=await getToken();
    if(typeof token!=="string"||!token.trim())throw new TreeraApiError(401,"no_session","Oturum açman gerekiyor.");
    const endpoint=new URL("/rest/v1/"+path,origin);
    for(const [k,v] of Object.entries(query||{}))if(v!=null)endpoint.searchParams.append(k,String(v));
    const res=await fetchImpl(endpoint,{
      method,credentials:"omit",redirect:"error",cache:"no-store",
      headers:{apikey:key,Authorization:"Bearer "+token,Accept:"application/json",...(body?{"Content-Type":"application/json"}:{})},
      ...(body?{body:JSON.stringify(body)}:{})
    });
    const payload=await res.json().catch(()=>null);
    if(!res.ok) {
      const code=payload?.code;
      const message=code==="40001"?"Kart değişti. Yenileyip yeniden dene.":
        res.status===401?"Oturum sona erdi. Yeniden giriş yap.":
        res.status===403||code==="42501"?"Bu kart veya işlem için yetkin yok.":
        code==="22023"?"Kartın durumu veya not bu işleme uygun değil.":"İşlem tamamlanamadı.";
      throw new TreeraApiError(res.status,code||"request_failed",message);
    }
    return payload;
  }
  const uuid=v=>/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(v||"");
  const time=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/.test(v)&&Number.isFinite(Date.parse(v));
  return {
    listBrands:()=>request("treera_brands",{query:{select:"id,slug,name",order:"name.asc"}}),
    listContent:({brandId,start,end})=>{
      if(!uuid(brandId)||!time(start)||!time(end)||Date.parse(end)<=Date.parse(start))throw new Error("Geçerli marka ve tarih aralığı gerekli.");
      return request("treera_content",{query:{
        select:"id,brand_id,code,title,platform,format,publish_at,brief,caption,asset_url,status,version",
        brand_id:"eq."+brandId,publish_at:"gte."+start,and:"(publish_at.lt."+end+")",order:"publish_at.asc,id.asc"
      }});
    },
    listReviewEvents:contentId=>{
      if(!uuid(contentId))throw new Error("Geçerli içerik kimliği gerekli.");
      return request("treera_review_events",{query:{select:"action,note,version,created_at",content_id:"eq."+contentId,order:"version.asc"}});
    },
    decide:({id,action,version,note=""})=>{
      if(!uuid(id)||!["submit","revise","approve"].includes(action)||!Number.isInteger(version)||version<0||typeof note!=="string"||note.trim().length>1000||(action==="revise"&&!note.trim()))throw new Error("İşlem, kart sürümü veya not geçersiz.");
      return request("rpc/treera_review",{method:"POST",body:{p_content:id,p_action:action,p_expected_version:version,p_note:note.trim()}});
    }
  };
}
