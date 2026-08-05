(function () {
  const LANGS = {
    en: { name: 'English', flag: '🇬🇧' },
    hi: { name: 'हिन्दी', flag: '🇮🇳' },
    ta: { name: 'தமிழ்', flag: '🇮🇳' },
    te: { name: 'తెలుగు', flag: '🇮🇳' },
    bn: { name: 'বাংলা', flag: '🇮🇳' },
    mr: { name: 'मराठी', flag: '🇮🇳' }
  };

  const DICT = {
    'nav.home': { en: 'Home', hi: 'होम', ta: 'முகப்பு', te: 'హోమ్', bn: 'হোম', mr: 'होम' },
    'nav.jobs': { en: 'Jobs', hi: 'नौकरियां', ta: 'வேலைகள்', te: 'ఉద్యోగాలు', bn: 'চাকরি', mr: 'नोकऱ्या' },
    'nav.learn': { en: 'Learn', hi: 'सीखें', ta: 'கற்க', te: 'నేర్చుకోండి', bn: 'শেখো', mr: 'शिका' },
    'nav.about': { en: 'About', hi: 'हमारे बारे में', ta: 'எங்களை பற்றி', te: 'మా గురించి', bn: 'আমাদের সম্পর্কে', mr: 'आमच्याबद्दल' },
    'nav.contact': { en: 'Contact', hi: 'संपर्क', ta: 'தொடர்பு', te: 'సంప్రదించండి', bn: 'যোগাযোগ', mr: 'संपर्क' },
    'nav.dashboard': { en: 'Dashboard', hi: 'डैशबोर्ड', ta: 'டாஷ்போர்டு', te: 'డాష్బోర్డ్', bn: 'ড্যাশবোর্ড', mr: 'डॅशबोर्ड' },
    'nav.profile': { en: 'Profile', hi: 'प्रोफ़ाइल', ta: 'சுயவிவரம்', te: 'ప్రొఫైల్', bn: 'প্রোফাইল', mr: 'प्रोफाइल' },
    'nav.saved': { en: 'Saved', hi: 'सहेजे गए', ta: 'சேமித்தவை', te: 'సేవ్ చేసినవి', bn: 'সংরক্ষিত', mr: 'जतन केलेले' },
    'nav.applications': { en: 'Applications', hi: 'आवेदन', ta: 'விண்ணப்பங்கள்', te: 'దరఖాస్తులు', bn: 'আবেদনসমূহ', mr: 'अर्ज' },
    'nav.login': { en: 'Login', hi: 'लॉगिन', ta: 'உள்நுழைக', te: 'లాగిన్', bn: 'লগইন', mr: 'लॉगिन' },
    'nav.register': { en: 'Register', hi: 'पंजीकरण', ta: 'பதிவு', te: 'నమోదు', bn: 'রেজিস্টার', mr: 'नोंदणी' },
    'nav.logout': { en: 'Logout', hi: 'लॉगआउट', ta: 'வெளியேறு', te: 'లాగ్అవుట్', bn: 'লগআউট', mr: 'लॉगआउट' },
    'nav.language': { en: 'Language', hi: 'भाषा', ta: 'மொழி', te: 'భాష', bn: 'ভাষা', mr: 'भाषा' },

    'hero.title': { en: 'Find Your Dream Job', hi: 'अपना सपनों की नौकरी खोजें', ta: 'உங்கள் கனவு வேலையைக் கண்டறியுங்கள்', te: 'మీ కలల ఉద్యోగాన్ని కనుగొనండి', bn: 'আপনার স্বপ্নের চাকরি খুঁজুন', mr: 'तुमचे स्वप्नातील नोकरी शोधा' },
    'hero.sub': { en: 'Verified jobs, internships, government exams and career opportunities for everyone across India.', hi: 'पूरे भारत में सभी के लिए सत्यापित नौकरियां, इंटर्नशिप, सरकारी परीक्षाएं और करियर के अवसर।', ta: 'இந்தியா முழுவதும் அனைவருக்கும் சரிபார்க்கப்பட்ட வேலைகள், பயிற்சிகள், அரசு தேர்வுகள் மற்றும் தொழில் வாய்ப்புகள்.', te: 'భారతదేశం అంతటా అందరికీ ధృవీకరించబడిన ఉద్యోగాలు, ఇంటర్న్షిప్లు, ప్రభుత్వ పరీక్షలు మరియు కెరీర్ అవకాశాలు.', bn: 'ভারত জুড়ে সবার জন্য যাচাইকৃত চাকরি, ইন্টার্নশিপ, সরকারি পরীক্ষা এবং ক্যারিয়ারের সুযোগ।', mr: 'भारतभरातील प्रत्येकासाठी प्रमाणित नोकऱ्या, इंटर्नशिप, सरकारी परीक्षा आणि करिअर संधी.' },
    'hero.browse': { en: 'Browse Jobs', hi: 'नौकरियां ब्राउज़ करें', ta: 'வேலைகளைப் பார்க்கவும்', te: 'ఉద్యోగాలు చూడండి', bn: 'চাকরি দেখুন', mr: 'नोकऱ्या बघा' },
    'hero.learn': { en: 'Learn New Skills', hi: 'नए कौशल सीखें', ta: 'புதிய திறன்களை கற்கவும்', te: 'కొత్త నైపుణ్యాలు నేర్చుకోండి', bn: 'নতুন দক্ষতা শিখুন', mr: 'नवीन कौशल्ये शिका' },

    'search.placeholder': { en: 'Search by job title, company or location', hi: 'नौकरी के शीर्षक, कंपनी या स्थान से खोजें', ta: 'வேலை தலைப்பு, நிறுவனம் அல்லது இடம் மூலம் தேடுங்கள்', te: 'ఉద్యోగ శీర్షిక, కంపెనీ లేదా స్థానం ద్వారా వెతకండి', bn: 'চাকরির শিরোনাম, কোম্পানি বা অবস্থান দিয়ে খুঁজুন', mr: 'नोकरी शीर्षक, कंपनी किंवा स्थानानुसार शोधा' },
    'search.btn': { en: 'Search', hi: 'खोजें', ta: 'தேடு', te: 'వెతకండి', bn: 'খুঁজুন', mr: 'शोधा' },

    'cat.title': { en: 'Explore Job Categories', hi: 'नौकरी की श्रेणियां देखें', ta: 'வேலை வகைகளை ஆராயுங்கள்', te: 'ఉద్యోగ వర్గాలను అన్వేషించండి', bn: 'চাকরির বিভাগ দেখুন', mr: 'नोकरी श्रेणी शोधा' },
    'cat.sub': { en: 'Find jobs matching your degree and career goals', hi: 'अपनी डिग्री और करियर लक्ष्यों से मेल खाती नौकरियां खोजें', ta: 'உங்கள் பட்டம் மற்றும் தொழில் இலக்குகளுக்கு ஏற்ற வேலைகளைக் கண்டறியுங்கள்', te: 'మీ డిగ్రీ మరియు కెరీర్ లక్ష్యాలకు సరిపోయే ఉద్యోగాలను కనుగొనండి', bn: 'আপনার ডিগ্রি এবং ক্যারিয়ার লক্ষ্যের সাথে মিলে যায় এমন চাকরি খুঁজুন', mr: 'तुमच्या पदवी आणि करिअर उद्दिष्टांशी जुळणाऱ्या नोकऱ्या शोधा' },

    'gov.title': { en: 'Sarkari Naukri & Defence Exams', hi: 'सरकारी नौकरी और रक्षा परीक्षाएं', ta: 'அரசு வேலை & பாதுகாப்பு தேர்வுகள்', te: 'ప్రభుత్వ ఉద్యోగాలు & డిఫెన్స్ పరీక్షలు', bn: 'সরকারি চাকরি ও প্রতিরক্ষা পরীক্ষা', mr: 'सरकारी नोकरी आणि संरक्षण परीक्षा' },
    'gov.sub': { en: 'Prepare for UPSC, BPSC, AFCAT, CDS, NDA, SSC and Banking jobs with verified government openings.', hi: 'UPSC, BPSC, AFCAT, CDS, NDA, SSC और बैंकिंग नौकरियों की तैयारी सत्यापित सरकारी भर्तियों के साथ करें।', ta: 'சரிபார்க்கப்பட்ட அரசு காலியிடங்களுடன் UPSC, BPSC, AFCAT, CDS, NDA, SSC மற்றும் வங்கி வேலைகளுக்கு தயாராகுங்கள்.', te: 'ధృవీకరించబడిన ప్రభుత్వ ఖాళీలతో UPSC, BPSC, AFCAT, CDS, NDA, SSC మరియు బ్యాంకింగ్ ఉద్యోగాలకు సిద్ధం అవ్వండి.', bn: 'যাচাইকৃত সরকারি নিয়োগের সাথে UPSC, BPSC, AFCAT, CDS, NDA, SSC এবং ব্যাংকিং চাকরির জন্য প্রস্তুতি নিন।', mr: 'प्रमाणित सरकारी भरतीसह UPSC, BPSC, AFCAT, CDS, NDA, SSC आणि बँकिंग नोकऱ्यांची तयारी करा.' },

    'featured.title': { en: 'Featured Jobs', hi: 'फीचर नौकरियां', ta: 'சிறப்பு வேலைகள்', te: 'ఫీచర్ ఉద్యోగాలు', bn: 'বৈশিষ্ট্যযুক্ত চাকরি', mr: 'वैशिष्ट्यीकृत नोकऱ्या' },
    'featured.sub': { en: 'Handpicked opportunities from top employers', hi: 'शीर्ष नियोक्ताओं से चुनिंदा अवसर', ta: 'சிறந்த முதலாளிகளிடமிருந்து தேர்ந்தெடுக்கப்பட்ட வாய்ப்புகள்', te: 'టాప్ యజమానుల నుండి ఎంపిక చేసిన అవకాశాలు', bn: 'শীর্ষ নিয়োগকর্তাদের থেকে নির্বাচিত সুযোগ', mr: 'शीर्ष नियोक्त्यांकडून निवडक संधी' },

    'skills.title': { en: 'Skills in Demand', hi: 'मांग में कौशल', ta: 'தேவைப்படும் திறன்கள்', te: 'డిమాండ్ ఉన్న నైపుణ్యాలు', bn: 'চাহিদাযুক্ত দক্ষতা', mr: 'मागणीतील कौशल्ये' },
    'skills.sub': { en: 'Trending skills that employers are hiring for in 2026', hi: '2026 में नियोक्ता जिन कौशलों के लिए भर्ती कर रहे हैं', ta: '2026-ல் முதலாளிகள் பணியமர்த்தும் பிரபலமான திறன்கள்', te: '2026లో యజమానులు నియమిస్తున్న ట్రెండింగ్ నైపుణ్యాలు', bn: '2026-এ নিয়োগকর্তারা নিয়োগ দিচ্ছেন এমন trending দক্ষতা', mr: '2026 मध्ये नियोक्ते भरती करत असलेली ट्रेंडिंग कौशल्ये' },
    'skills.start': { en: 'Start Learning', hi: 'सीखना शुरू करें', ta: 'கற்றலைத் தொடங்குங்கள்', te: 'నేర్చుకోవడం ప్రారంభించండి', bn: 'শেখা শুরু করুন', mr: 'शिकणे सुरू करा' },

    'learncta.title': { en: 'Learn Something New Today', hi: 'आज कुछ नया सीखें', ta: 'இன்று புதிதாக ஒன்றைக் கற்கவும்', te: 'ఈరోజు కొత్తది నేర్చుకోండి', bn: 'আজ নতুন কিছু শিখুন', mr: 'आज काहीतरी नवीन शिका' },
    'learncta.sub': { en: 'Explore free courses and build in-demand skills to boost your career.', hi: 'मुफ्त पाठ्यक्रम खोजें और अपने करियर को बढ़ावा देने के लिए मांग वाले कौशल बनाएं।', ta: 'இலவச படிப்புகளை ஆராய்ந்து உங்கள் வாழ்க்கையை மேம்படுத்த தேவையான திறன்களை வளர்க்கவும்.', te: 'ఉచిత కోర్సులను అన్వేషించండి మరియు మీ కెరీర్ను పెంచడానికి డిమాండ్ నైపుణ్యాలను పెంచుకోండి.', bn: 'ফ্রি কোর্স অন্বেষণ করুন এবং আপনার ক্যারিয়ার বাড়াতে চাহিদাযুক্ত দক্ষতা গড়ে তুলুন।', mr: 'विनामूल्य अभ्यासक्रम शोधा आणि तुमचे करिअर वाढवण्यासाठी कौशल्ये विकसित करा.' },

    'why.title': { en: 'Why Choose Udyog Saarthi?', hi: 'उद्योग सारथी को क्यों चुनें?', ta: 'உத்யோக் சாரதியை ஏன் தேர்வு செய்ய வேண்டும்?', te: 'ఉద్యోగ్ సారథిని ఎందుకు ఎంచుకోవాలి?', bn: 'উদ্যোগ সারথি কেন বেছে নেবেন?', mr: 'उद्योग सारथी का निवडावे?' },
    'why.verified': { en: 'Verified Jobs', hi: 'सत्यापित नौकरियां', ta: 'சரிபார்க்கப்பட்ட வேலைகள்', te: 'ధృవీకరించబడిన ఉద్యోగాలు', bn: 'যাচাইকৃত চাকরি', mr: 'प्रमाणित नोकऱ्या' },
'why.companies': { en: 'Companies', hi: 'कंपनियां', ta: 'நிறுவனங்கள்', te: 'కంపెనీలు', bn: 'কোম্পানি', mr: 'कंपन्या' },
    'why.seekers': { en: 'Job Seekers', hi: 'नौकरी चाहने वाले', ta: 'வேலை தேடுபவர்கள்', te: 'ఉద్యోగార్థులు', bn: 'চাকরি প্রার্থী', mr: 'नोकरी शोधक' },
    'why.exams': { en: 'Govt. Exams', hi: 'सरकारी परीक्षाएं', ta: 'அரசு தேர்வுகள்', te: 'ప్రభుత్వ పరీక్షలు', bn: 'সরকারি পরীক্ষা', mr: 'सरकारी परीक्षा' },

    'how.title': { en: 'How It Works', hi: 'यह कैसे काम करता है', ta: 'இது எப்படி செயல்படுகிறது', te: 'ఇది ఎలా పనిచేస్తుంది', bn: 'এটি কীভাবে কাজ করে', mr: 'हे कसे कार्य करते' },
    'how.step1': { en: 'Create Your Profile', hi: 'अपनी प्रोफ़ाइल बनाएं', ta: 'உங்கள் சுயவிவரத்தை உருவாக்கவும்', te: 'మీ ప్రొఫైల్ను సృష్టించండి', bn: 'আপনার প্রোফাইল তৈরি করুন', mr: 'तुमचे प्रोफाइल तयार करा' },
    'how.step1d': { en: 'Register and build your professional profile in minutes.', hi: 'पंजीकरण करें और मिनटों में अपना प्रोफेशनल प्रोफ़ाइल बनाएं।', ta: 'பதிவுசெய்து நிமிடங்களில் உங்கள் தொழில்முறை சுயவிவரத்தை உருவாக்குங்கள்.', te: 'నమోదు చేసుకోండి మరియు నిమిషాల్లో మీ ప్రొఫెషనల్ ప్రొఫైల్ను రూపొందించండి.', bn: 'নিবন্ধন করুন এবং মিনিটের মধ্যে আপনার পেশাদার প্রোফাইল তৈরি করুন।', mr: 'नोंदणी करा आणि मिनिटांत तुमचे व्यावसायिक प्रोफाइल तयार करा.' },
    'how.step2': { en: 'Search & Save Jobs', hi: 'नौकरियां खोजें और सहेजें', ta: 'வேலைகளைத் தேடி சேமிக்கவும்', te: 'ఉద్యోగాలను వెతకండి & సేవ్ చేయండి', bn: 'চাকরি খুঁজুন এবং সংরক্ষণ করুন', mr: 'नोकऱ्या शोधा आणि जतन करा' },
    'how.step3': { en: 'Apply & Track', hi: 'आवेदन करें और ट्रैक करें', ta: 'விண்ணப்பித்து கண்காணிக்கவும்', te: 'దరఖాస్తు చేసి ట్రాక్ చేయండి', bn: 'আবেদন করুন এবং ট্র্যাক করুন', mr: 'अर्ज करा आणि ट्रॅक करा' },
    'how.step4': { en: 'Learn & Grow', hi: 'सीखें और बढ़ें', ta: 'கற்று வளருங்கள்', te: 'నేర్చుకోండి & ఎదగండి', bn: 'শিখুন এবং বেড়ে উঠুন', mr: 'शिका आणि वाढा' },

    'footer.rights': { en: 'All Rights Reserved', hi: 'सर्वाधिकार सुरक्षित', ta: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை', te: 'సర్వ హక్కులు రిజర్వ్ చేయబడ్డాయి', bn: 'সর্বস্বত্ব সংরক্ষিত', mr: 'सर्व हक्क राखीव' },

    'jobs.title': { en: 'Find Your Perfect Job', hi: 'अपनी सही नौकरी खोजें', ta: 'உங்கள் சரியான வேலையைக் கண்டறியுங்கள்', te: 'మీ ఖచ్చితమైన ఉద్యోగాన్ని కనుగొనండి', bn: 'আপনার সঠিক চাকরি খুঁজুন', mr: 'तुमची योग्य नोकरी शोधा' },
    'jobs.sub': { en: 'Search by title, company or location • Filter by category', hi: 'शीर्षक, कंपनी या स्थान से खोजें • श्रेणी से फ़िल्टर करें', ta: 'தலைப்பு, நிறுவனம் அல்லது இடம் மூலம் தேடுங்கள் • வகை மூலம் வடிகட்டவும்', te: 'శీర్షిక, కంపెనీ లేదా స్థానం ద్వారా వెతకండి • వర్గం ద్వారా ఫిల్టర్ చేయండి', bn: 'শিরোনাম, কোম্পানি বা অবস্থান দিয়ে খুঁজুন • বিভাগ দিয়ে ফিল্টার করুন', mr: 'शीर्षक, कंपनी किंवा स्थानानुसार शोधा • श्रेणीनुसार फिल्टर करा' },

    'cat.it': { en: 'IT & Engineering', hi: 'आईटी और इंजीनियरिंग', ta: 'ஐடி & பொறியியல்', te: 'ఐటీ & ఇంజనీరింగ్', bn: 'আইটি ও ইঞ্জিনিয়ারিং', mr: 'आयटी आणि अभियांत्रिकी' },
    'cat.govt': { en: 'Government Jobs', hi: 'सरकारी नौकरियां', ta: 'அரசு வேலைகள்', te: 'ప్రభుత్వ ఉద్యోగాలు', bn: 'সরকারি চাকরি', mr: 'सरकारी नोकऱ्या' },
    'cat.finance': { en: 'Finance & Commerce', hi: 'वित्त और वाणिज्य', ta: 'நிதி & வணிகம்', te: 'ఫైనాన్స్ & కామర్స్', bn: 'ফাইন্যান্স ও কমার্স', mr: 'वित्त आणि वाणिज्य' },
    'cat.management': { en: 'Management', hi: 'प्रबंधन', ta: 'மேலாண்மை', te: 'మేనేజ్‌మెంట్', bn: 'ব্যবস্থাপনা', mr: 'व्यवस्थापन' },
    'cat.media': { en: 'Media & Journalism', hi: 'मीडिया और पत्रकारिता', ta: 'ஊடகம் & பத்திரிகை', te: 'మీడియా & జర్నలిజం', bn: 'মিডিয়া ও সাংবাদিকতা', mr: 'मीडिया आणि पत्रकारिता' },
    'cat.event': { en: 'Event Management', hi: 'इवेंट प्रबंधन', ta: 'நிகழ்வு மேலாண்மை', te: 'ఈవెంట్ మేనేజ్‌మెంట్', bn: 'ইভেন্ট ম্যানেজমেন্ট', mr: 'इव्हेंट व्यवस्थापन' },
    'cat.healthcare': { en: 'Healthcare', hi: 'स्वास्थ्य सेवा', ta: 'சுகாதாரம்', te: 'హెల్త్‌కేర్', bn: 'স্বাস্থ্যসেবা', mr: 'आरोग्यसेवा' },
    'cat.education': { en: 'Education & Teaching', hi: 'शिक्षा और शिक्षण', ta: 'கல்வி & கற்பித்தல்', te: 'విద్య & బోధన', bn: 'শিক্ষা ও শিক্ষকতা', mr: 'शिक्षण आणि अध्यापन' },
    'cat.retail': { en: 'Retail & Sales', hi: 'खुदरा और बिक्री', ta: 'சில்லறை & விற்பனை', te: 'రిటైల్ & సేల్స్', bn: 'খুচরা ও বিক্রয়', mr: 'किरकोळ आणि विक्री' },
    'cat.hospitality': { en: 'Hospitality & Food', hi: 'आतिथ्य और खाद्य', ta: 'விருந்தோம்பல் & உணவு', te: 'హాస్పిటాలిటీ & ఫుడ్', bn: 'আতিথেয়তা ও খাদ্য', mr: 'आदरातिथ्य आणि अन्न' },
    'cat.transport': { en: 'Transport & Driving', hi: 'परिवहन और ड्राइविंग', ta: 'போக்குவரத்து & ஓட்டுதல்', te: 'రవాణా & డ్రైవింగ్', bn: 'পরিবহন ও ড্রাইভিং', mr: 'वाहतूक आणि वाहन चालवणे' },
    'cat.skilled': { en: 'Skilled Workers', hi: 'कुशल श्रमिक', ta: 'திறமையான தொழிலாளர்கள்', te: 'నైపుణ్య కార్మికులు', bn: 'দক্ষ শ্রমিক', mr: 'कुशल कामगार' },
    'cat.security': { en: 'Security', hi: 'सुरक्षा', ta: 'பாதுகாப்பு', te: 'భద్రత', bn: 'নিরাপত্তা', mr: 'सुरक्षा' },
    'cat.beauty': { en: 'Beauty & Wellness', hi: 'सौंदर्य और वेलनेस', ta: 'அழகு & ஆரோக்கியம்', te: 'బ్యూటీ & వెల్నెస్', bn: 'সৌন্দর্য ও ওয়েলনেস', mr: 'सौंदर्य आणि वेलनेस' },
    'cat.agriculture': { en: 'Agriculture', hi: 'कृषि', ta: 'வேளாண்மை', te: 'వ్యవసాయం', bn: 'কৃষি', mr: 'कृषी' },
    'cat.legal': { en: 'Legal', hi: 'विधि', ta: 'சட்டம்', te: 'చట్టం', bn: 'আইনি', mr: 'कायदा' },
    'cat.science': { en: 'Science & Research', hi: 'विज्ञान और अनुसंधान', ta: 'அறிவியல் & ஆராய்ச்சி', te: 'సైన్స్ & రీసెర్చ్', bn: 'বিজ্ঞান ও গবেষণা', mr: 'विज्ञान आणि संशोधन' },
    'cat.sports': { en: 'Sports & Fitness', hi: 'खेल और फिटनेस', ta: 'விளையாட்டு & உடற்பயிற்சி', te: 'స్పోర్ట్స్ & ఫిట్‌నెస్', bn: 'খেলাধুলা ও ফিটনেস', mr: 'खेळ आणि फिटनेस' },

    'learn.title': { en: 'Learn & Upskill', hi: 'सीखें और विकसित हों', ta: 'கற்கவும் மேம்படவும்', te: 'నేర్చుకోండి & అప్‌స్కిల్', bn: 'শিখুন এবং দক্ষতা বাড়ান', mr: 'शिका आणि विकसित व्हा' },

    'about.title': { en: 'About Udyog Saarthi', hi: 'उद्योग सारथी के बारे में', ta: 'உத்யோக் சாரதி பற்றி', te: 'ఉద్యోగ్ సారథి గురించి', bn: 'উদ্যোগ সারথি সম্পর্কে', mr: 'उद्योग सारथी बद्दल' },
    'about.mission': { en: 'Our Mission', hi: 'हमारा मिशन', ta: 'எங்கள் பணி', te: 'మా లక్ష్యం', bn: 'আমাদের লক্ষ্য', mr: 'आमचे ध्येय' },
    'about.missiond': { en: 'Udyog Saarthi connects job seekers with employers through a simple, fast, and accessible employment platform.', hi: 'उद्योग सारथी नौकरी चाहने वालों को नियोक्ताओं से सरल, तेज़ और सुलभ रोजगार मंच के माध्यम से जोड़ता है।', ta: 'உத்யோக் சாரதி வேலை தேடுபவர்களை எளிய, வேகமான மற்றும் அணுகக்கூடிய வேலைவாய்ப்பு தளத்தின் மூலம் முதலாளிகளுடன் இணைக்கிறது.', te: 'ఉద్యోగ్ సారథి ఉద్యోగార్థులను సరళమైన, వేగవంతమైన మరియు అందుబాటులో ఉన్న ఉపాధి వేదిక ద్వారా యజమానులతో కలుపుతుంది.', bn: 'উদ্যোগ সারথি সহজ, দ্রুত এবং অ্যাক্সেসযোগ্য কর্মসংস্থান প্ল্যাটফর্মের মাধ্যমে চাকরিপ্রার্থীদের নিয়োগকর্তাদের সাথে সংযুক্ত করে।', mr: 'उद्योग सारथी साध्या, वेगवान आणि सुलभ रोजगार व्यासपीठाद्वारे नोकरी शोधकांना नियोक्त्यांशी जोडते.' },
    'about.vision': { en: 'Our Vision', hi: 'हमारा दृष्टिकोण', ta: 'எங்கள் பார்வை', te: 'మా దృష్టి', bn: 'আমাদের দৃষ্টিভঙ্গি', mr: 'आमचे दृष्टिकोण' },
    'about.visiond': { en: 'To make verified employment opportunities available to everyone across India.', hi: 'पूरे भारत में सभी के लिए सत्यापित रोजगार के अवसर उपलब्ध कराना।', ta: 'இந்தியா முழுவதும் உள்ள அனைவருக்கும் சரிபார்க்கப்பட்ட வேலைவாய்ப்புகளை கிடைக்கச் செய்வது.', te: 'భారతదేశం అంతటా అందరికీ ధృవీకరించబడిన ఉపాధి అవకాశాలను అందుబాటులోకి తీసుకురావడం.', bn: 'ভারত জুড়ে সবার জন্য যাচাইকৃত কর্মসংস্থানের সুযোগ উপলব্ধ করা।', mr: 'भारतभरातील प्रत्येकासाठी प्रमाणित रोजगार संधी उपलब्ध करून देणे.' },
    'about.features': { en: 'Features', hi: 'विशेषताएं', ta: 'அம்சங்கள்', te: 'ఫీచర్లు', bn: 'বৈশিষ্ট্যসমূহ', mr: 'वैशिष्ट्ये' },
    'about.f1': { en: 'Job Search & Save', hi: 'नौकरी खोज और सहेजें', ta: 'வேலை தேடல் & சேமிப்பு', te: 'ఉద్యోగ శోధన & సేవ్', bn: 'চাকরি খোঁজা ও সংরক্ষণ', mr: 'नोकरी शोधा आणि जतन करा' },
    'about.f2': { en: 'Employer Dashboard', hi: 'नियोक्ता डैशबोर्ड', ta: 'முதலாளி டாஷ்போர்டு', te: 'యజమాని డాష్బోర్డ్', bn: 'নিয়োগকর্তা ড্যাশবোর্ড', mr: 'नियोक्ता डॅशबोर्ड' },
    'about.f3': { en: 'Application Tracking', hi: 'आवेदन ट्रैकिंग', ta: 'விண்ணப்ப கண்காணிப்பு', te: 'దరఖాస్తు ట్రాకింగ్', bn: 'আবেদন ট্র্যাকিং', mr: 'अर्ज ट्रॅकिंग' },
    'about.f4': { en: 'Resume Upload', hi: 'रेज़्यूमे अपलोड', ta: 'ரெஸ்யூம் பதிவேற்றம்', te: 'రెజ్యూమ్ అప్‌లోడ్', bn: 'রিজিউম আপলোড', mr: 'रेझ्यूमे अपलोड' },
    'about.f5': { en: 'Dark Mode', hi: 'डार्क मोड', ta: 'டார்க் மோட்', te: 'డార్క్ మోడ్', bn: 'ডার্ক মোড', mr: 'डार्क मोड' },
    'about.f6': { en: 'PWA Support (installable & offline)', hi: 'PWA समर्थन (इंस्टॉल करने योग्य और ऑफलाइन)', ta: 'PWA ஆதரவு (நிறுவத்தக்க & ஆஃப்லைன்)', te: 'PWA మద్దతు (ఇన్‌స్టాల్ చేయదగిన & ఆఫ్‌లైన్)', bn: 'PWA সাপোর্ট (ইনস্টলযোগ্য ও অফলাইন)', mr: 'PWA समर्थन (स्थापित करण्यायोग्य आणि ऑफलाइन)' },

    'contact.title': { en: 'Contact Us', hi: 'संपर्क करें', ta: 'எங்களை தொடர்பு கொள்ளுங்கள்', te: 'మమ్మల్ని సంప్రదించండి', bn: 'যোগাযোগ করুন', mr: 'संपर्क साधा' },
    'contact.name': { en: 'Your Name', hi: 'आपका नाम', ta: 'உங்கள் பெயர்', te: 'మీ పేరు', bn: 'আপনার নাম', mr: 'तुमचे नाव' },
    'contact.subject': { en: 'Subject', hi: 'विषय', ta: 'பொருள்', te: 'సబ్జెక్ట్', bn: 'বিষয়', mr: 'विषय' },
    'contact.message': { en: 'Your Message', hi: 'आपका संदेश', ta: 'உங்கள் செய்தி', te: 'మీ సందేశం', bn: 'আপনার বার্তা', mr: 'तुमचा संदेश' },

    'auth.login': { en: 'Login', hi: 'लॉगिन', ta: 'உள்நுழைக', te: 'లాగిన్', bn: 'লগইন', mr: 'लॉगिन' },
    'auth.email': { en: 'Email', hi: 'ईमेल', ta: 'மின்னஞ்சல்', te: 'ఇమెయిల్', bn: 'ইমেইল', mr: 'ईमेल' },
    'auth.password': { en: 'Password', hi: 'पासवर्ड', ta: 'கடவுச்சொல்', te: 'పాస్‌వర్డ్', bn: 'পাসওয়ার্ড', mr: 'पासवर्ड' },
    'auth.register': { en: 'Create Account', hi: 'खाता बनाएं', ta: 'கணக்கை உருவாக்கவும்', te: 'ఖాతా సృష్టించండి', bn: 'অ্যাকাউন্ট তৈরি করুন', mr: 'खाते तयार करा' },
    'auth.fullname': { en: 'Full Name', hi: 'पूरा नाम', ta: 'முழு பெயர்', te: 'పూర్తి పేరు', bn: 'পুরো নাম', mr: 'पूर्ण नाव' },
    'auth.iama': { en: 'I am a', hi: 'मैं हूँ', ta: 'நான் ஒரு', te: 'నేను ఒక', bn: 'আমি একজন', mr: 'मी आहे' },

    'common.save': { en: 'Save', hi: 'सहेजें', ta: 'சேமி', te: 'సేవ్ చేయండి', bn: 'সংরক্ষণ করুন', mr: 'जतन करा' },
    'common.saved': { en: 'Saved', hi: 'सहेजा गया', ta: 'சேமிக்கப்பட்டது', te: 'సేవ్ చేయబడింది', bn: 'সংরক্ষিত', mr: 'जतन केले' },
    'common.remove': { en: 'Remove', hi: 'हटाएं', ta: 'அகற்று', te: 'తొలగించండి', bn: 'সরান', mr: 'काढा' },
    'common.delete': { en: 'Delete', hi: 'हटाएं', ta: 'நீக்கு', te: 'తొలగించు', bn: 'মুছুন', mr: 'हटवा' }
  };

  const CAT_KEY_MAP = {
    'IT & Engineering': 'cat.it',
    'Government Jobs': 'cat.govt',
    'Finance & Commerce': 'cat.finance',
    'Management': 'cat.management',
    'Media & Journalism': 'cat.media',
    'Event Management': 'cat.event',
    'Healthcare': 'cat.healthcare',
    'Education & Teaching': 'cat.education',
    'Retail & Sales': 'cat.retail',
    'Hospitality & Food': 'cat.hospitality',
    'Transport & Driving': 'cat.transport',
    'Skilled Workers': 'cat.skilled',
    'Security': 'cat.security',
    'Beauty & Wellness': 'cat.beauty',
    'Agriculture': 'cat.agriculture',
    'Legal': 'cat.legal',
    'Science & Research': 'cat.science',
    'Sports & Fitness': 'cat.sports'
  };

  function translateCategory(cat) {
    if (!cat) return cat;
    const key = CAT_KEY_MAP[cat];
    if (!key) return cat;
    const entry = DICT[key];
    if (!entry) return cat;
    return entry[getLang()] || entry.en;
  }

  function getLang() {
    return localStorage.getItem('lang') || 'en';
  }

  function setLang(lang) {
    if (!LANGS[lang]) lang = 'en';
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    applyTranslations();
    dispatchLangChanged();
  }

  function t(key) {
    const lang = getLang();
    const entry = DICT[key];
    if (!entry) return key;
    return entry[lang] || entry.en;
  }

  function applyTranslations() {
    const lang = getLang();
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const entry = DICT[key];
      if (!entry) return;
      const val = entry[lang] || entry.en;
      if (el.hasAttribute('placeholder')) {
        el.setAttribute('placeholder', val);
      } else {
        el.textContent = val;
      }
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-html');
      const entry = DICT[key];
      if (!entry) return;
      el.innerHTML = entry[lang] || entry.en;
    });
  }

  function dispatchLangChanged() {
    document.dispatchEvent(new CustomEvent('langChanged', { detail: { lang: getLang() } }));
  }

  function buildLanguageDropdown() {
    const wrap = document.createElement('div');
    wrap.className = 'lang-selector';
    const lang = getLang();
    const select = document.createElement('select');
    select.setAttribute('aria-label', 'Select language');
    select.id = 'langSelect';
    Object.keys(LANGS).forEach(function (code) {
      const opt = document.createElement('option');
      opt.value = code;
      opt.textContent = LANGS[code].flag + ' ' + LANGS[code].name + (code === 'en' ? ' (EN)' : '');
      if (code === lang) opt.selected = true;
      select.appendChild(opt);
    });
    select.addEventListener('change', function (e) {
      setLang(e.target.value);
    });
    wrap.appendChild(select);
    return wrap;
  }

  function detectLanguage() {
    if (localStorage.getItem('lang')) return;
    const navLang = (navigator.language || 'en').split('-')[0];
    if (LANGS[navLang]) setLang(navLang);
  }

  window.i18n = {
    t: t,
    getLang: getLang,
    setLang: setLang,
    applyTranslations: applyTranslations,
    buildLanguageDropdown: buildLanguageDropdown,
    translateCategory: translateCategory,
    LANGS: LANGS
  };

  detectLanguage();
  document.addEventListener('DOMContentLoaded', function () {
    applyTranslations();
  });
})();
