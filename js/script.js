(function () {
  "use strict";

  const STORAGE_KEY = "ctc_selected_lang";
  const WHATSAPP_BASE = "https://wa.me/919850884191?text=";

  const TRANSLATIONS = {
    en: {
      pageTitle: "Cylinder Testing Center | CNG Cylinder Testing in Shewalewadi, Pune",
      metaDescription:
        "Cylinder Testing Center in Shewalewadi, Pune provides CNG cylinder hydrostatic testing, leakage testing, and cylinder inspection services. Call or WhatsApp for enquiries.",
      skipToContent: "Skip to main content",
      brandAria: "Cylinder Testing Center Home",
      navAria: "Primary Navigation",
      langAria: "Language Switcher",
      menuOpenAria: "Open navigation menu",
      menuCloseAria: "Close navigation menu",

      brandName: "Cylinder Testing Center",
      brandLocation: "Shewalewadi, Pune",
      navServices: "Services",
      navProcess: "Process",
      navAbout: "About",
      navContact: "Contact",

      heroBadgeLocation: "Shewalewadi, Pune",
      heroLocationBadgeAria: "View Cylinder Testing Center location on Google Maps",
      heroBadgePeso: "PESO Approved",
      heroTitle: "CNG Cylinder Testing & Inspection",
      heroSubtitle: "CNG cylinder testing and inspection services in Shewalewadi, Pune.",
      heroDesc:
        "Dedicated facility for CNG cylinders and tanks in Shewalewadi, Pune — helping CNG vehicle owners and local garages connect directly with our testing center.",
      ctaCallNow: "Call Now",
      ctaWhatsapp: "WhatsApp Enquiry",
      ctaHeroDirections: "Google Maps",
      ctaServices: "Our Services",
      heroHoursLabel: "Hours:",
      heroHoursValue: "Mon – Sat, 10:00 AM – 6:00 PM (Sun Closed)",
      heroPhoneLabel: "Phone:",
      heroCardAria: "Center Quick Information",
      heroCardEyebrow: "Center Overview",
      heroCardFocusLabel: "Testing Focus",
      heroCardFocusValue: "CNG Cylinders & Tanks Only",
      heroCardApprovalLabel: "Approval",

      servicesEyebrow: "CNG Cylinders Only",
      servicesTitle: "Our Services",
      servicesSubtitle:
        "Focused testing and inspection services strictly for CNG cylinders and tanks at our Shewalewadi center.",
      service1Title: "CNG Cylinder Hydrostatic Testing",
      service1Desc:
        "Hydrostatic testing service for CNG cylinders to assess cylinder condition and structural suitability. Contact us for details and scheduling.",
      service2Title: "CNG Cylinder Leakage Testing",
      service2Desc:
        "Leakage testing for CNG cylinders to check for any gas leakage issues before continued service. Call or WhatsApp to enquire.",
      service3Title: "CNG Cylinder Inspection",
      service3Desc:
        "Careful visual and physical inspection of CNG cylinders at our Shewalewadi center. Reach out to confirm requirements before visiting.",

      processEyebrow: "Before You Visit",
      processTitle: "Testing Process",
      processLead: "Contact us to understand the testing process and requirements.",
      processNote:
        "Please call or message us on WhatsApp before visiting so our team can guide you on cylinder handling, timing, and what to bring along.",
      processCtaTitle: "Need Testing Guidance?",
      processCtaText: "Speak directly with our Shewalewadi center team during working hours.",

      aboutEyebrow: "Who We Are",
      aboutTitle: "About Cylinder Testing Center",
      aboutText1:
        "Cylinder Testing Center is a dedicated CNG cylinder testing and inspection facility located near Mahadev Temple in Shewalewadi, Pune, Maharashtra.",
      aboutText2:
        "We serve CNG vehicle owners and referring garages looking for a reliable local center for CNG cylinder hydrostatic testing, leakage testing, and inspection.",
      aboutHighlight1Label: "PESO Approved",
      aboutHighlight1Desc:
        "PESO approved testing center dedicated exclusively to CNG cylinders.",
      aboutHighlight2Label: "CNG Cylinders Only",
      aboutHighlight2Desc:
        "Focused exclusively on CNG cylinder and tank testing and inspection services.",
      aboutHighlight3Label: "Shewalewadi, Pune",
      aboutHighlight3Desc:
        "Located near Mahadev Temple, Shewalewadi — easy access for Pune vehicle owners and garages.",

      contactEyebrow: "Visit or Reach Out",
      contactTitle: "Contact Us",
      contactSubtitle:
        "Call directly, message us on WhatsApp, or open Google Maps directions to visit our center in Shewalewadi, Pune.",
      contactPhoneLabel: "Phone & WhatsApp",
      contactAddressLabel: "Address",
      contactAddressValue: "Near Mahadev Temple, Shewalewadi, Pune, Maharashtra 412307",
      contactHoursLabel: "Opening Hours",
      hoursWeekdaysLabel: "Monday – Saturday",
      hoursWeekdaysValue: "10:00 AM – 6:00 PM",
      hoursSundayLabel: "Sunday",
      hoursSundayValue: "Closed",
      actionCardTitle: "Quick Enquiry & Directions",
      actionCardText:
        "Tap below to call us directly, send a WhatsApp enquiry, or open navigation on Google Maps.",
      ctaCallNum: "Call Now — 098508 84191",
      ctaDirections: "Get Directions on Google Maps",
      mapCardTitle: "Center Location Map",
      mapOpenFull: "View Listing on Google Maps",
      mapIframeTitle: "Map showing Cylinder Testing Center in Shewalewadi, Pune",
      mobileBarAria: "Quick Contact Actions",
      mobileBarCall: "Call",
      mobileBarWhatsapp: "WhatsApp",
      mobileBarDirections: "Directions",

      footerAddress: "Near Mahadev Temple, Shewalewadi, Pune, Maharashtra 412307",
      footerMeta: "CNG Cylinder Testing & Inspection • Shewalewadi, Pune",

      whatsappHeroMsg:
        "Hello, I would like to enquire about CNG cylinder testing at your Shewalewadi center.",
      whatsappProcessMsg:
        "Hello, I would like to understand the CNG cylinder testing process at your Shewalewadi center."
    },

    mr: {
      pageTitle: "सिलेंडर टेस्टिंग सेंटर | शेवाळेवाडी, पुणे येथे CNG सिलिंडर टेस्टिंग",
      metaDescription:
        "शेवाळेवाडी, पुणे येथील सिलेंडर टेस्टिंग सेंटरमध्ये CNG सिलिंडर हायड्रोस्टॅटिक टेस्टिंग, लिकेज टेस्टिंग आणि तपासणी सेवा उपलब्ध आहेत. चौकशीसाठी कॉल किंवा WhatsApp करा.",
      skipToContent: "मुख्य मजकुराकडे जा",
      brandAria: "सिलेंडर टेस्टिंग सेंटर मुख्य पृष्ठ",
      navAria: "मुख्य नेव्हिगेशन",
      langAria: "भाषा निवडा",
      menuOpenAria: "नेव्हिगेशन मेनू उघडा",
      menuCloseAria: "नेव्हिगेशन मेनू बंद करा",

      brandName: "सिलेंडर टेस्टिंग सेंटर",
      brandLocation: "शेवाळेवाडी, पुणे",
      navServices: "सेवा",
      navProcess: "प्रक्रिया",
      navAbout: "आमच्याबद्दल",
      navContact: "संपर्क",

      heroBadgeLocation: "शेवाळेवाडी, पुणे",
      heroLocationBadgeAria: "Google Maps वर सिलेंडर टेस्टिंग सेंटरचे ठिकाण पहा",
      heroBadgePeso: "PESO मान्यताप्राप्त",
      heroTitle: "CNG सिलिंडर टेस्टिंग आणि तपासणी",
      heroSubtitle: "शेवाळेवाडी, पुणे येथे CNG सिलिंडर टेस्टिंग आणि तपासणी सेवा.",
      heroDesc:
        "शेवाळेवाडी, पुणे येथे फक्त CNG सिलिंडर आणि टाक्यांच्या टेस्टिंगसाठी समर्पित केंद्र — CNG वाहनचालक आणि गॅरेज व्यावसायिकांसाठी थेट संपर्क सुविधा.",
      ctaCallNow: "आत्ताच कॉल करा",
      ctaWhatsapp: "WhatsApp चौकशी",
      ctaHeroDirections: "Google Maps दिशा",
      ctaServices: "आमच्या सेवा",
      heroHoursLabel: "वेळ:",
      heroHoursValue: "सोमवार – शनिवार, सकाळी १०:०० – सायंकाळी ६:०० (रविवार बंद)",
      heroPhoneLabel: "फोन:",
      heroCardAria: "केंद्राची संक्षिप्त माहिती",
      heroCardEyebrow: "केंद्राची माहिती",
      heroCardFocusLabel: "सेवा क्षेत्र",
      heroCardFocusValue: "फक्त CNG सिलिंडर आणि टाक्यांसाठी",
      heroCardApprovalLabel: "मान्यता",

      servicesEyebrow: "फक्त CNG सिलिंडरसाठी",
      servicesTitle: "आमच्या सेवा",
      servicesSubtitle:
        "आमच्या शेवाळेवाडी केंद्रावर फक्त CNG सिलिंडर आणि टाक्यांसाठी टेस्टिंग व तपासणी सेवा दिल्या जातात.",
      service1Title: "CNG सिलिंडर हायड्रोस्टॅटिक टेस्टिंग",
      service1Desc:
        "CNG सिलिंडरची स्थिती आणि मजबुती तपासण्यासाठी हायड्रोस्टॅटिक टेस्टिंग सेवा. अधिक माहिती आणि वेळेसाठी संपर्क साधा.",
      service2Title: "CNG सिलिंडर लिकेज टेस्टिंग",
      service2Desc:
        "वापरापूर्वी CNG सिलिंडरमध्ये गॅस गळती आहे का हे तपासण्यासाठी लिकेज टेस्टिंग सेवा. चौकशीसाठी कॉल किंवा WhatsApp करा.",
      service3Title: "CNG सिलिंडर तपासणी",
      service3Desc:
        "आमच्या शेवाळेवाडी केंद्रावर CNG सिलिंडरची सखोल प्रत्यक्ष तपासणी केली जाते. भेटीपूर्वी आवश्यक माहितीसाठी संपर्क साधा.",

      processEyebrow: "भेटीपूर्वी माहिती",
      processTitle: "टेस्टिंग प्रक्रिया",
      processLead: "टेस्टिंग प्रक्रिया आणि आवश्यक बाबी समजून घेण्यासाठी आमच्याशी संपर्क साधा.",
      processNote:
        "केंद्रावर येण्यापूर्वी कृपया कॉल किंवा WhatsApp मेसेज करा, जेणेकरून आमची टीम सिलिंडर हाताळणी, वेळ आणि आवश्यक कागदपत्रांबद्दल मार्गदर्शन करू शकेल.",
      processCtaTitle: "प्रक्रियेबद्दल मार्गदर्शन हवे आहे का?",
      processCtaText: "कामाच्या वेळेत आमच्या शेवाळेवाडी केंद्रातील टीमशी थेट संपर्क साधा.",

      aboutEyebrow: "आमची ओळख",
      aboutTitle: "सिलेंडर टेस्टिंग सेंटर बद्दल",
      aboutText1:
        "सिलेंडर टेस्टिंग सेंटर हे शेवाळेवाडी, पुणे, महाराष्ट्र येथे महादेव मंदिराजवळ स्थित CNG सिलिंडर टेस्टिंग आणि तपासणी केंद्र आहे.",
      aboutText2:
        "CNG वाहन मालक आणि गॅरेजकडून येणाऱ्या संदर्भांसाठी आम्ही CNG सिलिंडर हायड्रोस्टॅटिक टेस्टिंग, लिकेज टेस्टिंग आणि तपासणी सेवा देतो.",
      aboutHighlight1Label: "PESO मान्यताप्राप्त",
      aboutHighlight1Desc:
        "CNG सिलिंडर टेस्टिंगसाठी समर्पित PESO मान्यताप्राप्त केंद्र.",
      aboutHighlight2Label: "फक्त CNG सिलिंडरसाठी",
      aboutHighlight2Desc:
        "केवळ CNG सिलिंडर आणि टाक्यांच्या टेस्टिंग व तपासणीवर लक्ष केंद्रित.",
      aboutHighlight3Label: "शेवाळेवाडी, पुणे",
      aboutHighlight3Desc:
        "महादेव मंदिराजवळ, शेवाळेवाडी — पुणे वाहन मालक आणि गॅरेजसाठी सोयीस्कर ठिकाण.",

      contactEyebrow: "भेट द्या किंवा संपर्क साधा",
      contactTitle: "संपर्क साधा",
      contactSubtitle:
        "शेवाळेवाडी, पुणे येथील आमच्या केंद्राला भेट देण्यासाठी थेट कॉल करा, WhatsApp वर मेसेज करा किंवा Google Maps वर दिशा पहा.",
      contactPhoneLabel: "फोन आणि WhatsApp",
      contactAddressLabel: "पत्ता",
      contactAddressValue: "महादेव मंदिराजवळ, शेवाळेवाडी, पुणे, महाराष्ट्र ४१२३०७",
      contactHoursLabel: "कामाची वेळ",
      hoursWeekdaysLabel: "सोमवार – शनिवार",
      hoursWeekdaysValue: "सकाळी १०:०० – सायंकाळी ६:००",
      hoursSundayLabel: "रविवार",
      hoursSundayValue: "बंद",
      actionCardTitle: "त्वरित चौकशी आणि दिशा",
      actionCardText:
        "थेट कॉल करण्यासाठी, WhatsApp चौकशी पाठवण्यासाठी किंवा Google Maps वर दिशा पाहण्यासाठी खाली क्लिक करा.",
      ctaCallNum: "आत्ताच कॉल करा — 098508 84191",
      ctaDirections: "Google Maps वर दिशा पहा",
      mapCardTitle: "केंद्राचा नकाशा",
      mapOpenFull: "Google Maps वर माहिती पहा",
      mapIframeTitle: "शेवाळेवाडी, पुणे येथील सिलेंडर टेस्टिंग सेंटर दाखवणारा नकाशा",
      mobileBarAria: "त्वरित संपर्क पर्याय",
      mobileBarCall: "कॉल",
      mobileBarWhatsapp: "WhatsApp",
      mobileBarDirections: "दिशा",

      footerAddress: "महादेव मंदिराजवळ, शेवाळेवाडी, पुणे, महाराष्ट्र ४१२३०७",
      footerMeta: "CNG सिलिंडर टेस्टिंग आणि तपासणी • शेवाळेवाडी, पुणे",

      whatsappHeroMsg:
        "नमस्कार, मला तुमच्या शेवाळेवाडी केंद्रावर CNG सिलिंडर टेस्टिंगबद्दल चौकशी करायची आहे.",
      whatsappProcessMsg:
        "नमस्कार, मला तुमच्या शेवाळेवाडी केंद्रावरील CNG सिलिंडर टेस्टिंग प्रक्रियेबद्दल माहिती हवी आहे."
    }
  };

  let activeLang = "en";

  function getSavedLanguage() {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "mr") {
        return saved;
      }
    } catch (_err) {
      // Ignore storage access errors in restricted browsing contexts.
    }
    return "en";
  }

  function saveLanguage(lang) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, lang);
    } catch (_err) {
      // Ignore storage access errors in restricted browsing contexts.
    }
  }

  function updateWhatsAppLinks(dict) {
    const heroWa = document.getElementById("hero-whatsapp-link");
    const contactWa = document.getElementById("contact-whatsapp-link");
    const processWa = document.getElementById("process-whatsapp-link");
    const mobileWa = document.getElementById("mobile-whatsapp-link");

    const defaultHref = WHATSAPP_BASE + encodeURIComponent(dict.whatsappHeroMsg);
    const processHref = WHATSAPP_BASE + encodeURIComponent(dict.whatsappProcessMsg);

    if (heroWa) {
      heroWa.setAttribute("href", defaultHref);
    }
    if (contactWa) {
      contactWa.setAttribute("href", defaultHref);
    }
    if (processWa) {
      processWa.setAttribute("href", processHref);
    }
    if (mobileWa) {
      mobileWa.setAttribute("href", defaultHref);
    }
  }

  function applyLanguage(lang) {
    const safeLang = TRANSLATIONS[lang] ? lang : "en";
    const dict = TRANSLATIONS[safeLang];
    activeLang = safeLang;

    document.documentElement.setAttribute("lang", safeLang);
    document.title = dict.pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", dict.metaDescription);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("alt", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("title", dict[key]);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isCurrent = btn.getAttribute("data-lang") === safeLang;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
    });

    const menuToggle = document.getElementById("menu-toggle");
    if (menuToggle) {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-label", expanded ? dict.menuCloseAria : dict.menuOpenAria);
    }

    updateWhatsAppLinks(dict);
    saveLanguage(safeLang);
  }

  function initLanguageSwitcher() {
    const buttons = document.querySelectorAll(".lang-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang");
        if (nextLang && nextLang !== activeLang) {
          applyLanguage(nextLang);
        }
      });
    });

    applyLanguage(getSavedLanguage());
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("primary-nav");
    if (!toggle || !nav) {
      return;
    }

    function setMenuOpen(isOpen) {
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      nav.classList.toggle("is-open", isOpen);
      const dict = TRANSLATIONS[activeLang] || TRANSLATIONS.en;
      toggle.setAttribute("aria-label", isOpen ? dict.menuCloseAria : dict.menuOpenAria);
    }

    toggle.addEventListener("click", () => {
      const currentlyOpen = toggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        toggle.getAttribute("aria-expanded") === "true" &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 960 && toggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
      }
    });
  }

  function initActiveSectionHighlight() {
    if (typeof window.IntersectionObserver !== "function") {
      return;
    }

    const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link"));
    const sections = navLinks
      .map((link) => {
        const targetId = link.getAttribute("href");
        if (!targetId || !targetId.startsWith("#")) {
          return null;
        }
        return document.getElementById(targetId.slice(1));
      })
      .filter(Boolean);

    if (sections.length === 0) {
      return;
    }

    function setActiveLink(id) {
      navLinks.forEach((link) => {
        const matches = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", matches);
        if (matches) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveLink(visible[0].target.id);
        } else if (window.scrollY < 160) {
          setActiveLink("");
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.4]
      }
    );

    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY < 160) {
          setActiveLink("");
        }
      },
      { passive: true }
    );

    sections.forEach((section) => observer.observe(section));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLanguageSwitcher();
    initMobileMenu();
    initActiveSectionHighlight();
  });
})();
