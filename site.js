/* index.html davranış katmanı. Sayfa stilleri eşleşen CSS dosyasında. */
// State values
    let currentLang = 'tr';
    let isDarkMode = true;
    let selectedGeo = 3;
    let selectedLevel = 'Full AI';
    let currentBudget = 1000;

    // Translation Pack
    const translations = {
      tr: {
        eyebrow: "Strateji · Tasarım · Yazılım · Marketing",
        titleMain: "The Impact",
        titleEm: "Ecosystem.",
        heroSub: "Dijital pazarlama, PR, yazılım geliştirme ve marka mimarisini tek merkezden yöneten büyüme platformu. Projenle gel veya ekosisteme katıl.",
        readManifesto: "Proje Teslim Et",
        exploreVectors: "Ekosistemi Keşfet",
        tag00: "00 — Vizyon & Sistem",
        title00Main: "Bir Ajans Değil,",
        title00Em: "Bir Ekosistem.",
        manifestoLead: "Treera; sermaye, tasarım ve yazılımı tek çatı altında yöneten sistematik bir etki platformudur.",
        manifestoText: "Geleneksel ajans modellerini geride bırakıyoruz. Dijital pazarlama ve yazılım geliştirmeden marka kimliğine, ulusal TV kanallarına uzanan medya bağlantılarından hukuki danışmanlığa kadar tüm büyüme süreçlerini tek merkezden koordine ediyoruz. Bu yapının temeli insan — projeni taşıyan her uzman, her ekip üyesi ekosistemi birlikte inşa eder.",
        manifestoCallout: "Bu bir söylem değil; çalışma biçimimizin ta kendisi.",
        tag01: "01 — Hizmetlerimiz",
        title01Main: "Ne Yapıyoruz,",
        title01Em: "Nasıl Yapıyoruz?",
        exp01Sub: "Pazarlama, yazılım ve marka alanlarında uçtan uca hizmet sunuyoruz — her biri somut çıktılarla.",
        tag02: "02 — Ekosistem Yapısı",
        title02Main: "Operasyonel",
        title02Em: "Bileşenler",
        nodes02Sub: "Treera ekosistemi 8 bağımsız ama entegre çalışan birimden oluşur. Her birim kendi alanında uzmanlaşmış, hepsi aynı çatı altında koordine edilir.",
        tag03: "03 — İletişim",
        title03Main: "Projenle Gel",
        title03Em: "veya Ekosisteme Katıl",
        contactSub: "Bir proje teslim etmek ya da ekosisteme dahil olmak için talebini ilet. Her başvuru 48 saat içinde değerlendirilir.",
        navVision: "Vizyon",
        navServices: "Hizmetler",
        navForWhom: "Kimler İçin",
        navContact: "İletişim",
        forwhomTag: "Kimler İçin?",
        forwhomTitle: "Doğru Adres",
        forwhomTitleEm: "Senin İçin mi?",
        forwhomSub: "Treera; büyümeye hazır markalara, pazara çıkmak isteyen girişimlere ve dijital dönüşüm arayan kurumlara stratejik ortaklık sunar.",
        forwhom1Tag: "Girişimler", forwhom1Title: "Pazara Çıkan Startuplar", forwhom1Desc: "Ürününü doğru kitleye taşımak, marka kimliği oluşturmak ve ilk büyüme momentumunu yakalamak isteyen erken aşama girişimler.",
        forwhom2Tag: "Büyüyen Markalar", forwhom2Title: "Ölçeklenmek İsteyen Şirketler", forwhom2Desc: "Dijital varlığını güçlendirmek, yeni pazarlara açılmak ve pazarlama harcamalarından daha fazla getiri elde etmek isteyen köklü markalar.",
        forwhom3Tag: "Kurumlar", forwhom3Title: "Dijital Dönüşüm Arayan Kurumlar", forwhom3Desc: "Operasyonlarını dijitalleştirmek, otomasyon kazanmak ve kurumsal dijital altyapısını yeniden yapılandırmak isteyen köklü kuruluşlar.",
        forwhom4Tag: "Global Hedefler", forwhom4Title: "Global Pazara Açılan Şirketler", forwhom4Desc: "Uluslararası marka konumlandırması, çok pazarlı PR stratejisi ve global ölçekte dijital büyüme hedefleyen şirketler.",
        lblIdentity: "İsim / Kurum",
        placeholderIdentity: "Adınız veya kurumunuz",
        lblEmail: "E-posta Adresi",
        lblMessage: "Mesajınız",
        placeholderMessage: "Ekosisteme nasıl katkı sağlamak istediğinizi paylaşın...",
        placeholderMessageProject: "Projenizin kapsamı, hedefleri ve beklentileriniz...",
        pathEcosystem: "Ekosisteme Katıl",
        pathProject: "Proje Teslim Et",
        transmitBtn: "Talebi İlet",
        toastSuccess: "✓ TALEBİN ALINDI. 48 SAAT İÇİNDE GERİ DÖNECEĞİZ.",

        top: "Yukarı",
        footerCopy: "© 2026 TREERA. TÜM HAKLARI SAKLIDIR. Çalışan her insan bu ekosistemi kurar.",
        calcTitle: "Büyüme Potansiyelinizi Hesaplayın",
        calcTag: "ETKİ SİMÜLATÖRÜ",
        calcSub: "Yıllık operasyonel bütçenizi ve hedef pazar sayınızı seçin. Simülatör, Treera ekosistemiyle çalışıldığında elde edilebilecek tahmini büyüme değerini, kazanılan operasyonel kapasiteyi ve ölçek skorunu hesaplar. Sonuçlar tarihsel proje verilerimize dayalı tahminlerdir.",
        calcBudget: "Yıllık Operasyonel Bütçe (USD)",
        calcGeos: "Hedef Pazar Sayısı",
        calcAutoLevel: "Entegrasyon Seviyesi",
        calcStandard: "Standart",
        calcAdvAI: "Tam Ekosistem",
        calcEstGain: "Tahmini Yıllık Etki Artışı",
        calcHoursSaved: "Aylık Kazanılan Operasyonel Kapasite",
        calcScore: "Ekosistem Uyum Skoru",
        calcCTA: "Senaryoyu birlikte değerlendirelim",
        calcAssumptions: "Bu bir örnek senaryodur. Sonuçlar sabit varsayımlara dayanır; gerçek performans tahmini veya garanti değildir.",
        portalText: "Portal · Demo",
        contact: "İletişim",
        footerPrivacy: "Aydınlatma Metni",
        cookieText: "Sitemiz, deneyiminizi iyileştirmek için yalnızca tema ve dil tercihleriniz gibi sınırlı çerez/yerel depolama kullanır; reklam veya izleme çerezi kullanmayız. Detaylar için",
        cookieLink: "Aydınlatma Metni & Çerez Politikası",
        cookieText2: "'nı inceleyebilirsiniz.",
        cookieAccept: "Kabul Et",
        cookieReject: "Reddet",
        navJoin: "Bize Katıl",
        joinTag: "04 — Bize Katıl",
        joinTitleMain: "Gelişmelerimizden",
        joinTitleEm: "Haberdar Ol",
        joinSub: "Yeni hizmetler, ekosistem duyuruları ve büyüme içgörüleri — ayda en fazla bir e-posta, asla spam yok.",
        joinBtn: "Katıl",
        joinConsentPre: "'ni okudum; gelişmeler hakkında e-posta almayı kabul ediyorum.",
        joinConsentLink: "Aydınlatma Metni",
        joinSuccess: "✓ KAYDIN ALINDI. GELİŞMELERİ E-POSTAYLA PAYLAŞACAĞIZ.",
        toastError: "✗ GÖNDERİM BAŞARISIZ OLDU. LÜTFEN TEKRAR DENEYİN.",
      },
      en: {
        eyebrow: "Strategy · Design · Software · Marketing",
        titleMain: "The Impact",
        titleEm: "Ecosystem.",
        heroSub: "Digital marketing, PR, software development, and brand architecture — managed from a single center. Bring your project or join the ecosystem.",
        readManifesto: "Deliver a Project",
        exploreVectors: "Explore the Ecosystem",
        tag00: "00 — Vision & System",
        title00Main: "Not an Agency.",
        title00Em: "An Ecosystem.",
        manifestoLead: "Treera is a systematic impact platform managing capital, design, and software under one roof.",
        manifestoText: "We leave traditional agency models behind. From digital marketing to software development, brand identity to legal consulting, and media connections reaching national TV networks — every growth process coordinated from a single center. The foundation of this system is people — every expert, every team member builds the ecosystem together.",
        manifestoCallout: "This is not a declaration; it is simply how we work.",
        tag01: "01 — Our Services",
        title01Main: "What We Do,",
        title01Em: "How We Do It.",
        exp01Sub: "End-to-end services across marketing, software, and brand — each with concrete deliverables.",
        tag02: "02 — Ecosystem Structure",
        title02Main: "Operational",
        title02Em: "Components",
        nodes02Sub: "The Treera ecosystem consists of 8 independent but integrated units. Each specializes in its own domain, all coordinated under one roof.",
        tag03: "03 — Contact",
        title03Main: "Bring Your Project",
        title03Em: "or Join the Ecosystem",
        contactSub: "Submit a project or apply to join the ecosystem. Every request is reviewed within 48 hours.",
        navVision: "Vision",
        navServices: "Services",
        navForWhom: "Who It's For",
        navContact: "Contact",
        forwhomTag: "Who Is It For?",
        forwhomTitle: "Is This the Right",
        forwhomTitleEm: "Place for You?",
        forwhomSub: "Treera offers strategic partnership to growth-ready brands, startups going to market, and institutions seeking digital transformation.",
        forwhom1Tag: "Startups", forwhom1Title: "Early-Stage Companies", forwhom1Desc: "Early-stage ventures looking to reach the right audience, build brand identity, and capture initial growth momentum.",
        forwhom2Tag: "Growing Brands", forwhom2Title: "Companies Ready to Scale", forwhom2Desc: "Established brands looking to strengthen their digital presence, expand into new markets, and get more from their marketing spend.",
        forwhom3Tag: "Institutions", forwhom3Title: "Enterprises Seeking Digital Transformation", forwhom3Desc: "Established organizations looking to digitize operations, gain automation, and rebuild their corporate digital infrastructure.",
        forwhom4Tag: "Global Ambitions", forwhom4Title: "Companies Targeting Global Markets", forwhom4Desc: "Companies pursuing international brand positioning, multi-market PR strategy, and digital growth at a global scale.",
        lblIdentity: "Name / Organization",
        placeholderIdentity: "Your name or organization",
        lblEmail: "Email Address",
        lblMessage: "Your Message",
        placeholderMessage: "Share how you'd like to contribute to the ecosystem...",
        placeholderMessageProject: "Your project scope, objectives, and expectations...",
        pathEcosystem: "Join Ecosystem",
        pathProject: "Deliver a Project",
        transmitBtn: "Transmit Request",
        toastSuccess: "✓ REQUEST RECEIVED. WE'LL BE IN TOUCH WITHIN 48 HOURS.",

        top: "Top",
        footerCopy: "© 2026 TREERA. ALL RIGHTS RESERVED. Every person who works here builds this ecosystem.",
        calcTitle: "Calculate Your Growth Potential",
        calcTag: "IMPACT SIMULATOR",
        calcSub: "Select your annual operational budget and number of target markets. The simulator calculates estimated growth value, operational capacity gained, and scale score when working with the Treera ecosystem. Results are estimates based on historical project data.",
        calcBudget: "Annual Operational Budget (USD)",
        calcGeos: "Number of Target Markets",
        calcAutoLevel: "Integration Level",
        calcStandard: "Standard",
        calcAdvAI: "Full Ecosystem",
        calcEstGain: "Estimated Annual Impact Growth",
        calcHoursSaved: "Monthly Operational Capacity Gained",
        calcScore: "Ecosystem Alignment Score",
        calcCTA: "Discuss this scenario with us",
        calcAssumptions: "This example uses fixed assumptions. It is not a forecast or a guarantee of actual performance.",
        portalText: "Portal · Demo",
        contact: "Contact",
        footerPrivacy: "Privacy Notice",
        cookieText: "We only use limited cookies/local storage (such as your theme and language preferences) to improve your experience; we do not use advertising or tracking cookies. For details, see our",
        cookieLink: "Privacy Notice & Cookie Policy",
        cookieText2: ".",
        cookieAccept: "Accept",
        cookieReject: "Decline",
        navJoin: "Join Us",
        joinTag: "04 — Join Us",
        joinTitleMain: "Stay Informed About",
        joinTitleEm: "Our Updates",
        joinSub: "New services, ecosystem announcements, and growth insights — at most one email per month, never spam.",
        joinBtn: "Join",
        joinConsentPre: " — I have read it and agree to receive email updates.",
        joinConsentLink: "Privacy Notice",
        joinSuccess: "✓ YOU'RE ON THE LIST. WE'LL SHARE UPDATES BY EMAIL.",
        toastError: "✗ SUBMISSION FAILED. PLEASE TRY AGAIN.",
      }
    };

    const expertiseData = [
      {
        num: "01 // DİJİTAL PAZARLAMA & PR",
        titleTr: "Pazarlama & Medya Stratejisi",
        titleEn: "Marketing & Media Strategy",
        descTr: "Algoritma odaklı sosyal medya yönetimi, içerik üretimi ve stratejik PR operasyonları. Doğru mesaj, doğru anda, doğru kitleye.",
        descEn: "Algorithm-driven social media management, content production, and strategic PR operations. The right message, at the right moment, to the right audience.",
        itemsTr: ["Sosyal medya yönetimi & büyüme", "İçerik stratejisi & üretim", "Influencer & medya ilişkileri", "Ücretli reklam & bütçe optimizasyonu", "Ulusal TV & medya bağlantıları"],
        itemsEn: ["Social media management & growth", "Content strategy & production", "Influencer & media relations", "Paid advertising & budget optimization", "National TV & media connections"]
      },
      {
        num: "02 // YAZILIM & AI ENTEGRASYONU",
        titleTr: "Web, Uygulama & AI Sistemler",
        titleEn: "Web, App & AI Systems",
        descTr: "Yüksek performanslı web siteleri, mobil uygulamalar ve yapay zeka entegrasyonlu dijital ürünler. Otomasyon ile manuel iş yükünü sıfıra indiriyoruz.",
        descEn: "High-performance websites, mobile applications, and AI-integrated digital products. Automation brings manual workload to zero.",
        itemsTr: ["Kurumsal web sitesi geliştirme", "Mobil uygulama (iOS & Android)", "SaaS ürün geliştirme", "AI & otomasyon entegrasyonu", "API geliştirme & sistem entegrasyonu"],
        itemsEn: ["Corporate website development", "Mobile apps (iOS & Android)", "SaaS product development", "AI & automation integration", "API development & system integration"]
      },
      {
        num: "03 // MARKA, TASARIM & HUKUK",
        titleTr: "Kimlik, Tasarım & Hukuki Destek",
        titleEn: "Identity, Design & Legal Support",
        descTr: "Marka kimliği, görsel tasarım ve büyüme stratejisinin yanı sıra şirket kuruluşundan sözleşmelere kadar kapsamlı hukuki danışmanlık sunuyoruz.",
        descEn: "Brand identity, visual design, and growth strategy — alongside comprehensive legal consulting from company formation to contract management.",
        itemsTr: ["Marka kimliği & logo tasarımı", "UI/UX & ürün tasarımı", "Kreatif prodüksiyon", "Şirket kuruluşu & ticari hukuk", "Sözleşme & iş geliştirme hukuku"],
        itemsEn: ["Brand identity & logo design", "UI/UX & product design", "Creative production", "Company formation & commercial law", "Contracts & business development law"]
      }
    ];

    const nodesData = [
      {
        num: "NODE // 01",
        focusTr: "Ekosistem Çekirdeği",
        focusEn: "Ecosystem Core",
        scopeTr: "Stratejik mimari, karar mekanizmaları ve tüm ekosistem bileşenlerinin merkezi koordinasyonu.",
        scopeEn: "Strategic architecture, decision mechanisms, and central coordination of all ecosystem components.",
        active: true
      },
      {
        num: "NODE // 02",
        focusTr: "Dijital Pazarlama & PR",
        focusEn: "Digital Marketing & PR",
        scopeTr: "Gündem odaklı içerik, sosyal medya yönetimi ve stratejik medya konumlandırması. Pazar nabzını takip ederek büyüme.",
        scopeEn: "Trend-driven content, social media management, and strategic media positioning. Growth built on real-time market intelligence.",
        active: true
      },
      {
        num: "NODE // 03",
        focusTr: "AI Destekli Yazılım & App",
        focusEn: "AI-Powered Software & Apps",
        scopeTr: "Yapay zeka entegrasyonlu web siteleri, mobil uygulamalar ve SaaS ürünleri. Dijital ürünleri hızla hayata geçiriyoruz.",
        scopeEn: "AI-integrated websites, mobile applications, and SaaS products. We bring digital products to life rapidly.",
        active: true
      },
      {
        num: "NODE // 04",
        focusTr: "Ekip Sistemleri & Yan Haklar",
        focusEn: "Team Systems & Benefits",
        scopeTr: "Çalışan yan hak yapılandırması, psikolojik destek, kariyer gelişim programları ve iç iletişim sistemleri. Her ekip üyesinin kıymetli olduğu bir çalışma kültürünün operasyonel altyapısı.",
        scopeEn: "Employee benefit structuring, psychological support, career development programs, and internal communication systems. The operational backbone of a culture where every team member matters.",
        active: true
      },
      {
        num: "NODE // 05",
        focusTr: "Kreatif Prodüksiyon",
        focusEn: "Creative Production",
        scopeTr: "Fotoğraf, video ve içerik prodüksiyonu. Markaların hikayelerini görsel dile çeviren stüdyo.",
        scopeEn: "Photography, video, and content production — a studio that translates brand stories into visual language.",
        active: true
      },
      {
        num: "NODE // 06",
        focusTr: "Sürdürülebilir Lüks",
        focusEn: "Sustainable Luxury",
        scopeTr: "Çevre dostu, yüksek kaliteli D2C ürün geliştirme ve global lüks pazar konumlandırması.",
        scopeEn: "Eco-conscious, high-quality D2C product development and global luxury market positioning.",
        active: true
      },
      {
        num: "NODE // 07",
        focusTr: "Lojistik Destek",
        focusEn: "Logistics Support",
        scopeTr: "Tedarik zinciri optimizasyonu ve operasyonel lojistik danışmanlığı.",
        scopeEn: "Supply chain optimization and operational logistics consulting.",
        active: true
      },
      {
        num: "NODE // 08",
        focusTr: "Medya & TV Kanalları",
        focusEn: "Media & TV Networks",
        scopeTr: "Ulusal televizyon kanallarına uzanan medya bağlantıları. Marka ve içeriklerin geniş kitlelere ulaşması için TV yayın ortaklıkları ve görünürlük stratejileri.",
        scopeEn: "Media connections extending to national television networks. TV broadcast partnerships and visibility strategies to reach mass audiences.",
        active: true
      }
    ];

    // Scroll snap handler
    function scrollToSec(id) {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }
    }

    // Toggle language trigger
    document.getElementById('lang-btn').addEventListener('click', () => {
      currentLang = currentLang === 'tr' ? 'en' : 'tr';
      document.getElementById('lang-btn').innerText = currentLang === 'tr' ? 'EN' : 'TR';
      document.documentElement.setAttribute('lang', currentLang);
      syncUI();
    });

    // Theme Toggle Functionality
    document.getElementById('theme-btn').addEventListener('click', () => {
      isDarkMode = !isDarkMode;
      applyTheme();
    });

    function applyTheme() {
      const root = document.documentElement;
      const body = document.body;
      const sunIcon = document.getElementById('sun-icon');
      const moonIcon = document.getElementById('moon-icon');

      const logoDark = document.getElementById('logo-dark');
      const logoLight = document.getElementById('logo-light');

      if (isDarkMode) {
        root.setAttribute('data-theme', 'dark');
        root.classList.add('dark');
        body.className = "dark-theme";
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
        if (logoDark) logoDark.style.display = 'block';
        if (logoLight) logoLight.style.display = 'none';
      } else {
        root.setAttribute('data-theme', 'light');
        root.classList.remove('dark');
        body.className = "light-theme";
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
        if (logoDark) logoDark.style.display = 'none';
        if (logoLight) logoLight.style.display = 'block';
      }
      localStorage.setItem('treera-theme', isDarkMode ? 'dark' : 'light');
    }

    // Calculator updates
    // ── CALCULATOR ─────────────────────────────────────────────────────────
    function fmtMoney(n) {
      if (n >= 1000000) return '$' + (n/1000000).toFixed(1) + 'M';
      if (n >= 1000)    return '$' + Math.round(n/1000) + 'K';
      return '$' + n.toLocaleString('en-US');
    }

    function updateCalculatorMetrics() {
      const isAI    = selectedLevel === 'Full AI';
      const geoMult = 1 + (selectedGeo - 1) * 0.09;
      const aiMult  = isAI ? 1 : 0.52;

      const baseRate = 0.28 + (isAI ? 0.14 : 0);
      const estGain  = Math.round(currentBudget * baseRate * geoMult);
      const gainEl   = document.getElementById('res-est-gain');
      if (gainEl) gainEl.innerText = fmtMoney(estGain) + ' / yıl';

      const baseHours  = 80 + Math.round((currentBudget / 1000000) * 240);
      const hoursSaved = Math.round(baseHours * selectedGeo * aiMult);
      const hoursEl    = document.getElementById('res-hours-saved');
      if (hoursEl) hoursEl.innerText = hoursSaved + ' saat / ay';

      const budgetScore = Math.min(Math.log10(Math.max(currentBudget,1000) / 1000) * 6, 18);
      const score       = Math.min(Math.round(68 + budgetScore + (isAI ? 14 : 5) + Math.min(selectedGeo * 1.2, 8)), 99);
      const scoreEl     = document.getElementById('res-score');
      const barEl       = document.getElementById('res-score-bar');
      if (scoreEl) scoreEl.innerText = score + '%';
      if (barEl)   barEl.style.width = score + '%';
    }

    function setGeo(val) {
      selectedGeo = val;
      document.querySelectorAll('.geo-btn').forEach(btn => {
        btn.style.background = 'transparent';
        btn.style.color = 'var(--text)';
        btn.style.borderColor = 'var(--border)';
      });
      const activeBtn = document.getElementById('geo-btn-' + val);
      if (activeBtn) {
        activeBtn.style.background = 'var(--accent2)';
        activeBtn.style.color = 'var(--bg)';
        activeBtn.style.borderColor = 'var(--accent2)';
      }
      updateCalculatorMetrics();
    }

    function setLevel(lvl) {
      selectedLevel = lvl;
      const stdBtn = document.getElementById('level-btn-std');
      const aiBtn  = document.getElementById('level-btn-ai');
      if (!stdBtn || !aiBtn) return;
      [stdBtn, aiBtn].forEach(b => {
        b.style.background   = 'transparent';
        b.style.color        = 'var(--text2)';
        b.style.borderColor  = 'var(--border)';
      });
      const target = lvl === 'Standard' ? stdBtn : aiBtn;
      target.style.background  = 'var(--accent2)';
      target.style.color       = 'var(--bg)';
      target.style.borderColor = 'var(--accent2)';
      updateCalculatorMetrics();
    }

    const budgetRange = document.getElementById('budget-range');
    if (budgetRange) {
      budgetRange.addEventListener('input', (e) => {
        currentBudget = Number(e.target.value);
        const displayEl = document.getElementById('calc-budget-value');
        if (displayEl) displayEl.innerText = '$' + currentBudget.toLocaleString('en-US');
        updateCalculatorMetrics();
      });
    }

        // Two-path selector
    let currentPath = 'project';
    function setPath(path) {
      currentPath = path;
      const pack = translations[currentLang];
      const ecoBtn = document.getElementById('path-ecosystem');
      const projBtn = document.getElementById('path-project');
      const msgArea = document.getElementById('form-message');
      document.getElementById('form-path').value = path;

      const serviceWrapper = document.getElementById('form-service-wrapper');
      const expertiseWrapper = document.getElementById('form-expertise-wrapper');

      if (path === 'ecosystem') {
        ecoBtn.style.background = 'var(--accent2)';
        ecoBtn.style.color = 'var(--bg)';
        ecoBtn.style.borderColor = 'var(--accent2)';
        projBtn.style.background = 'transparent';
        projBtn.style.color = 'var(--text2)';
        projBtn.style.borderColor = 'var(--border)';
        if (msgArea) msgArea.placeholder = pack.placeholderMessage;
        if (serviceWrapper) serviceWrapper.classList.add('hidden');
        if (expertiseWrapper) expertiseWrapper.classList.remove('hidden');
      } else {
        projBtn.style.background = 'var(--accent2)';
        projBtn.style.color = 'var(--bg)';
        projBtn.style.borderColor = 'var(--accent2)';
        ecoBtn.style.background = 'transparent';
        ecoBtn.style.color = 'var(--text2)';
        ecoBtn.style.borderColor = 'var(--border)';
        if (msgArea) msgArea.placeholder = pack.placeholderMessageProject;
        if (serviceWrapper) serviceWrapper.classList.remove('hidden');
        if (expertiseWrapper) expertiseWrapper.classList.add('hidden');
      }
    }

    // ── FORM GÖNDERİMİ (Web3Forms — mailler kayıtlı adrese düşer) ──────────
    // Anahtar, web3forms.com üzerinde e-posta adresinize bağlı olarak üretilir.
    const WEB3FORMS_ACCESS_KEY = '201c704b-9aa9-45d6-a9c3-6b513e9bae18';

    async function sendToWeb3Forms(payload) {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, ...payload })
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Form gönderilemedi');
      return data;
    }

    function showToast(text) {
      document.getElementById('toast-text').innerText = text;
      const toast = document.getElementById('success-toast');
      toast.classList.remove('hidden');
      setTimeout(() => {
        toast.classList.remove('translate-y-12', 'opacity-0');
        toast.classList.add('translate-y-0', 'opacity-100');
      }, 50);
      setTimeout(hideToast, 5000);
    }

    // İletişim formu — gerçek gönderim
    document.getElementById('contact-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      // Honeypot doluysa sessizce çık (bot olası) — başarı taklidi yap
      const hp = document.getElementById('form-botcheck');
      if (hp && hp.value) { return; }
      const pack = translations[currentLang];
      const btn = document.getElementById('btn-submit-form');
      const original = btn.innerText;
      btn.innerText = '...';
      btn.disabled = true;

      try {
        await sendToWeb3Forms({
          subject: 'Treera — Yeni Başvuru (' + (currentPath === 'project' ? 'Proje' : 'Ekosistem') + ')',
          from_name: 'Treera Website',
          path: currentPath,
          name: document.getElementById('form-name').value,
          email: document.getElementById('form-email').value,
          service: document.getElementById('form-service').value,
          expertise: document.getElementById('form-expertise').value,
          message: document.getElementById('form-message').value
        });
        showToast(pack.toastSuccess);
        document.getElementById('form-name').value = '';
        document.getElementById('form-email').value = '';
        document.getElementById('form-message').value = '';
      } catch (err) {
        showToast(pack.toastError);
      } finally {
        btn.innerText = original;
        btn.disabled = false;
      }
    });

    // Bülten (Join Us) formu — gerçek gönderim
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        // Honeypot doluysa sessizce çık (bot olası)
        const hp = document.getElementById('newsletter-botcheck');
        if (hp && hp.value) { return; }
        const pack = translations[currentLang];
        const btn = document.getElementById('btn-newsletter');
        const original = btn.innerText;
        btn.innerText = '...';
        btn.disabled = true;

        try {
          await sendToWeb3Forms({
            subject: 'Treera — Yeni Bülten Kaydı (Join Us)',
            from_name: 'Treera Website',
            type: 'newsletter_signup',
            email: document.getElementById('newsletter-email').value,
            kvkk_onay: 'Evet — aydınlatma metnini okudu, e-posta almayı kabul etti'
          });
          showToast(pack.joinSuccess);
          document.getElementById('newsletter-email').value = '';
          document.getElementById('newsletter-consent').checked = false;
        } catch (err) {
          showToast(pack.toastError);
        } finally {
          btn.innerText = original;
          btn.disabled = false;
        }
      });
    }

    function hideToast() {
      const toast = document.getElementById('success-toast');
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-12', 'opacity-0');
      setTimeout(() => {
        toast.classList.add('hidden');
      }, 500);
    }

    // Populate Expertise Cells Responsive
    function populateExpertise() {
      const container = document.getElementById('expert-cards-container');

      container.innerHTML = expertiseData.map((card, idx) => {
        const title = currentLang === 'tr' ? card.titleTr : card.titleEn;
        const desc = currentLang === 'tr' ? card.descTr : card.descEn;

        const items = currentLang === 'tr' ? card.itemsTr : card.itemsEn;
        const itemsHtml = items ? `<ul class="mt-4 space-y-1.5">${items.map(i => `<li class="flex items-start gap-2 text-[11px] font-light" style="color:var(--text2)"><span style="color:var(--accent2);margin-top:2px">—</span>${i}</li>`).join('')}</ul>` : '';
        return `
          <div class="expert-card" style="opacity:0;transform:translateY(35px) scale(0.96);transition:opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${0.1 + idx*0.18}s,transform 0.9s cubic-bezier(0.16,1,0.3,1) ${0.1 + idx*0.18}s">
            <span class="font-mono text-[9px] tracking-widest block mb-4" style="color: var(--accent2)">${card.num}</span>
            <h3 class="font-display text-2.5xl font-light mt-4 mb-3" style="color: var(--text)">${title}</h3>
            <p class="text-xs leading-relaxed font-light" style="color: var(--text2)">${desc}</p>
            ${itemsHtml}
          </div>
        `;
      }).join('');
    }

    // Populate Dynamic Nodes
    function populateNodes() {
      const container = document.getElementById('nodes-container');

      container.innerHTML = nodesData.map(node => {
        const focus = currentLang === 'tr' ? node.focusTr : node.focusEn;
        const scope = currentLang === 'tr' ? node.scopeTr : node.scopeEn;

        return `
          <div class="matrix-node flex flex-col justify-between min-h-[220px]">
            <div>
              <div class="flex justify-between items-center mb-4">
                <span class="font-mono text-[9px]" style="color: var(--accent2)">${node.num}</span>
                <div class="relative flex items-center justify-center w-5 h-5">
                  <span class="absolute w-3.5 h-3.5 rounded-full ${node.active ? 'bg-emerald-500/20 border border-emerald-400/40 animate-ping' : ''}"></span>
                  <span class="absolute w-2 h-2 rounded-full ${node.active ? 'bg-emerald-400' : 'bg-neutral-600'}"></span>
                </div>
              </div>
              <h3 class="font-display text-lg font-normal mb-2" style="color: var(--text)">${focus}</h3>
              <p class="text-[12px] font-light leading-relaxed" style="color: var(--text2)">${scope}</p>
            </div>
          </div>
        `;
      }).join('');
    }

    // Synchronize UI elements & strings reactive loop
    function syncUI() {
      const pack = translations[currentLang];

      // Headers & Labels
      document.getElementById('portal-text').innerText = pack.portalText;
      document.getElementById('hero-eyebrow').innerText = pack.eyebrow;
      document.getElementById('hero-title').innerHTML = `${pack.titleMain} <em class="block italic transition-all duration-300" style="color: var(--accent2); letter-spacing: '-.01em'" id="hero-title-em">${pack.titleEm}</em>`;
      document.getElementById('hero-sub').innerText = pack.heroSub;

      document.getElementById('btn-manifesto').innerText = pack.readManifesto;
      document.getElementById('btn-vectors').innerText = pack.exploreVectors;

      // Path buttons
      var ecoLabel = document.getElementById('path-eco-label');
      var projLabel = document.getElementById('path-proj-label');
      if (ecoLabel) ecoLabel.innerText = pack.pathEcosystem;
      if (projLabel) projLabel.innerText = pack.pathProject;
      setPath(currentPath);

      // Manifesto Elements
      document.getElementById('manifesto-tag').innerText = pack.tag00;
      document.getElementById('manifesto-title').innerHTML = `${pack.title00Main} <em class="italic block" style="color: var(--accent2)">${pack.title00Em}</em>`;
      document.getElementById('manifesto-lead').innerText = pack.manifestoLead;
      document.getElementById('manifesto-body').innerText = pack.manifestoText;
      const callout = document.getElementById('manifesto-callout');
      if (callout) callout.innerText = pack.manifestoCallout;

      // Navbar links
      const navVision = document.getElementById('nav-vision');
      const navServices = document.getElementById('nav-services');
      const navForWhom = document.getElementById('nav-forwhom');
      const navContact = document.getElementById('nav-contact');
      if (navVision) navVision.innerText = pack.navVision;
      if (navServices) navServices.innerText = pack.navServices;
      if (navForWhom) navForWhom.innerText = pack.navForWhom;
      if (navContact) navContact.innerText = pack.navContact;

      // For Whom section
      const fwTag = document.getElementById('forwhom-tag');
      if (fwTag) {
        fwTag.innerText = pack.forwhomTag;
        document.getElementById('forwhom-title').childNodes[0].textContent = pack.forwhomTitle + ' ';
        document.getElementById('forwhom-title-em').innerText = pack.forwhomTitleEm;
        document.getElementById('forwhom-sub').innerText = pack.forwhomSub;
        document.getElementById('forwhom-1-tag').innerText = pack.forwhom1Tag;
        document.getElementById('forwhom-1-title').innerText = pack.forwhom1Title;
        document.getElementById('forwhom-1-desc').innerText = pack.forwhom1Desc;
        document.getElementById('forwhom-2-tag').innerText = pack.forwhom2Tag;
        document.getElementById('forwhom-2-title').innerText = pack.forwhom2Title;
        document.getElementById('forwhom-2-desc').innerText = pack.forwhom2Desc;
        document.getElementById('forwhom-3-tag').innerText = pack.forwhom3Tag;
        document.getElementById('forwhom-3-title').innerText = pack.forwhom3Title;
        document.getElementById('forwhom-3-desc').innerText = pack.forwhom3Desc;
        document.getElementById('forwhom-4-tag').innerText = pack.forwhom4Tag;
        document.getElementById('forwhom-4-title').innerText = pack.forwhom4Title;
        document.getElementById('forwhom-4-desc').innerText = pack.forwhom4Desc;
      }

      // Expertise Headers
      document.getElementById('exp-tag').innerText = pack.tag01;
      document.getElementById('exp-title').innerHTML = `${pack.title01Main} <em class="italic block sm:inline" style="color: var(--accent2)">${pack.title01Em}</em>`;
      const expSub = document.getElementById('exp-sub');
      if (expSub) expSub.innerText = pack.exp01Sub;

      // Nodes Headers
      document.getElementById('nodes-tag').innerText = pack.tag02;
      document.getElementById('nodes-title').innerHTML = `${pack.title02Main} <em class="italic block sm:inline" style="color: var(--accent2)">${pack.title02Em}</em>`;
      const nodesSub = document.getElementById('nodes-sub');
      if (nodesSub) nodesSub.innerText = pack.nodes02Sub;

      // Calculator Labels
      document.getElementById('calc-tag').innerText = pack.calcTag;
      document.getElementById('calc-title').innerText = pack.calcTitle;
      document.getElementById('calc-sub').innerText = pack.calcSub;
      document.getElementById('lbl-calc-budget').innerText = pack.calcBudget;
      document.getElementById('lbl-calc-geos').innerText = pack.calcGeos;
      document.getElementById('lbl-calc-level').innerText = pack.calcAutoLevel;

      document.getElementById('level-btn-std').innerText = pack.calcStandard;
      document.getElementById('level-btn-ai').innerText = pack.calcAdvAI;

      document.getElementById('lbl-est-gain').innerText = pack.calcEstGain;
      document.getElementById('lbl-hours-saved').innerText = pack.calcHoursSaved;
      document.getElementById('lbl-score').innerText = pack.calcScore;
      document.getElementById('calc-cta-btn').innerText = pack.calcCTA;
      document.getElementById('calc-assumptions').innerText = pack.calcAssumptions;

      // Contact Labels
      document.getElementById('contact-tag').innerText = pack.tag03;
      document.getElementById('contact-title-em').innerText = pack.title03Em;
      var ctMain = document.getElementById('contact-title-main');
      if (ctMain) ctMain.childNodes[0].textContent = pack.title03Main + ' ';
      document.getElementById('contact-sub').innerText = pack.contactSub;

      document.getElementById('lbl-form-name').innerText = pack.lblIdentity;
      document.getElementById('form-name').placeholder = pack.placeholderIdentity;
      document.getElementById('lbl-form-email').innerText = pack.lblEmail;
      document.getElementById('lbl-form-message').innerText = pack.lblMessage;
      document.getElementById('form-message').placeholder = pack.placeholderMessage;
      document.getElementById('btn-submit-form').innerText = pack.transmitBtn;

      // Footer
      document.getElementById('footer-copy').innerText = pack.footerCopy;
      document.getElementById('footer-top').innerText = pack.top;
      document.getElementById('footer-contact').innerText = pack.contact;
      const fPriv = document.getElementById('footer-privacy');
      if (fPriv) fPriv.innerText = pack.footerPrivacy;

      // Join Us / Newsletter
      const navJoin = document.getElementById('nav-join');
      if (navJoin) navJoin.innerText = pack.navJoin;
      const joinTag = document.getElementById('join-tag');
      if (joinTag) {
        joinTag.innerText = pack.joinTag;
        document.getElementById('join-title').childNodes[0].textContent = pack.joinTitleMain + ' ';
        document.getElementById('join-title-em').innerText = pack.joinTitleEm;
        document.getElementById('join-sub').innerText = pack.joinSub;
        document.getElementById('btn-newsletter').innerText = pack.joinBtn;
        const consentEl = document.getElementById('join-consent-text');
        if (consentEl) consentEl.innerHTML = `<a href="gizlilik.html" class="underline" style="color: var(--accent2)">${pack.joinConsentLink}</a>${pack.joinConsentPre}`;
      }

      // Cookie banner
      const cText = document.getElementById('cookie-text');
      if (cText) {
        cText.innerText = pack.cookieText + ' ';
        document.getElementById('cookie-link').innerText = pack.cookieLink;
        document.getElementById('cookie-text-2').innerText = pack.cookieText2;
        document.getElementById('cookie-accept').innerText = pack.cookieAccept;
        document.getElementById('cookie-reject').innerText = pack.cookieReject;
      }

      populateExpertise();
      populateNodes();
      setTimeout(addNodeReveal, 50);
      // Grid perspective for clean depth
      const eg = document.getElementById('expert-cards-container');
      if (eg) { eg.style.perspective = '1200px'; eg.style.padding = '8px'; }
      // Expertise cards reveal
      setTimeout(() => {
        document.querySelectorAll('.expert-card').forEach(c => {
          const obs = new IntersectionObserver(entries => {
            entries.forEach(e => { if(e.isIntersecting){ e.target.style.opacity='1'; e.target.style.transform='translateY(0) scale(1)'; obs.unobserve(e.target); }});
          }, {threshold:0.1});
          obs.observe(c);
        });
      }, 60);
      updateCalculatorMetrics();
      setGeo(selectedGeo);
      setLevel(selectedLevel);
    }

    // Hero: scroll = içine dalıyorsun — 1.0 → 2.0 zoom + opacity
    (function() {
      const heroSec = document.getElementById('hero');
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (!ticking) {
          requestAnimationFrame(() => {
            const scrollPos = window.scrollY;
            const wh = window.innerHeight;
            // progress: 0 (scroll yok) → 1 (ekranın %80'i kaydırıldı)
            const progress = Math.min(scrollPos / (wh * 0.8), 1);
            // 1.0 → 2.0 zoom (kullanıcı içine dalar)
            const scale = 1 + progress * 1.0;
            // Opacity: progress 0.25'ten itibaren solar
            const opacity = Math.max(1 - Math.max(progress - 0.2, 0) * 2.2, 0);
            heroSec.style.transform = `scale(${scale.toFixed(4)})`;
            heroSec.style.opacity = opacity.toFixed(3);
            ticking = false;
          });
          ticking = true;
        }
      });
    })();

    // ── CURSOR: iOS minimal dot ──────────────────────────────────────────────
    const cursorDot = document.getElementById('cursor-dot');
    document.addEventListener('mousemove', (e) => {
      cursorDot.style.transform = `translate(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%))`;
    });
    document.querySelectorAll('button, a, input, textarea, .expert-card, .matrix-node, select').forEach(el => {
      el.addEventListener('mouseenter', () => cursorDot.classList.add('on-interactive'));
      el.addEventListener('mouseleave', () => cursorDot.classList.remove('on-interactive'));
    });

    // ── CARD GLOW (radial light follows mouse — tilt yok, sadece ışık) ──────
    document.addEventListener('mousemove', (e) => {
      if (!matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return;
      document.querySelectorAll('.expert-card').forEach(card => {
        const rect = card.getBoundingClientRect();
        if (e.clientX < rect.left - 60 || e.clientX > rect.right + 60) return;
        if (e.clientY < rect.top  - 60 || e.clientY > rect.bottom + 60) return;
        const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
        const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
        card.style.setProperty('--mx', x + '%');
        card.style.setProperty('--my', y + '%');
      });
    });

    // ── SCROLL REVEAL (scale+opacity, no translateY) ────────────────────────
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // ── SECTION ZOOM OBSERVER ─────────────────────────────────────────────────
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          sectionObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.section-zoom').forEach(el => sectionObserver.observe(el));

    // ── MAGNETIC BUTTONS ──────────────────────────────────────────────────────
    document.querySelectorAll('#btn-manifesto, #btn-vectors, #btn-submit-form').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        if (!matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return;
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width  / 2) * 0.25;
        const dy = (e.clientY - rect.top  - rect.height / 2) * 0.25;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });

    // ── NODES: staggered scale fade (no translateY) ─────────────────────────
    function addNodeReveal() {
      document.querySelectorAll('.matrix-node').forEach((node, i) => {
        node.style.opacity = '0';
        node.style.transform = 'translateY(35px) scale(0.96)';
        node.style.transition = `opacity 0.85s cubic-bezier(0.16,1,0.3,1) ${0.05 + i*0.12}s, transform 0.85s cubic-bezier(0.16,1,0.3,1) ${0.05 + i*0.12}s`;
        const obs = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.style.opacity = '1';
              entry.target.style.transform = 'translateY(0) scale(1)';
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.1 });
        obs.observe(node);
      });
    }

    // ── AMBIENT ORB CLASSES ───────────────────────────────────────────────────
    setTimeout(() => {
      const orbs = document.querySelectorAll('.ambient-glow-orb');
      if (orbs[0]) orbs[0].classList.add('ambient-orb-1');
      if (orbs[1]) orbs[1].classList.add('ambient-orb-2');
    }, 100);

    // ── COOKIE CONSENT (KVKK) ────────────────────────────────────────────────
    function setConsent(value) {
      localStorage.setItem('treera-consent', value);
      const banner = document.getElementById('cookie-banner');
      if (banner) banner.classList.add('hidden');
      if (value === 'rejected') {
        // Zorunlu olmayan ögeleri temizle (tema/onay tercihi zorunlu sayılır)
        localStorage.removeItem('treera-user');
      }
    }

    function initConsentBanner() {
      const consent = localStorage.getItem('treera-consent');
      if (!consent) {
        const banner = document.getElementById('cookie-banner');
        if (banner) banner.classList.remove('hidden');
      }
    }

    // Initialize local theme caches on start
    const storedTheme = localStorage.getItem('treera-theme');
    if (storedTheme) {
      isDarkMode = storedTheme === 'dark';
    }

    applyTheme();
    syncUI();
    initConsentBanner();
