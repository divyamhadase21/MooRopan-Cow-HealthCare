import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
    resources: {
       /* ================= ENGLISH ================= */
      en: {
        translation: {
          // Navigation
          home: "Home",
          products: "Products",
          about: "About",
          contact: "Contact",

          // Hero Section
          heroTitle: "Innovating Dairy Farming for a Sustainable Future",
          heroSubtitle:
            "Empowering dairy farmers with cutting-edge technology to enhance productivity, health, and efficiency",
          exploreBtn: "Explore Our Products",
          contactBtn: "Contact Us",

          // Products Page
          productsTitle: "Our Products",
          mastisenseDesc: "Advanced bovine mastitis detection device.",
          siloropanDesc: "Silage additive for improved feed quality.",
          viewProduct: "View Product",

          // Testimonials
          testimonialsTitle: "What Farmers Are Saying",
          testimonialsSubtitle:
            "Don't just take our word for it. Here's what farmers across the country have experienced with MooRopan products.",
          testimonialText:
            "MooRopan products have transformed our dairy operations. Highly reliable and effective solutions.",
          watchStory: "Watch Story",

          // // About Page
          // aboutTitle: "About MooRopan",
          // aboutText:
          //   "MooRopan™ India is at the forefront of dairy technology innovation, committed to improving livestock health, feed preservation, and farm automation. By combining artificial intelligence, IoT, and biotechnology, we equip dairy farmers with solutions to maximize yield, reduce losses, and enhance operational efficiency.",
          // ourStory: "Our Story",
          // ourMission: "Our Mission",
          // ourValues: "Our Values",
          // ourLeadership: "Our Leadership",
          // visionTitle: "Our Vision",
          // storyText1:
          //   'MooRopan India Pvt. Ltd. was established with the motive of "Gau-swasthayam Rakshatu" in May 2023. We provide cattle healthcare aid/devices, services and consultations pan India.',
          // storyText2:
          //   "Our products facilitate better management of herd. Our affordable products reduce cow morbidity, enhance milk quantity and quality.",
          // missionText:
          //   "At MooRopan, we are dedicated to revolutionizing cattle healthcare through innovative and sustainable solutions. Our mission is to blend scientific research with practical agricultural needs, delivering affordable and effective healthcare technologies to farmers across India.",
          // visionPoint1: "Advanced cattle healthcare solutions",
          // visionPoint2:
          //   "Create a sustainable ecosystem where traditional wisdom meets modern innovation",
          // visionPoint3: "Fostering a healthier, more productive agricultural community",
          // valuesText1:
          //   "At MooRopan, integrity forms the foundation of everything we do. We believe in transparent practices, ethical innovation, and farmer-first solutions.",
          // valuesText2:
          //   "Our commitment is to continuously innovate while preserving traditional wisdom, empowering farmers with reliable and impactful solutions.",
          // leadershipText1:
          //   "MooRopan’s leadership is driven by a vision to transform cattle healthcare through research, technology, and compassion.",
          // leadershipText2:
          //   "Our leadership team focuses on building a sustainable ecosystem that supports farmers and enhances productivity across India.",

          // About Page
aboutTitle: "About MooRopan",
aboutText:
  "MooRopan™ India is at the forefront of dairy technology innovation, committed to improving livestock health, feed preservation, and farm automation. By combining artificial intelligence, IoT, and biotechnology, we equip dairy farmers with solutions to maximize yield, reduce losses, and enhance operational efficiency.",

ourStory: "Our Story",
ourMission: "Our Mission",
ourValues: "Our Values",
ourLeadership: "Our Leadership",
visionTitle: "Our Vision",

storyText1:
  'MooRopan India Pvt. Ltd. was established with the motive of "Gau-swasthayam Rakshatu" in May 2023. We provide cattle healthcare aid/devices, services and consultations pan India.',
storyText2:
  "Our products facilitate better herd management. Our affordable solutions reduce cow morbidity and enhance milk quantity and quality.",

missionText:
  "At MooRopan, we are dedicated to revolutionizing cattle healthcare through innovative and sustainable solutions. Our mission is to blend scientific research with practical agricultural needs, delivering affordable and effective healthcare technologies to farmers across India.",

visionPoint1: "Advanced cattle healthcare solutions",
visionPoint2:
  "Create a sustainable ecosystem where traditional wisdom meets modern innovation",
visionPoint3:
  "Fostering a healthier, more productive agricultural community",

/* ================= VALUES CARDS ================= */

value1Title: "Sustainability",
value1Text:
  "We source ingredients responsibly and use eco-friendly manufacturing processes to minimize our environmental footprint.",

value2Title: "Quality",
value2Text:
  "Every product undergoes rigorous testing to ensure it meets strict standards for safety, nutrition, and performance.",

value3Title: "Partnership",
value3Text:
  "We work closely with farmers to understand their needs and provide personalized, reliable, and long-term support solutions.",

/* ================= LEADERSHIP ================= */

leader1Name: "Dr. Ankita Singh",
leader1Role: "Founder",

leader2Name: "Mr. Aryan Donga",
leader2Role: "Co-Founder",

leader3Name: "Mrs. Supriya Shetkal",
leader3Role: "CFO",

  /*=======================================================*/
          // Contact Page
          contactTitle: "Contact Us",
          contactSubtitle:
            "We would love to connect with you! Please fill out the form below or reach us using the details provided.",
          emailUs: "Email Us",
          callUs: "Call Us",
          visitUs: "Visit Us",
          responseTime: "Typical response time: 24 hours",
          workingHours: "Monday–Friday: 8am–5pm IST",
          viewMap: "View on Google Maps",
          namePlaceholder: "Name",
          mobilePlaceholder: "Mobile Number",
          emailPlaceholder: "Email Address",
          messagePlaceholder: "Message",
          submitBtn: "Submit",

          // Footer
          footerDesc:
            "Innovating Dairy, Empowering Farmers – Affordable Solutions for a Better Tomorrow",
          callUsFooter: "Call Us",
          productsFooter: "Products",
          companyFooter: "Company",
          aboutUsFooter: "About Us",
          allRights: "All rights reserved.",
        },
      },

      /* ================= MARATHI ================= */
mr: {
  translation: {
    // Navigation
    home: "मुख्यपृष्ठ",
    products: "उत्पादने",
    about: "आमच्याबद्दल",
    contact: "संपर्क",

    // Hero Section
    heroTitle: "शाश्वत भविष्यासाठी दुग्धशेतीत नवकल्पना",
    heroSubtitle:
      "दुग्धशेतकऱ्यांना उत्पादनक्षमता, आरोग्य आणि कार्यक्षमता वाढवण्यासाठी आधुनिक तंत्रज्ञानाची साथ",
    exploreBtn: "आमची उत्पादने पाहा",
    contactBtn: "संपर्क करा",

    // Products Page
    productsTitle: "आमची उत्पादने",
    mastisenseDesc: "गायींमध्ये मॅस्टायटिस शोधण्यासाठी प्रगत उपकरण.",
    siloropanDesc: "उत्तम खाद्य गुणवत्तेसाठी सायलेज अ‍ॅडिटिव्ह.",
    viewProduct: "उत्पादन पहा",

    // Testimonials
    testimonialsTitle: "शेतकरी काय म्हणतात",
    testimonialsSubtitle:
      "फक्त आमच्यावर विश्वास ठेवू नका. देशभरातील शेतकऱ्यांचा MooRopan उत्पादनांबद्दलचा अनुभव पहा.",
    testimonialText:
      "MooRopan उत्पादनांनी आमच्या दुग्धव्यवसायात मोठा बदल घडवला. अत्यंत विश्वासार्ह आणि प्रभावी उपाय.",
    watchStory: "कथा पहा",

    // // About Page
    // aboutTitle: "मूरोपन बद्दल",
    // aboutText:
    //   "मूरोपन™ इंडिया दुग्ध तंत्रज्ञानात नवकल्पनांचा अग्रणी आहे, जो जनावरांच्या आरोग्य, चारा जतन आणि फार्म ऑटोमेशन सुधारण्यास वचनबद्ध आहे. कृत्रिम बुद्धिमत्ता, IoT आणि बायोटेक्नॉलॉजी एकत्र करून आम्ही दुग्ध शेतकऱ्यांना अशा उपाययोजना पुरवतो ज्यामुळे उत्पादन जास्त होते, तोटा कमी होतो आणि कार्यक्षमता वाढते.",
    // ourStory: "आमची कथा",
    // ourMission: "आमचे ध्येय",
    // ourValues: "आमचे मूल्य",
    // ourLeadership: "आमचे नेतृत्व",
    // visionTitle: "आमची दृष्टी",
    // storyText1:
    //   "मूरोपन इंडिया प्रा. लि. ची स्थापना मे 2023 मध्ये 'गौ-स्वास्थ्यं रक्षतु' या उद्देशाने झाली.",
    // storyText2:
    //   "आमची उत्पादने पशुधन व्यवस्थापन सुधारतात आणि दूधाची गुणवत्ता व उत्पादन वाढवतात.",
    // missionText:
    //   "मूरोपनमध्ये आम्ही नाविन्यपूर्ण आणि टिकाऊ उपायांद्वारे पशू आरोग्यसेवेत क्रांती घडवून आणण्यास वचनबद्ध आहोत.",
    // visionPoint1: "प्रगत पशू आरोग्य उपाय",
    // visionPoint2: "परंपरा आणि आधुनिक तंत्रज्ञान यांचा संगम",
    // visionPoint3: "निरोगी आणि उत्पादक कृषी समुदाय",
    // valuesText1: "मूरोपनमध्ये प्रामाणिकपणा ही आमची पायाभूत मूल्ये आहेत.",
    // valuesText2:
    //   "आम्ही शेतकऱ्यांना विश्वासार्ह आणि परिणामकारक उपाय देण्यास कटिबद्ध आहोत.",
    // leadershipText1: "आमचे नेतृत्व संशोधन आणि तंत्रज्ञानाच्या माध्यमातून परिवर्तन घडवते.",
    // leadershipText2:
    //   "आमचा संघ शाश्वत आणि सक्षम कृषी परिसंस्था निर्माण करण्यावर लक्ष केंद्रित करतो.",

    
          // About Page
aboutTitle: "मूरोपन बद्दल",
aboutText:
  "मूरोपन™ इंडिया डेअरी तंत्रज्ञानातील नवकल्पनांच्या अग्रस्थानी आहे, जे पशुधन आरोग्य, चारा संरक्षण आणि फार्म ऑटोमेशन सुधारण्यासाठी कटिबद्ध आहे. कृत्रिम बुद्धिमत्ता, IoT आणि बायोटेक्नॉलॉजी यांचा संगम करून आम्ही दुग्ध उत्पादक शेतकऱ्यांना उत्पादन वाढवणे, तोटा कमी करणे आणि कार्यक्षमता सुधारण्यासाठी उपाय प्रदान करतो.",

ourStory: "आमची कथा",
ourMission: "आमचे ध्येय",
ourValues: "आमचे मूल्य",
ourLeadership: "आमचे नेतृत्व",
visionTitle: "आमची दृष्टी",

storyText1:
  'मूरोपन इंडिया प्रा. लि. ची स्थापना मे 2023 मध्ये "गौ-स्वास्थ्यं रक्षतु" या उद्देशाने करण्यात आली. आम्ही संपूर्ण भारतात पशु आरोग्य उपकरणे, सेवा आणि सल्ला प्रदान करतो.',
storyText2:
  "आमची उत्पादने कळप व्यवस्थापन सुधारतात. आमचे परवडणारे उपाय गायींची आजारपण कमी करतात आणि दूधाची मात्रा व गुणवत्ता वाढवतात.",

missionText:
  "मूरोपनमध्ये आम्ही नाविन्यपूर्ण आणि शाश्वत उपायांद्वारे पशु आरोग्य क्षेत्रात क्रांती घडवण्यासाठी समर्पित आहोत. आमचे ध्येय म्हणजे वैज्ञानिक संशोधन आणि व्यावहारिक कृषी गरजा यांचा संगम करून शेतकऱ्यांना परवडणारी आणि प्रभावी आरोग्य तंत्रज्ञान उपलब्ध करून देणे.",

visionPoint1: "प्रगत पशु आरोग्य उपाय",
visionPoint2:
  "पारंपरिक ज्ञान आणि आधुनिक नवकल्पना यांचा संगम असलेली शाश्वत प्रणाली निर्माण करणे",
visionPoint3:
  "आरोग्यदायी आणि अधिक उत्पादक कृषी समुदाय घडवणे",

/* ================= VALUES CARDS ================= */

value1Title: "शाश्वतता",
value1Text:
  "आम्ही जबाबदारीने घटकसामग्री निवडतो आणि पर्यावरणीय परिणाम कमी करण्यासाठी पर्यावरणपूरक उत्पादन प्रक्रिया वापरतो.",

value2Title: "गुणवत्ता",
value2Text:
  "प्रत्येक उत्पादन कठोर चाचण्यांमधून जाते जेणेकरून सुरक्षा, पोषण आणि कार्यक्षमता यांचे उच्च मानक सुनिश्चित करता येतील.",

value3Title: "भागीदारी",
value3Text:
  "आम्ही शेतकऱ्यांसोबत जवळून काम करून त्यांच्या गरजा समजून घेतो आणि वैयक्तिक, विश्वासार्ह व दीर्घकालीन समर्थन उपाय प्रदान करतो.",
/* ================= LEADERSHIP ================= */

/* ================= LEADERSHIP ================= */

leader1Name: "डॉ. अंकिता सिंह",
leader1Role: "संस्थापक",

leader2Name: "श्री आर्यन डोंगा",
leader2Role: "सह-संस्थापक",

leader3Name: "सौ. सुप्रिया शेटकल",
leader3Role: "मुख्य वित्त अधिकारी (CFO)",


    // Contact
    contactTitle: "संपर्क करा",
    contactSubtitle:
      "आम्हाला तुमच्याशी जोडले जाऊन आनंद होईल! कृपया खालील फॉर्म भरा किंवा दिलेल्या तपशीलांद्वारे आमच्याशी संपर्क साधा.",
    emailUs: "ईमेल करा",
    callUs: "आम्हाला कॉल करा",
    visitUs: "आमच्या भेटीस या",
    responseTime: "साधारण प्रतिसाद वेळ: २४ तास",
    workingHours: "सोमवार–शुक्रवार: सकाळी ८ ते संध्याकाळी ५",
    viewMap: "Google Maps वर पहा",
    namePlaceholder: "नाव",
    mobilePlaceholder: "मोबाइल नंबर",
    emailPlaceholder: "ईमेल पत्ता",
    messagePlaceholder: "संदेश",
    submitBtn: "सबमिट करा",

    // Footer
    footerDesc:
      "दुग्धशेतीत नवकल्पना, शेतकऱ्यांना सक्षम बनवणे – उज्ज्वल भविष्यासाठी परवडणारी उपाययोजना",
    callUsFooter: "आम्हाला कॉल करा",
    productsFooter: "उत्पादने",
    companyFooter: "कंपनी",
    aboutUsFooter: "आमच्याबद्दल",
    allRights: "सर्व हक्क राखीव.",
  },
},

      /* ================= HINDI ================= */
      hi: {
        translation: {
          // Navigation
          home: "होम",
          products: "उत्पाद",
          about: "हमारे बारे में",
          contact: "संपर्क",

          // Hero Section
          heroTitle: "सतत भविष्य के लिए डेयरी फार्मिंग में नवाचार",
          heroSubtitle:
            "डेयरी किसानों को उत्पादकता, स्वास्थ्य और दक्षता बढ़ाने के लिए आधुनिक तकनीक से सशक्त बनाना",
          exploreBtn: "हमारे उत्पाद देखें",
          contactBtn: "संपर्क करें",

          // Products
          productsTitle: "हमारे उत्पाद",
          mastisenseDesc:
            "गायों में मास्टाइटिस पहचानने के लिए उन्नत उपकरण।",
          siloropanDesc:
            "बेहतर चारे की गुणवत्ता के लिए साइलिज एडिटिव।",
          viewProduct: "उत्पाद देखें",

          // Testimonials
          testimonialsTitle: "किसान क्या कह रहे हैं",
          testimonialsSubtitle:
            "सिर्फ हमारी बात पर विश्वास न करें। पूरे देश के किसानों का MooRopan उत्पादों के साथ अनुभव देखें।",
          testimonialText:
            "MooRopan उत्पादों ने हमारे डेयरी संचालन को बदल दिया है। बेहद विश्वसनीय और प्रभावी समाधान।",
          watchStory: "कहानी देखें",

          // // About Page
          // aboutTitle: "मूरोपन के बारे में",
          // aboutText:
          //   "मूरोपन™ इंडिया डेयरी तकनीक में नवाचार के अग्रणी हैं, जो पशु स्वास्थ्य, चारे के संरक्षण और फार्म ऑटोमेशन में सुधार के लिए समर्पित हैं। कृत्रिम बुद्धिमत्ता, IoT और बायोटेक्नोलॉजी को मिलाकर हम डेयरी किसानों को ऐसे समाधान प्रदान करते हैं जो उत्पादन अधिकतम करें, नुकसान कम करें और संचालन दक्षता बढ़ाएं।",
          // ourStory: "हमारी कहानी",
          // ourMission: "हमारा मिशन",
          // ourValues: "हमारे मूल्य",
          // ourLeadership: "हमारा नेतृत्व",
          // visionTitle: "हमारी दृष्टि",
          // storyText1:
          //   "मूरोपन इंडिया प्राइवेट लिमिटेड की स्थापना मई 2023 में 'गौ-स्वास्थ्यं रक्षतु' के उद्देश्य से हुई।",
          // storyText2:
          //   "हमारे उत्पाद झुंड प्रबंधन को बेहतर बनाते हैं और दूध की मात्रा व गुणवत्ता बढ़ाते हैं।",
          // missionText:
          //   "मूरोपन में हम नवाचार और टिकाऊ समाधानों के माध्यम से पशु स्वास्थ्य सेवा में क्रांति लाने के लिए समर्पित हैं।",
          // visionPoint1: "उन्नत पशु स्वास्थ्य समाधान",
          // visionPoint2: "परंपरा और आधुनिक तकनीक का संगम",
          // visionPoint3: "स्वस्थ और उत्पादक कृषि समुदाय",
          // valuesText1:
          //   "मूरोपन में ईमानदारी हमारी नींव है। हम पारदर्शिता और नैतिक नवाचार में विश्वास रखते हैं।",
          // valuesText2:
          //   "हम किसानों को विश्वसनीय और प्रभावी समाधान प्रदान करने के लिए प्रतिबद्ध हैं।",
          // leadershipText1:
          //   "हमारा नेतृत्व अनुसंधान और तकनीक के माध्यम से परिवर्तन लाने के लिए प्रेरित है।",
          // leadershipText2:
          //   "हम किसानों को सशक्त बनाने और उत्पादकता बढ़ाने पर केंद्रित हैं।",


    // About Page
aboutTitle: "मूरोपन के बारे में",
aboutText:
  "मूरोपन™ इंडिया डेयरी तकनीकी नवाचार में अग्रणी है, जो पशुधन स्वास्थ्य, चारा संरक्षण और फार्म ऑटोमेशन को बेहतर बनाने के लिए प्रतिबद्ध है। कृत्रिम बुद्धिमत्ता, IoT और बायोटेक्नोलॉजी के संयोजन से हम डेयरी किसानों को ऐसे समाधान प्रदान करते हैं जो उत्पादन बढ़ाएँ, नुकसान कम करें और संचालन दक्षता में सुधार करें।",

ourStory: "हमारी कहानी",
ourMission: "हमारा मिशन",
ourValues: "हमारे मूल्य",
ourLeadership: "हमारा नेतृत्व",
visionTitle: "हमारी दृष्टि",

storyText1:
  'मूरोपन इंडिया प्रा. लि. की स्थापना मई 2023 में "गौ-स्वास्थ्यं रक्षतु" के उद्देश्य से की गई। हम पूरे भारत में पशु स्वास्थ्य उपकरण, सेवाएँ और परामर्श प्रदान करते हैं।',
storyText2:
  "हमारे उत्पाद बेहतर झुंड प्रबंधन में सहायक हैं। हमारे किफायती समाधान गायों की बीमारियों को कम करते हैं तथा दूध की मात्रा और गुणवत्ता में वृद्धि करते हैं।",

missionText:
  "मूरोपन में हम नवाचार और टिकाऊ समाधानों के माध्यम से पशु स्वास्थ्य सेवा में क्रांति लाने के लिए समर्पित हैं। हमारा मिशन वैज्ञानिक अनुसंधान को व्यावहारिक कृषि आवश्यकताओं के साथ जोड़ते हुए किसानों को सुलभ और प्रभावी स्वास्थ्य तकनीक प्रदान करना है।",

visionPoint1: "उन्नत पशु स्वास्थ्य समाधान",
visionPoint2:
  "ऐसा टिकाऊ पारिस्थितिकी तंत्र बनाना जहाँ पारंपरिक ज्ञान आधुनिक नवाचार से मिले",
visionPoint3:
  "एक स्वस्थ और अधिक उत्पादक कृषि समुदाय को बढ़ावा देना",

/* ================= VALUES CARDS ================= */

value1Title: "सततता",
value1Text:
  "हम जिम्मेदारी से सामग्री का स्रोत चुनते हैं और पर्यावरणीय प्रभाव को कम करने के लिए पर्यावरण-अनुकूल निर्माण प्रक्रियाओं का उपयोग करते हैं।",

value2Title: "गुणवत्ता",
value2Text:
  "हर उत्पाद कड़े परीक्षण से गुजरता है ताकि सुरक्षा, पोषण और प्रदर्शन के उच्च मानकों को सुनिश्चित किया जा सके।",

value3Title: "साझेदारी",
value3Text:
  "हम किसानों के साथ मिलकर उनकी आवश्यकताओं को समझते हैं और व्यक्तिगत, विश्वसनीय एवं दीर्घकालिक समर्थन समाधान प्रदान करते हैं।",

/* ================= LEADERSHIP ================= */


leader1Name: "डॉ. अंकिता सिंह",
leader1Role: "संस्थापक",

leader2Name: "श्री आर्यन डोंगा",
leader2Role: "सह-संस्थापक",

leader3Name: "श्रीमती सुप्रिया शेटकल",
leader3Role: "मुख्य वित्त अधिकारी (CFO)",

          // Contact
          contactTitle: "संपर्क करें",
          contactSubtitle:
            "हम आपसे जुड़ना पसंद करेंगे! कृपया नीचे दिया गया फॉर्म भरें या दिए गए विवरण के माध्यम से हमसे संपर्क करें।",
          emailUs: "ईमेल करें",
          callUs: "हमें कॉल करें",
          visitUs: "हमसे मिलने आएं",
          responseTime: "सामान्य प्रतिक्रिया समय: 24 घंटे",
          workingHours: "सोमवार–शुक्रवार: सुबह 8 बजे से शाम 5 बजे तक",
          viewMap: "Google Maps पर देखें",
          namePlaceholder: "नाम",
          mobilePlaceholder: "मोबाइल नंबर",
          emailPlaceholder: "ईमेल पता",
          messagePlaceholder: "संदेश",
          submitBtn: "सबमिट करें",

          // Footer
          footerDesc:
            "डेयरी में नवाचार, किसानों को सशक्त बनाना – बेहतर कल के लिए किफायती समाधान",
          callUsFooter: "हमें कॉल करें",
          productsFooter: "उत्पाद",
          companyFooter: "कंपनी",
          aboutUsFooter: "हमारे बारे में",
          allRights: "सर्वाधिकार सुरक्षित।",
        },
      },
    },
  });

export default i18n;