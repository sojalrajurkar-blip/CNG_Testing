(function () {
  "use strict";

  const STORAGE_KEY = "ctc_selected_lang";
  const WHATSAPP_BASE = "https://wa.me/919850884191?text=";

  const TRANSLATIONS = {
    en: {
      pageTitle: "CNG Cylinder Testing Center in Shewalewadi, Pune",
      metaDescription:
        "Cylinder Testing Center in Shewalewadi, Pune offers PESO approved CNG cylinder hydrostatic pressure testing, leakage testing & safety inspection.",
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
      navFaq: "FAQ",
      navContact: "Contact",

      heroBadgeLocation: "Shewalewadi, Pune",
      heroLocationBadgeAria: "View Cylinder Testing Center location on Google Maps",
      heroBadgePeso: "PESO Approved",
      heroTitle: "CNG Cylinder Testing & Inspection in Shewalewadi, Pune",
      heroSubtitle:
        "Dedicated CNG cylinder hydrostatic pressure testing, leakage testing, and safety inspection center in Shewalewadi, Pune.",
      heroDesc:
        "Serving CNG auto-rickshaw drivers, private car owners, commercial CNG vehicles, and local garages across Shewalewadi, Hadapsar, Phursungi, Manjari, and nearby Pune areas.",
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
      servicesTitle: "CNG Cylinder Testing Services",
      servicesSubtitle:
        "Hydrostatic pressure testing, leakage testing, and safety inspection strictly for CNG cylinders and tanks at our Shewalewadi, Pune center.",
      service1Title: "CNG Cylinder Hydrostatic Testing",
      service1Desc:
        "Controlled hydrostatic pressure testing for CNG cylinders to assess structural strength and cylinder suitability for continued CNG service.",
      service2Title: "CNG Cylinder Leakage Testing",
      service2Desc:
        "Leakage testing for CNG cylinders to check cylinder body, valve joints, and fittings for any gas leakage issues before continued use.",
      service3Title: "CNG Cylinder Inspection",
      service3Desc:
        "Careful visual and physical CNG cylinder safety inspection at our Shewalewadi center. Call or WhatsApp to confirm requirements before visiting.",

      coverageCustomersTitle: "Who We Serve",
      coverageCustomersText:
        "Dedicated CNG tank and cylinder testing support for individual vehicle owners and local workshops.",
      custTag1: "CNG Auto-Rickshaws",
      custTag2: "CNG Cars",
      custTag3: "Commercial CNG Vehicles",
      custTag4: "Garages & Service Centers",
      coverageAreasTitle: "Shewalewadi & Nearby Pune Areas Served",
      coverageAreasText:
        "Conveniently reachable from Shewalewadi and nearby Pune localities (single facility near Mahadev Temple, Shewalewadi).",
      areaTag1: "Shewalewadi",
      areaTag2: "Hadapsar",
      areaTag3: "Phursungi / Fursungi",
      areaTag4: "Manjari",
      areaTag5: "Uruli Devachi",
      areaTag6: "Pune",

      processEyebrow: "Before You Visit",
      processTitle: "Testing Process",
      processLead: "Contact us to understand the CNG cylinder testing process and requirements.",
      processNote:
        "Please call or message us on WhatsApp before visiting so our team can guide you on cylinder handling, timing, and what to bring along.",
      processLinkFaq: "Read common testing questions in our FAQ",
      processCtaTitle: "Need Testing Guidance?",
      processCtaText: "Speak directly with our Shewalewadi center team during working hours.",

      aboutEyebrow: "Who We Are",
      aboutTitle: "About Cylinder Testing Center",
      aboutText1:
        "Cylinder Testing Center is a dedicated CNG cylinder testing and inspection facility located near Mahadev Temple in Shewalewadi, Pune, Maharashtra.",
      aboutText2:
        "We serve CNG auto-rickshaw drivers, private car owners, commercial vehicle operators, and referring garages across Shewalewadi, Hadapsar, Phursungi, Manjari, and Uruli Devachi looking for a reliable center for CNG cylinder hydrostatic testing, leakage testing, and safety inspection.",
      aboutLinkServices: "Explore our CNG cylinder services",
      aboutLinkContact: "View address & Google Maps directions",
      aboutHighlight1Label: "PESO Approved",
      aboutHighlight1Desc:
        "PESO approved testing center dedicated exclusively to CNG cylinders.",
      aboutHighlight2Label: "CNG Cylinders Only",
      aboutHighlight2Desc:
        "Focused exclusively on CNG cylinder and tank testing and inspection services.",
      aboutHighlight3Label: "Shewalewadi, Pune",
      aboutHighlight3Desc:
        "Located near Mahadev Temple, Shewalewadi — easy access for Pune vehicle owners and garages.",

      faqEyebrow: "Common Questions",
      faqTitle: "CNG Cylinder Testing FAQ",
      faqSubtitle:
        "Clear, factual answers about CNG cylinder testing, hydrostatic pressure testing, leakage checks, and visiting our Shewalewadi center.",
      faq1Q: "What is CNG cylinder testing?",
      faq1A:
        "CNG cylinder testing is a safety inspection and pressure-testing procedure carried out on compressed natural gas (CNG) cylinders and tanks to check structural condition, check for leaks, and assess suitability for continued CNG use. Our center tests CNG cylinders and tanks only.",
      faq2Q: "Why is periodic CNG cylinder testing important?",
      faq2A:
        "CNG cylinders store natural gas under high pressure. Periodic inspection and testing help identify external damage, corrosion, valve or fitting leakage, and structural wear early, supporting safer operation for CNG auto-rickshaws, cars, and commercial vehicles.",
      faq3Q: "What is hydrostatic pressure testing for a CNG cylinder?",
      faq3A:
        "Hydrostatic testing is a controlled pressure test performed using water (fluid pressure) to evaluate a CNG cylinder's structural strength and behavior under test pressure without gas ignition risk. Contact our team for testing steps and scheduling.",
      faq4Q: "What happens during CNG cylinder leakage testing?",
      faq4A:
        "During leakage testing, the CNG cylinder body, neck/valve joint, and connections are checked carefully for any signs of gas leakage before continued service. Our team guides vehicle owners and garages based on the inspection findings.",
      faq5Q: "How can I contact Cylinder Testing Center?",
      faq5A:
        "You can call 098508 84191 directly or send a WhatsApp enquiry during working hours (Monday – Saturday, 10:00 AM – 6:00 PM; Sunday Closed). Calling ahead helps our team guide you on cylinder handling and visit timing.",
      faq5Link: "Go to Call, WhatsApp & Hours",
      faq6Q: "Where is Cylinder Testing Center located?",
      faq6A:
        "We are located near Mahadev Temple, Shewalewadi, Pune, Maharashtra 412307 — easily accessible from Hadapsar, Phursungi (Fursungi), Manjari, Uruli Devachi, and surrounding Pune areas.",
      faq6Link: "Get Directions on Google Maps",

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
      footerAltLang: "मराठी",

      whatsappHeroMsg:
        "Hello, I would like to enquire about CNG cylinder testing at your Shewalewadi center.",
      whatsappProcessMsg:
        "Hello, I would like to understand the CNG cylinder testing process at your Shewalewadi center."
    },

    mr: {
      pageTitle: "शेवाळेवाडी, पुणे येथे CNG सिलिंडर टेस्टिंग सेंटर",
      metaDescription:
        "शेवाळेवाडी, पुणे येथील PESO मान्यताप्राप्त CNG सिलिंडर हायड्रोस्टॅटिक प्रेशर टेस्टिंग, लिकेज टेस्टिंग व तपासणी केंद्र — हडपसर व फुरसुंगीजवळ.",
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
      navFaq: "प्रश्नोत्तरे",
      navContact: "संपर्क",

      heroBadgeLocation: "शेवाळेवाडी, पुणे",
      heroLocationBadgeAria: "Google Maps वर सिलेंडर टेस्टिंग सेंटरचे ठिकाण पहा",
      heroBadgePeso: "PESO मान्यताप्राप्त",
      heroTitle: "शेवाळेवाडी, पुणे येथे CNG सिलिंडर टेस्टिंग आणि तपासणी",
      heroSubtitle:
        "शेवाळेवाडी, पुणे येथील समर्पित CNG सिलिंडर हायड्रोस्टॅटिक प्रेशर टेस्टिंग, लिकेज टेस्टिंग आणि सुरक्षा तपासणी केंद्र.",
      heroDesc:
        "शेवाळेवाडी, हडपसर, फुरसुंगी, मांजरी आणि आसपासच्या पुणे भागातील CNG रिक्षाचालक, कार मालक, व्यावसायिक CNG वाहने आणि स्थानिक गॅरेजसाठी थेट टेस्टिंग सेवा.",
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
      servicesTitle: "CNG सिलिंडर टेस्टिंग सेवा",
      servicesSubtitle:
        "आमच्या शेवाळेवाडी, पुणे केंद्रावर फक्त CNG सिलिंडर आणि टाक्यांसाठी हायड्रोस्टॅटिक प्रेशर टेस्टिंग, लिकेज टेस्टिंग व तपासणी सेवा दिल्या जातात.",
      service1Title: "CNG सिलिंडर हायड्रोस्टॅटिक टेस्टिंग",
      service1Desc:
        "CNG सिलिंडरची मजबुती आणि पुढील वापरासाठी योग्यता तपासण्यासाठी नियंत्रित हायड्रोस्टॅटिक प्रेशर टेस्टिंग सेवा.",
      service2Title: "CNG सिलिंडर लिकेज टेस्टिंग",
      service2Desc:
        "वापरापूर्वी CNG सिलिंडरची बॉडी, व्हॉल्व्ह जोड आणि इतर भागांमध्ये गॅस गळती आहे का हे तपासण्यासाठी लिकेज टेस्टिंग सेवा.",
      service3Title: "CNG सिलिंडर तपासणी",
      service3Desc:
        "आमच्या शेवाळेवाडी केंद्रावर CNG सिलिंडरची काळजीपूर्वक प्रत्यक्ष सुरक्षा तपासणी केली जाते. भेटीपूर्वी आवश्यक माहितीसाठी कॉल किंवा WhatsApp करा.",

      coverageCustomersTitle: "आम्ही कोणाला सेवा देतो",
      coverageCustomersText:
        "वैयक्तिक CNG वाहनधारक आणि स्थानिक गॅरेज व्यावसायिकांसाठी समर्पित CNG सिलिंडर टेस्टिंग सुविधा.",
      custTag1: "CNG ऑटोरिक्षा",
      custTag2: "CNG कार",
      custTag3: "व्यावसायिक CNG वाहने",
      custTag4: "गॅरेज आणि सर्व्हिस सेंटर्स",
      coverageAreasTitle: "शेवाळेवाडी आणि पुण्यातील आसपासचा परिसर",
      coverageAreasText:
        "शेवाळेवाडी (महादेव मंदिराजवळ) येथील आमचे एकमेव केंद्र पुणे व आसपासच्या भागातून सहज पोहोचता येणारे आहे.",
      areaTag1: "शेवाळेवाडी",
      areaTag2: "हडपसर",
      areaTag3: "फुरसुंगी",
      areaTag4: "मांजरी",
      areaTag5: "उरुळी देवाची",
      areaTag6: "पुणे",

      processEyebrow: "भेटीपूर्वी माहिती",
      processTitle: "टेस्टिंग प्रक्रिया",
      processLead: "CNG सिलिंडर टेस्टिंग प्रक्रिया आणि आवश्यक बाबी समजून घेण्यासाठी आमच्याशी संपर्क साधा.",
      processNote:
        "केंद्रावर येण्यापूर्वी कृपया कॉल किंवा WhatsApp मेसेज करा, जेणेकरून आमची टीम सिलिंडर हाताळणी, वेळ आणि आवश्यक बाबींबद्दल मार्गदर्शन करू शकेल.",
      processLinkFaq: "टेस्टिंगबद्दल नेहमी विचारले जाणारे प्रश्न पहा",
      processCtaTitle: "प्रक्रियेबद्दल मार्गदर्शन हवे आहे का?",
      processCtaText: "कामाच्या वेळेत आमच्या शेवाळेवाडी केंद्रातील टीमशी थेट संपर्क साधा.",

      aboutEyebrow: "आमची ओळख",
      aboutTitle: "सिलेंडर टेस्टिंग सेंटर बद्दल",
      aboutText1:
        "सिलेंडर टेस्टिंग सेंटर हे शेवाळेवाडी, पुणे, महाराष्ट्र येथे महादेव मंदिराजवळ स्थित CNG सिलिंडर टेस्टिंग आणि तपासणी केंद्र आहे.",
      aboutText2:
        "शेवाळेवाडी, हडपसर, फुरसुंगी, मांजरी आणि उरुळी देवाची परिसरातील CNG रिक्षाचालक, कार मालक, व्यावसायिक वाहन चालक आणि गॅरेज संदर्भांसाठी आम्ही CNG सिलिंडर हायड्रोस्टॅटिक टेस्टिंग, लिकेज टेस्टिंग आणि तपासणी सेवा देतो.",
      aboutLinkServices: "CNG सिलिंडर सेवा पहा",
      aboutLinkContact: "पत्ता आणि Google Maps दिशा पहा",
      aboutHighlight1Label: "PESO मान्यताप्राप्त",
      aboutHighlight1Desc:
        "CNG सिलिंडर टेस्टिंगसाठी समर्पित PESO मान्यताप्राप्त केंद्र.",
      aboutHighlight2Label: "फक्त CNG सिलिंडरसाठी",
      aboutHighlight2Desc:
        "केवळ CNG सिलिंडर आणि टाक्यांच्या टेस्टिंग व तपासणीवर लक्ष केंद्रित.",
      aboutHighlight3Label: "शेवाळेवाडी, पुणे",
      aboutHighlight3Desc:
        "महादेव मंदिराजवळ, शेवाळेवाडी — पुणे वाहन मालक आणि गॅरेजसाठी सोयीस्कर ठिकाण.",

      faqEyebrow: "नेहमी विचारले जाणारे प्रश्न",
      faqTitle: "CNG सिलिंडर टेस्टिंग प्रश्नोत्तरे",
      faqSubtitle:
        "CNG सिलिंडर टेस्टिंग, हायड्रोस्टॅटिक प्रेशर टेस्टिंग, लिकेज तपासणी आणि शेवाळेवाडी केंद्राला भेट देण्याबाबत अचूक माहिती.",
      faq1Q: "CNG सिलिंडर टेस्टिंग म्हणजे काय?",
      faq1A:
        "CNG सिलिंडर टेस्टिंग ही कॉम्प्रेस्ड नॅचरल गॅस (CNG) सिलिंडर आणि टाक्यांची सुरक्षा तपासणी व प्रेशर चाचणी प्रक्रिया आहे. यामध्ये सिलिंडरची स्थिती, गळती आणि पुढील वापरासाठी योग्यता तपासली जाते. आमच्या केंद्रावर फक्त CNG सिलिंडर व टाक्यांचीच तपासणी होते.",
      faq2Q: "वेळोवेळी CNG सिलिंडर टेस्टिंग का महत्त्वाचे आहे?",
      faq2A:
        "CNG सिलिंडरमध्ये उच्च दाबाखाली गॅस साठवला जातो. नियमित तपासणी आणि टेस्टिंगमुळे बाह्य नुकसान, गंज, व्हॉल्व्ह किंवा जोडांमधून होणारी गळती आणि झीज वेळेवर लक्षात येते, ज्यामुळे CNG रिक्षा, कार आणि व्यावसायिक वाहनांचा वापर अधिक सुरक्षित राहतो.",
      faq3Q: "हायड्रोस्टॅटिक प्रेशर टेस्टिंग म्हणजे काय?",
      faq3A:
        "हायड्रोस्टॅटिक टेस्टिंग ही पाण्याच्या नियंत्रित दाबाचा (fluid pressure) वापर करून केली जाणारी चाचणी आहे. यामध्ये गॅस पेटण्याचा धोका न ठेवता CNG सिलिंडरची मजबुती आणि दाबाखालील क्षमता तपासली जाते. वेळेसाठी व प्रक्रियेसाठी आमच्याशी संपर्क साधा.",
      faq4Q: "लिकेज टेस्टिंगमध्ये काय तपासले जाते?",
      faq4A:
        "लिकेज टेस्टिंगदरम्यान CNG सिलिंडरची बॉडी, व्हॉल्व्ह जोड आणि फिटिंग्जमधून कोणतीही गॅस गळती होत आहे का याची काळजीपूर्वक तपासणी केली जाते. तपासणीनंतर आमची टीम वाहनधारकांना किंवा गॅरेजला पुढील मार्गदर्शन करते.",
      faq5Q: "केंद्राशी संपर्क कसा साधावा आणि भेट कशी ठरवावी?",
      faq5A:
        "कामाच्या वेळेत (सोमवार – शनिवार, सकाळी १०:०० – सायंकाळी ६:००; रविवार बंद) 098508 84191 वर थेट कॉल करा किंवा WhatsApp चौकशी पाठवा. येण्यापूर्वी संपर्क साधल्यास सिलिंडर हाताळणी व वेळेचे मार्गदर्शन मिळते.",
      faq5Link: "कॉल, WhatsApp आणि कामाची वेळ पहा",
      faq6Q: "सिलेंडर टेस्टिंग सेंटर कुठे आहे?",
      faq6A:
        "आमचे केंद्र महादेव मंदिराजवळ, शेवाळेवाडी, पुणे, महाराष्ट्र ४१२३०७ येथे आहे. हडपसर, फुरसुंगी, मांजरी, उरुळी देवाची आणि पुण्याच्या आसपासच्या भागातून येथे सहज येता येते.",
      faq6Link: "Google Maps वर दिशा पहा",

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
      footerAltLang: "English",

      whatsappHeroMsg:
        "नमस्कार, मला तुमच्या शेवाळेवाडी केंद्रावर CNG सिलिंडर टेस्टिंगबद्दल चौकशी करायची आहे.",
      whatsappProcessMsg:
        "नमस्कार, मला तुमच्या शेवाळेवाडी केंद्रावरील CNG सिलिंडर टेस्टिंग प्रक्रियेबद्दल माहिती हवी आहे."
    }
  };

  let activeLang = document.documentElement.getAttribute("lang") === "mr" ? "mr" : "en";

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
      if (isCurrent) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    const menuToggle = document.getElementById("menu-toggle");
    if (menuToggle) {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-label", expanded ? dict.menuCloseAria : dict.menuOpenAria);
    }

    const footerAlt = document.querySelector(".footer-alt-lang");
    if (footerAlt) {
      const targetLang = safeLang === "mr" ? "en" : "mr";
      footerAlt.setAttribute("data-lang", targetLang);
      footerAlt.setAttribute("href", targetLang === "mr" ? "/mr" : "/");
      footerAlt.setAttribute("hreflang", targetLang);
      footerAlt.setAttribute("lang", targetLang);
    }

    updateWhatsAppLinks(dict);
    saveLanguage(safeLang);
  }

  function initLanguageSwitcher() {
    const links = document.querySelectorAll(".lang-btn, .footer-alt-lang");
    const isFileProtocol = window.location.protocol === "file:";

    saveLanguage(activeLang);

    links.forEach((link) => {
      link.addEventListener("click", (event) => {
        const nextLang = link.getAttribute("data-lang");
        if (!nextLang) {
          return;
        }

        saveLanguage(nextLang);

        if (isFileProtocol) {
          event.preventDefault();
          if (nextLang !== activeLang) {
            applyLanguage(nextLang);
          }
          return;
        }

        // Preserve current section anchor when switching between / and /mr.
        if (nextLang !== activeLang && window.location.hash) {
          const baseHref = link.getAttribute("href");
          if (baseHref && !baseHref.includes("#")) {
            link.setAttribute("href", baseHref + window.location.hash);
          }
        }
      });
    });

    if (isFileProtocol) {
      try {
        const saved = window.sessionStorage.getItem(STORAGE_KEY);
        if ((saved === "en" || saved === "mr") && saved !== activeLang) {
          applyLanguage(saved);
        }
      } catch (_err) {
        // Ignore storage errors under file://.
      }
    }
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
