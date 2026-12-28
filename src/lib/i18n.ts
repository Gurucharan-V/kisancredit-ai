export type LocaleCode = "en" | "hi" | "ta" | "mr" | "te" | "pa";

export interface LanguageOption {
  code: LocaleCode;
  nativeLabel: string;
  englishLabel: string;
  speechLang: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", nativeLabel: "English", englishLabel: "English", speechLang: "en-IN" },
  { code: "hi", nativeLabel: "हिन्दी", englishLabel: "Hindi", speechLang: "hi-IN" },
  { code: "ta", nativeLabel: "தமிழ்", englishLabel: "Tamil", speechLang: "ta-IN" },
  { code: "mr", nativeLabel: "मराठी", englishLabel: "Marathi", speechLang: "mr-IN" },
  { code: "te", nativeLabel: "తెలుగు", englishLabel: "Telugu", speechLang: "te-IN" },
  { code: "pa", nativeLabel: "ਪੰਜਾਬੀ", englishLabel: "Punjabi", speechLang: "pa-IN" },
];

export interface Translations {
  lenderDesk: string;
  farmerCompanion: string;
  approveLoan: string;
  sanctionDoneBadge: string;
  approved: string;
  reviewRejected: string;
  alreadySanctionedTitle: string;
  alreadySanctionedDesc: string;
  sanctionBlockedTitle: string;
  confirmSanction: string;
  sanctionIssuedBtn: string;
  agriCreditScore: string;
  minLabel: string;
  maxLabel: string;
  trustMeterTitle: string;
  verifiedLabel: string;
  selfReportedLabel: string;
  dossierEyebrow: string;
  dossierTitle: string;
  personalHouseholdTitle: string;
  landSoilTitle: string;
  cropsOutputTitle: string;
  fullNameLabel: string;
  ageHouseholdLabel: string;
  mobileLabel: string;
  villageDistrictLabel: string;
  fpoLabel: string;
  totalLandLabel: string;
  landRecordLabel: string;
  ownershipLabel: string;
  soilLabel: string;
  irrigationLabel: string;
  primaryCropLabel: string;
  seasonLabel: string;
  annualIncomeLabel: string;
  allCropsLabel: string;
  acresUnit: string;
  haUnit: string;
  yearsUnit: string;
  membersUnit: string;
  pathToYesTitle: string;
  pathToYesSubtitle: string;
  uploadDocBtn: string;
  docVerifiedLabel: string;
  reuploadDocBtn: string;
  scanningDoc: string;
  requiredPrefix: string;
  ptsLabel: string;
  limitLabel: string;
  trustLabel: string;
  verifiedCountSuffix: string;
  voicePlay: string;
  voiceStop: string;
  eligibleLimit: string;
  approvalGap: string;
  cleared: string;
  reviewOfferBtn: string;
  greetingPrefix: string;
}

export const TRANSLATIONS: Record<LocaleCode, Translations> = {
  en: {
    lenderDesk: "Lender Command Desk",
    farmerCompanion: "Farmer Companion",
    approveLoan: "Approve Harvest-Linked Loan",
    sanctionDoneBadge: "Sanction Done",
    approved: "Approved",
    reviewRejected: "Review / Rejected",
    alreadySanctionedTitle: "Already Sanction Done",
    alreadySanctionedDesc: "This farmer's harvest-linked loan has already been sanctioned and recorded.",
    sanctionBlockedTitle: "Sanction Blocked — Score Below Threshold",
    confirmSanction: "Confirm & Issue Sanction Letter",
    sanctionIssuedBtn: "Already Sanction Done",
    agriCreditScore: "Agri-Credit Score",
    minLabel: "Min",
    maxLabel: "Max",
    trustMeterTitle: "Trust Meter · Data Provenance",
    verifiedLabel: "Verified",
    selfReportedLabel: "Self-Reported",
    dossierEyebrow: "Farmer Personal & Landholding Dossier",
    dossierTitle: "Identity, Total Land Area & Cultivated Crops",
    personalHouseholdTitle: "Personal & Household",
    landSoilTitle: "Total Land & Soil Record",
    cropsOutputTitle: "Crops Cultivated & Output",
    fullNameLabel: "Full Name",
    ageHouseholdLabel: "Age / Household",
    mobileLabel: "Registered Mobile",
    villageDistrictLabel: "Village / District",
    fpoLabel: "FPO / Co-op",
    totalLandLabel: "Total Land Area",
    landRecordLabel: "Land Record No.",
    ownershipLabel: "Ownership",
    soilLabel: "Soil Classification",
    irrigationLabel: "Irrigation",
    primaryCropLabel: "Primary Crop",
    seasonLabel: "Cropping Season",
    annualIncomeLabel: "Annual Farm Income",
    allCropsLabel: "All Cultivated Crops",
    acresUnit: "Acres",
    haUnit: "Ha",
    yearsUnit: "yrs",
    membersUnit: "members",
    pathToYesTitle: "Upload Required Document Photos to Unlock Credit",
    pathToYesSubtitle: "Submit a clear photo of each supporting document below. Verified uploads immediately raise your Agri-Credit Score and eligible loan limit.",
    uploadDocBtn: "Upload Document Photo",
    docVerifiedLabel: "Photo Submitted & Verified",
    reuploadDocBtn: "Replace",
    scanningDoc: "Scanning paper & details...",
    requiredPrefix: "Required:",
    ptsLabel: "pts",
    limitLabel: "limit",
    trustLabel: "trust",
    verifiedCountSuffix: "Verified",
    voicePlay: "Voice Explainer (Read Aloud)",
    voiceStop: "Stop Voice Explainer",
    eligibleLimit: "Eligible Loan Limit",
    approvalGap: "Approval Gap",
    cleared: "Cleared",
    reviewOfferBtn: "Review Harvest Loan Offer",
    greetingPrefix: "Namaste",
  },
  hi: {
    lenderDesk: "ऋणदाता डेस्क",
    farmerCompanion: "किसान साथी",
    approveLoan: "फसल-आधारित ऋण स्वीकृत करें",
    sanctionDoneBadge: "स्वीकृति पूर्ण",
    approved: "स्वीकृत",
    reviewRejected: "समीक्षा / अस्वीकृत",
    alreadySanctionedTitle: "ऋण स्वीकृति पहले ही हो चुकी है",
    alreadySanctionedDesc: "इस किसान का फसल-आधारित ऋण पहले ही स्वीकृत और दर्ज किया जा चुका है।",
    sanctionBlockedTitle: "स्वीकृति अवरुद्ध — स्कोर सीमा से कम",
    confirmSanction: "स्वीकृति पत्र जारी करें",
    sanctionIssuedBtn: "स्वीकृति पूर्ण हो चुकी है",
    agriCreditScore: "कृषि-क्रेडिट स्कोर",
    minLabel: "न्यूनतम",
    maxLabel: "अधिकतम",
    trustMeterTitle: "भरोसा मीटर · डेटा प्रमाण",
    verifiedLabel: "सत्यापित",
    selfReportedLabel: "स्व-घोषित",
    dossierEyebrow: "किसान व्यक्तिगत एवं भूमि विवरण",
    dossierTitle: "पहचान, कुल भूमि क्षेत्र और उगाई गई फसलें",
    personalHouseholdTitle: "व्यक्तिगत और परिवार विवरण",
    landSoilTitle: "कुल भूमि और मिट्टी रिकॉर्ड",
    cropsOutputTitle: "उगाई गई फसलें और आय",
    fullNameLabel: "पूरा नाम",
    ageHouseholdLabel: "आयु / परिवार",
    mobileLabel: "पंजीकृत मोबाइल",
    villageDistrictLabel: "गाँव / जिला",
    fpoLabel: "एफपीओ / समिति",
    totalLandLabel: "कुल भूमि क्षेत्र",
    landRecordLabel: "भूमि रिकॉर्ड संख्या",
    ownershipLabel: "स्वामित्व",
    soilLabel: "मिट्टी का प्रकार",
    irrigationLabel: "सिंचाई",
    primaryCropLabel: "मुख्य फसल",
    seasonLabel: "फसल मौसम",
    annualIncomeLabel: "वार्षिक कृषि आय",
    allCropsLabel: "उगाई गई सभी फसलें",
    acresUnit: "एकड़",
    haUnit: "हेक्टेयर",
    yearsUnit: "वर्ष",
    membersUnit: "सदस्य",
    pathToYesTitle: "क्रेडिट सीमा बढ़ाने के लिए दस्तावेज़ फ़ोटो अपलोड करें",
    pathToYesSubtitle: "नीचे प्रत्येक आवश्यक दस्तावेज़ की स्पष्ट फ़ोटो अपलोड करें। सत्यापन के तुरंत बाद आपका कृषि-क्रेडिट स्कोर और ऋण सीमा बढ़ जाएगी।",
    uploadDocBtn: "दस्तावेज़ फ़ोटो अपलोड करें",
    docVerifiedLabel: "फ़ोटो जमा और सत्यापित",
    reuploadDocBtn: "बदलें",
    scanningDoc: "कागज़ और विवरण की जांच जारी...",
    requiredPrefix: "आवश्यक:",
    ptsLabel: "अंक",
    limitLabel: "सीमा",
    trustLabel: "भरोसा",
    verifiedCountSuffix: "सत्यापित",
    voicePlay: "आवाज़ में सुनें",
    voiceStop: "आवाज़ बंद करें",
    eligibleLimit: "पात्र ऋण सीमा",
    approvalGap: "स्वीकृति अंतर",
    cleared: "पूर्ण",
    reviewOfferBtn: "फसल ऋण प्रस्ताव देखें",
    greetingPrefix: "नमस्ते",
  },
  ta: {
    lenderDesk: "வங்கி மேலாண்மை",
    farmerCompanion: "உழவர் துணை",
    approveLoan: "அறுவடைக் கடன் ஒப்புதல்",
    sanctionDoneBadge: "ஒப்புதல் முடிந்தது",
    approved: "ஒப்புதல்",
    reviewRejected: "ஆய்வு / நிராகரிப்பு",
    alreadySanctionedTitle: "கடன் ஒப்புதல் ஏற்கனவே வழங்கப்பட்டது",
    alreadySanctionedDesc: "இந்த விவசாயிக்கான அறுவடை சார்ந்த கடன் ஏற்கனவே அங்கீகரிக்கப்பட்டு பதிவு செய்யப்பட்டுள்ளது.",
    sanctionBlockedTitle: "ஒப்புதல் நிறுத்தப்பட்டது — மதிப்பெண் குறைவு",
    confirmSanction: "ஒப்புதல் கடிதம் வழங்கவும்",
    sanctionIssuedBtn: "ஏற்கனவே ஒப்புதல் வழங்கப்பட்டது",
    agriCreditScore: "வேளாண் கடன் மதிப்பெண்",
    minLabel: "குறைந்தபட்சம்",
    maxLabel: "அதிகபட்சம்",
    trustMeterTitle: "நம்பிக்கை அளவீடு · தரவு சான்று",
    verifiedLabel: "சரிபார்க்கப்பட்டது",
    selfReportedLabel: "சுய அறிவிப்பு",
    dossierEyebrow: "விவசாயி தனிப்பட்ட & நில விவரம்",
    dossierTitle: "அடையாளம், மொத்த நில அளவு & சாகுபடி பயிர்கள்",
    personalHouseholdTitle: "தனிப்பட்ட & குடும்ப விவரம்",
    landSoilTitle: "மொத்த நிலம் & மண் பதிவு",
    cropsOutputTitle: "சாகுபடி பயிர்கள் & வருமானம்",
    fullNameLabel: "முழு பெயர்",
    ageHouseholdLabel: "வயது / குடும்பம்",
    mobileLabel: "பதிவு மொபைல்",
    villageDistrictLabel: "கிராமம் / மாவட்டம்",
    fpoLabel: "உழவர் சங்கம் (FPO)",
    totalLandLabel: "மொத்த நில அளவு",
    landRecordLabel: "பட்டா / சர்வே எண்",
    ownershipLabel: "உரிமை வகை",
    soilLabel: "மண் வகை",
    irrigationLabel: "நீர்ப்பாசனம்",
    primaryCropLabel: "முதன்மை பயிர்",
    seasonLabel: "சாகுபடி பருவம்",
    annualIncomeLabel: "ஆண்டு வேளாண் வருமானம்",
    allCropsLabel: "சாகுபடி செய்த பயிர்கள்",
    acresUnit: "ஏக்கர்",
    haUnit: "ஹெக்டேர்",
    yearsUnit: "ஆண்டுகள்",
    membersUnit: "உறுப்பினர்கள்",
    pathToYesTitle: "கடன் தகுதியை உயர்த்த ஆவணப் புகைப்படம் பதிவேற்றவும்",
    pathToYesSubtitle: "கீழே உள்ள ஒவ்வொரு ஆவணத்தின் தெளிவான புகைப்படத்தை பதிவேற்றவும். சரிபார்த்தவுடன் உங்கள் மதிப்பெண்ணும் கடன் வரம்பும் உடனே உயரும்.",
    uploadDocBtn: "ஆவணப் படம் பதிவேற்றவும்",
    docVerifiedLabel: "படம் பதிவேற்றம் & சரிபார்ப்பு",
    reuploadDocBtn: "மாற்றுக",
    scanningDoc: "ஆவணம் & விவரங்கள் சரிபார்க்கப்படுகின்றன...",
    requiredPrefix: "தேவை:",
    ptsLabel: "புள்ளிகள்",
    limitLabel: "வரம்பு",
    trustLabel: "நம்பிக்கை",
    verifiedCountSuffix: "சரிபார்க்கப்பட்டது",
    voicePlay: "குரல் விளக்கம் கேட்க",
    voiceStop: "குரலை நிறுத்து",
    eligibleLimit: "தகுதியான கடன் வரம்பு",
    approvalGap: "தேவையான புள்ளிகள்",
    cleared: "தகுதி பெற்றது",
    reviewOfferBtn: "கடன் சலுகையைப் பார்க்கவும்",
    greetingPrefix: "வணக்கம்",
  },
  mr: {
    lenderDesk: "बँक अधिकारी कक्ष",
    farmerCompanion: "शेतकरी साथी",
    approveLoan: "पीक-आधारित कर्ज मंजूर करा",
    sanctionDoneBadge: "मंजुरी पूर्ण",
    approved: "मंजूर",
    reviewRejected: "तपासणी / नाकारलेले",
    alreadySanctionedTitle: "कर्ज मंजुरी आधीच पूर्ण झाली आहे",
    alreadySanctionedDesc: "या शेतकऱ्याचे पीक-आधारित कर्ज आधीच मंजूर आणि नोंदवले गेले आहे.",
    sanctionBlockedTitle: "मंजुरी थांबवली — गुण मर्यादेपेक्षा कमी",
    confirmSanction: "मंजुरी पत्र जारी करा",
    sanctionIssuedBtn: "मंजुरी आधीच पूर्ण झाली",
    agriCreditScore: "कृषी-क्रेडिट स्कोर",
    minLabel: "किमान",
    maxLabel: "कमाल",
    trustMeterTitle: "विश्वास मीटर · डेटा पुरावा",
    verifiedLabel: "पडताळलेले",
    selfReportedLabel: "स्वयं-घोषित",
    dossierEyebrow: "शेतकरी वैयक्तिक व जमीन तपशील",
    dossierTitle: "ओळख, एकूण जमीन क्षेत्र आणि घेतलेली पिके",
    personalHouseholdTitle: "वैयक्तिक व कुटुंब माहिती",
    landSoilTitle: "एकूण जमीन व माती नोंद",
    cropsOutputTitle: "घेतलेली पिके व उत्पन्न",
    fullNameLabel: "पूर्ण नाव",
    ageHouseholdLabel: "वय / कुटुंब",
    mobileLabel: "नोंदणीकृत मोबाईल",
    villageDistrictLabel: "गाव / जिल्हा",
    fpoLabel: "एफपीओ / संस्था",
    totalLandLabel: "एकूण जमीन क्षेत्र",
    landRecordLabel: "७/१२ व गट क्रमांक",
    ownershipLabel: "मालकी हक्क",
    soilLabel: "मातीचा प्रकार",
    irrigationLabel: "सिंचन स्रोत",
    primaryCropLabel: "मुख्य पीक",
    seasonLabel: "पीक हंगाम",
    annualIncomeLabel: "वार्षिक शेती उत्पन्न",
    allCropsLabel: "घेतलेली सर्व पिके",
    acresUnit: "एकर",
    haUnit: "हेक्टर",
    yearsUnit: "वर्षे",
    membersUnit: "सदस्य",
    pathToYesTitle: "कर्ज मर्यादा वाढवण्यासाठी कागदपत्रांचा फोटो अपलोड करा",
    pathToYesSubtitle: "खालील प्रत्येक आवश्यक कागदपत्राचा स्पष्ट फोटो अपलोड करा. पडताळणीनंतर तुमचा कृषी-क्रेडिट स्कोर आणि कर्ज मर्यादा लगेच वाढेल.",
    uploadDocBtn: "दस्तऐवज फोटो अपलोड करा",
    docVerifiedLabel: "फोटो सादर व पडताळलेला",
    reuploadDocBtn: "बदला",
    scanningDoc: "कागदपत्र व तपशील तपासत आहे...",
    requiredPrefix: "आवश्यक:",
    ptsLabel: "गुण",
    limitLabel: "मर्यादा",
    trustLabel: "विश्वास",
    verifiedCountSuffix: "पडताळलेले",
    voicePlay: "आवाजात ऐका",
    voiceStop: "आवाज थांबवा",
    eligibleLimit: "पात्र कर्ज मर्यादा",
    approvalGap: "मंजुरीसाठी अंतर",
    cleared: "पात्र",
    reviewOfferBtn: "कर्ज प्रस्ताव पहा",
    greetingPrefix: "नमस्कार",
  },
  te: {
    lenderDesk: "రుణదాత డెస్క్",
    farmerCompanion: "రైతు మిత్ర",
    approveLoan: "పంట ఆధారిత రుణం మంజూరు",
    sanctionDoneBadge: "మంజూరు పూర్తయింది",
    approved: "ఆమోదించబడింది",
    reviewRejected: "సమీక్ష / తిరస్కరణ",
    alreadySanctionedTitle: "రుణ మంజూరు ఇప్పటికే పూర్తయింది",
    alreadySanctionedDesc: "ఈ రైతు పంట ఆధారిత రుణం ఇప్పటికే మంజూరు చేయబడి నమోదు చేయబడింది.",
    sanctionBlockedTitle: "మంజూరు నిలిపివేయబడింది — స్కోర్ తక్కువగా ఉంది",
    confirmSanction: "మంజూరు పత్రం జారీ చేయండి",
    sanctionIssuedBtn: "మంజూరు పూర్తయింది",
    agriCreditScore: "అగ్రి-క్రెడిట్ స్కోర్",
    minLabel: "కనిష్ట",
    maxLabel: "గరిష్ట",
    trustMeterTitle: "నమ్మకం మీటర్ · డేటా ఆధారాలు",
    verifiedLabel: "ధృవీకరించబడింది",
    selfReportedLabel: "స్వీయ-నివేదిత",
    dossierEyebrow: "రైతు వ్యక్తిగత & భూమి వివరాలు",
    dossierTitle: "గుర్తింపు, మొత్తం భూమి విస్తీర్ణం & సాగు పంటలు",
    personalHouseholdTitle: "వ్యక్తిగత & కుటుంబ వివరాలు",
    landSoilTitle: "మొత్తం భూమి & నేల రికార్డు",
    cropsOutputTitle: "సాగు చేసిన పంటలు & ఆదాయం",
    fullNameLabel: "పూర్తి పేరు",
    ageHouseholdLabel: "వయస్సు / కుటుంబం",
    mobileLabel: "నమోదిత మొబైల్",
    villageDistrictLabel: "గ్రామం / జిల్లా",
    fpoLabel: "ఎఫ్‌పిఓ / సంఘం",
    totalLandLabel: "మొత్తం భూమి",
    landRecordLabel: "భూమి రికార్డు సంఖ్య",
    ownershipLabel: "యాజమాన్య హక్కు",
    soilLabel: "నేల రకం",
    irrigationLabel: "నీటిపారుదల",
    primaryCropLabel: "ప్రధాన పంట",
    seasonLabel: "పంట కాలం",
    annualIncomeLabel: "వార్షిక వ్యవసాయ ఆదాయం",
    allCropsLabel: "సాగు చేసిన అన్ని పంటలు",
    acresUnit: "ఎకరాలు",
    haUnit: "హెక్టార్లు",
    yearsUnit: "సం.",
    membersUnit: "సభ్యులు",
    pathToYesTitle: "రుణ అర్హత పెంచుకోవడానికి పత్రాల ఫోటోను అప్‌లోడ్ చేయండి",
    pathToYesSubtitle: "క్రింది అవసరమైన ప్రతి పత్రం యొక్క స్పష్టమైన ఫోటోను అప్‌లోడ్ చేయండి. ధృవీకరణ తర్వాత మీ స్కోర్ మరియు రుణ పరిమితి వెంటనే పెరుగుతాయి.",
    uploadDocBtn: "పత్రం ఫోటో అప్‌లోడ్",
    docVerifiedLabel: "ఫోటో సమర్పించబడింది",
    reuploadDocBtn: "మార్చండి",
    scanningDoc: "పత్రం & వివరాలను పరిశీలిస్తోంది...",
    requiredPrefix: "అవసరం:",
    ptsLabel: "పాయింట్లు",
    limitLabel: "పరిమితి",
    trustLabel: "నమ్మకం",
    verifiedCountSuffix: "ధృవీకరించబడింది",
    voicePlay: "వాయిస్ ద్వారా వినండి",
    voiceStop: "వాయిస్ ఆపండి",
    eligibleLimit: "అర్హత గల రుణ పరిమితి",
    approvalGap: "ఆమోద అంతరం",
    cleared: "పూర్తయింది",
    reviewOfferBtn: "రుణ ఆఫర్ చూడండి",
    greetingPrefix: "నమస్కారం",
  },
  pa: {
    lenderDesk: "ਕਰਜ਼ਾ ਅਧਿਕਾਰੀ ਡੈਸਕ",
    farmerCompanion: "ਕਿਸਾਨ ਸਾਥੀ",
    approveLoan: "ਫਸਲ-ਆਧਾਰਿਤ ਕਰਜ਼ਾ ਮਨਜ਼ੂਰ ਕਰੋ",
    sanctionDoneBadge: "ਮਨਜ਼ੂਰੀ ਮੁਕੰਮਲ",
    approved: "ਮਨਜ਼ੂਰ",
    reviewRejected: "ਸਮੀਖਿਆ / ਰੱਦ",
    alreadySanctionedTitle: "ਕਰਜ਼ਾ ਮਨਜ਼ੂਰੀ ਪਹਿਲਾਂ ਹੀ ਹੋ ਚੁੱਕੀ ਹੈ",
    alreadySanctionedDesc: "ਇਸ ਕਿਸਾਨ ਦਾ ਫਸਲ-ਆਧਾਰਿਤ ਕਰਜ਼ਾ ਪਹਿਲਾਂ ਹੀ ਮਨਜ਼ੂਰ ਅਤੇ ਦਰਜ ਕੀਤਾ ਜਾ ਚੁੱਕਾ ਹੈ।",
    sanctionBlockedTitle: "ਮਨਜ਼ੂਰੀ ਰੋਕੀ ਗਈ — ਸਕੋਰ ਘੱਟ ਹੈ",
    confirmSanction: "ਮਨਜ਼ੂਰੀ ਪੱਤਰ ਜਾਰੀ ਕਰੋ",
    sanctionIssuedBtn: "ਮਨਜ਼ੂਰੀ ਪਹਿਲਾਂ ਹੀ ਹੋ ਚੁੱਕੀ",
    agriCreditScore: "ਖੇਤੀਬਾੜੀ-ਕ੍ਰੈਡਿਟ ਸਕੋਰ",
    minLabel: "ਘੱਟੋ-ਘੱਟ",
    maxLabel: "ਵੱਧ ਤੋਂ ਵੱਧ",
    trustMeterTitle: "ਭਰੋਸਾ ਮੀਟਰ · ਡਾਟਾ ਸਬੂਤ",
    verifiedLabel: "ਤਸਦੀਕਸ਼ੁਦਾ",
    selfReportedLabel: "ਸਵੈ-ਘੋਸ਼ਿਤ",
    dossierEyebrow: "ਕਿਸਾਨ ਨਿੱਜੀ ਅਤੇ ਜ਼ਮੀਨ ਵੇਰਵਾ",
    dossierTitle: "ਪਛਾਣ, ਕੁੱਲ ਜ਼ਮੀਨ ਰਕਬਾ ਅਤੇ ਉਗਾਈਆਂ ਫਸਲਾਂ",
    personalHouseholdTitle: "ਨਿੱਜੀ ਅਤੇ ਪਰਿਵਾਰਕ ਵੇਰਵਾ",
    landSoilTitle: "ਕੁੱਲ ਜ਼ਮੀਨ ਅਤੇ ਮਿੱਟੀ ਰਿਕਾਰਡ",
    cropsOutputTitle: "ਉਗਾਈਆਂ ਫਸਲਾਂ ਅਤੇ ਆਮਦਨ",
    fullNameLabel: "ਪੂਰਾ ਨਾਮ",
    ageHouseholdLabel: "ਉਮਰ / ਪਰਿਵਾਰ",
    mobileLabel: "ਰਜਿਸਟਰਡ ਮੋਬਾਈਲ",
    villageDistrictLabel: "ਪਿੰਡ / ਜ਼ਿਲ੍ਹਾ",
    fpoLabel: "ਐਫਪੀਓ / ਸਹਿਕਾਰੀ",
    totalLandLabel: "ਕੁੱਲ ਜ਼ਮੀਨ ਰਕਬਾ",
    landRecordLabel: "ਜਮ੍ਹਾਂਬੰਦੀ / ਖਸਰਾ ਨੰ.",
    ownershipLabel: "ਮਾਲਕੀ ਹੱਕ",
    soilLabel: "ਮਿੱਟੀ ਦੀ ਕਿਸਮ",
    irrigationLabel: "ਸਿੰਚਾਈ ਸਰੋਤ",
    primaryCropLabel: "ਮੁੱਖ ਫਸਲ",
    seasonLabel: "ਫਸਲ ਸੀਜ਼ਨ",
    annualIncomeLabel: "ਸਾਲਾਨਾ ਖੇਤੀ ਆਮਦਨ",
    allCropsLabel: "ਉਗਾਈਆਂ ਗਈਆਂ ਸਾਰੀਆਂ ਫਸਲਾਂ",
    acresUnit: "ਏਕੜ",
    haUnit: "ਹੈਕਟੇਅਰ",
    yearsUnit: "ਸਾਲ",
    membersUnit: "ਮੈਂਬਰ",
    pathToYesTitle: "ਕਰਜ਼ਾ ਸੀਮਾ ਵਧਾਉਣ ਲਈ ਦਸਤਾਵੇਜ਼ ਦੀ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ",
    pathToYesSubtitle: "ਹੇਠਾਂ ਦਿੱਤੇ ਹਰੇਕ ਜ਼ਰੂਰੀ ਦਸਤਾਵੇਜ਼ ਦੀ ਸਾਫ਼ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ। ਤਸਦੀਕ ਤੋਂ ਬਾਅਦ ਤੁਹਾਡਾ ਸਕੋਰ ਅਤੇ ਕਰਜ਼ਾ ਸੀਮਾ ਤੁਰੰਤ ਵਧ ਜਾਵੇਗੀ।",
    uploadDocBtn: "ਦਸਤਾਵੇਜ਼ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ",
    docVerifiedLabel: "ਫੋਟੋ ਜਮ੍ਹਾਂ ਅਤੇ ਤਸਦੀਕ",
    reuploadDocBtn: "ਬਦਲੋ",
    scanningDoc: "ਕਾਗਜ਼ ਅਤੇ ਵੇਰਵਿਆਂ ਦੀ ਜਾਂਚ ਜਾਰੀ...",
    requiredPrefix: "ਜ਼ਰੂਰੀ:",
    ptsLabel: "ਅੰਕ",
    limitLabel: "ਸੀਮਾ",
    trustLabel: "ਭਰੋਸਾ",
    verifiedCountSuffix: "ਤਸਦੀਕਸ਼ੁਦਾ",
    voicePlay: "ਆਵਾਜ਼ ਵਿੱਚ ਸੁਣੋ",
    voiceStop: "ਆਵਾਜ਼ ਬੰਦ ਕਰੋ",
    eligibleLimit: "ਯੋਗ ਕਰਜ਼ਾ ਸੀਮਾ",
    approvalGap: "ਮਨਜ਼ੂਰੀ ਫਰਕ",
    cleared: "ਪੂਰਾ",
    reviewOfferBtn: "ਫਸਲ ਕਰਜ਼ਾ ਪੇਸ਼ਕਸ਼ ਵੇਖੋ",
    greetingPrefix: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ",
  },
};

const CATEGORY_LABELS: Record<LocaleCode, Record<string, string>> = {
  en: {
    Verification: "Verification",
    Agronomy: "Agronomy",
    "Soil Data": "Soil Data",
    Resilience: "Resilience",
    Institutional: "Institutional",
    Sustainability: "Sustainability",
  },
  hi: {
    Verification: "सत्यापन",
    Agronomy: "कृषि विज्ञान",
    "Soil Data": "मृदा डेटा",
    Resilience: "जलवायु सुरक्षा",
    Institutional: "संस्थागत",
    Sustainability: "स्थिरता",
  },
  ta: {
    Verification: "சரிபார்ப்பு",
    Agronomy: "வேளாண் முறை",
    "Soil Data": "மண் தரவு",
    Resilience: "வறட்சி தடுப்பு",
    Institutional: "நிறுவன இணைப்பு",
    Sustainability: "நிலைத்தன்மை",
  },
  mr: {
    Verification: "पडताळणी",
    Agronomy: "शेती तंत्र",
    "Soil Data": "माती माहिती",
    Resilience: "दुष्काळ संरक्षण",
    Institutional: "संस्थात्मक",
    Sustainability: "शाश्वतता",
  },
  te: {
    Verification: "ధృవీకరణ",
    Agronomy: "వ్యవసాయ పద్ధతి",
    "Soil Data": "నేల డేటా",
    Resilience: "కరువు రక్షణ",
    Institutional: "సంస్థాగత",
    Sustainability: "స్థిరత్వం",
  },
  pa: {
    Verification: "ਤਸਦੀਕ",
    Agronomy: "ਖੇਤੀਬਾੜੀ ਵਿਧੀ",
    "Soil Data": "ਮਿੱਟੀ ਡਾਟਾ",
    Resilience: "ਸੋਕਾ ਸੁਰੱਖਿਆ",
    Institutional: "ਸੰਸਥਾਗਤ",
    Sustainability: "ਟਿਕਾਊਪਣ",
  },
};

const REQUIRED_HINTS: Record<LocaleCode, Record<string, string>> = {
  en: {
    Verification: "Printed receipt/ledger with Member or Mandi ID, weight (qtl), and date",
    "Soil Data": "Soil Health Card with Card ID, pH, Organic Carbon, and NPK values",
    Resilience: "Printed micro-irrigation / DSR registration slip with plot survey no.",
    Institutional: "FPO membership certificate or passbook with registration number",
    Agronomy: "Printed agronomy / AWD field log with plot ID and seasonal dates",
    Sustainability: "Printed carbon / mulching enrollment slip with parcel ID",
  },
  hi: {
    Verification: "सदस्य या मंडी आईडी, वजन (क्विंटल) और तिथि वाली मुद्रित रसीद",
    "Soil Data": "कार्ड आईडी, पीएच, जैविक कार्बन और एनपीके मान वाला मृदा स्वास्थ्य कार्ड",
    Resilience: "प्लॉट सर्वे नंबर के साथ मुद्रित सूक्ष्म-सिंचाई / डीएसआर पंजीकरण पर्ची",
    Institutional: "पंजीकरण संख्या वाला एफपीओ सदस्यता प्रमाणपत्र या पासबुक",
    Agronomy: "प्लॉट आईडी और मौसमी तिथियों के साथ मुद्रित कृषि / एडब्ल्यूडी लॉग",
    Sustainability: "पार्सल आईडी के साथ मुद्रित मल्चिंग / कार्बन पंजीकरण पर्ची",
  },
  ta: {
    Verification: "உறுப்பினர் அல்லது மண்டி எண், எடை (குவிண்டால்) மற்றும் தேதி கொண்ட அச்சிடப்பட்ட ரசீது",
    "Soil Data": "அட்டை எண், pH, கரிம கார்பன் மற்றும் NPK மதிப்புகள் கொண்ட மண் வள அட்டை",
    Resilience: "நில சர்வே எண்ணுடன் கூடிய சொட்டுநீர் / நேரடி நெல் விதைப்பு பதிவுச் சீட்டு",
    Institutional: "பதிவு எண்ணுடன் கூடிய FPO உறுப்பினர் சான்றிதழ் அல்லது பாஸ்புக்",
    Agronomy: "நில எண் மற்றும் பருவ தேதிகளுடன் கூடிய அச்சிடப்பட்ட வேளாண் / AWD பதிவு",
    Sustainability: "நில எண்ணுடன் கூடிய கார்பன் / தழைக்கூளம் பதிவுச் சீட்டு",
  },
  mr: {
    Verification: "सदस्य किंवा मंडी आयडी, वजन (क्विंटल) आणि तारीख असलेली छापील पावती",
    "Soil Data": "कार्ड आयडी, pH, सेंद्रिय कार्बन आणि NPK मूल्यांसह मृदा आरोग्य पत्रिका",
    Resilience: "गट क्रमांकासह सूक्ष्म सिंचन / ठिबक नोंदणीची छापील पावती",
    Institutional: "नोंदणी क्रमांकासह एफपीओ सदस्यत्व प्रमाणपत्र किंवा पासबुक",
    Agronomy: "प्लॉट आयडी आणि हंगामी तारखांसह छापील शेती नोंदवही",
    Sustainability: "प्लॉट आयडीसह पाचट मल्चिंग / कार्बन नोंदणी पावती",
  },
  te: {
    Verification: "సభ్యుడు లేదా మండి ఐడి, బరువు (క్వింటాళ్లు) మరియు తేదీ ఉన్న ముద్రిత రసీదు",
    "Soil Data": "కార్డ్ ఐడి, pH, సేంద్రీయ కార్బన్ మరియు NPK విలువలతో మట్టి ఆరోగ్య కార్డు",
    Resilience: "సర్వే నంబర్‌తో కూడిన డ్రిప్ / మైక్రో-ఇరిగేషన్ రిజిస్ట్రేషన్ స్లిప్",
    Institutional: "రిజిస్ట్రేషన్ నంబర్ ఉన్న FPO సభ్యత్వ ధృవీకరణ పత్రం లేదా పాస్‌బుక్",
    Agronomy: "ప్లాట్ ఐడి మరియు సీజన్ తేదీలతో ముద్రిత వ్యవసాయ లాగ్",
    Sustainability: "పార్సెల్ ఐడితో కార్బన్ / మల్చింగ్ నమోదు పత్రం",
  },
  pa: {
    Verification: "ਮੈਂਬਰ ਜਾਂ ਮੰਡੀ ਆਈਡੀ, ਵਜ਼ਨ (ਕੁਇੰਟਲ) ਅਤੇ ਮਿਤੀ ਵਾਲੀ ਛਪੀ ਰਸੀਦ",
    "Soil Data": "ਕਾਰਡ ਆਈਡੀ, pH, ਜੈਵਿਕ ਕਾਰਬਨ ਅਤੇ NPK ਮੁੱਲਾਂ ਵਾਲਾ ਮਿੱਟੀ ਸਿਹਤ ਕਾਰਡ",
    Resilience: "ਪਲਾਟ ਸਰਵੇ ਨੰਬਰ ਸਮੇਤ ਛਪੀ ਮਾਈਕ੍ਰੋ-ਸਿੰਚਾਈ / DSR ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਪਰਚੀ",
    Institutional: "ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਨੰਬਰ ਵਾਲਾ FPO ਮੈਂਬਰਸ਼ਿਪ ਸਰਟੀਫਿਕੇਟ ਜਾਂ ਪਾਸਬੁੱਕ",
    Agronomy: "ਪਲਾਟ ਆਈਡੀ ਅਤੇ ਮੌਸਮੀ ਮਿਤੀਆਂ ਸਮੇਤ ਛਪਿਆ ਖੇਤੀਬਾੜੀ ਲੌਗ",
    Sustainability: "ਪਾਰਸਲ ਆਈਡੀ ਸਮੇਤ ਛਪੀ ਮਲਚਿੰਗ / ਕਾਰਬਨ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਪਰਚੀ",
  },
};

const ACTION_COPY: Record<
  LocaleCode,
  Record<string, { title: string; description: string }>
> = {
  en: {},
  hi: {
    "thanjavur-paddy:a1": {
      title: "तंजावुर डेल्टा एफपीओ खाता जोड़ें",
      description: "सामूहिक उर्वरक खरीद और थोक धान बिक्री का विवरण सिंक करें।",
    },
    "thanjavur-paddy:a2": {
      title: "वैकल्पिक गीला-सूखा सिंचाई (AWD) अपनाएं",
      description: "नहर की कमी के दौरान बोरवेल पंपिंग लागत 22% तक कम करता है।",
    },
    "thanjavur-paddy:a3": {
      title: "मृदा स्वास्थ्य कार्ड (2026) अपलोड करें",
      description: "रबी फसल चक्र के लिए जैविक कार्बन और नाइट्रोजन संतुलन की पुष्टि करता है।",
    },
    "vidarbha-cotton:a1": {
      title: "सत्यापित सीसीआई जिनिंग रसीद अपलोड करें",
      description: "स्व-घोषित कपास ग्रेड को मिल-सत्यापित वजन से बदलता है।",
    },
    "vidarbha-cotton:a2": {
      title: "मल्चिंग और ब्रॉड-बेड फरो अपनाएं",
      description: "विदर्भ के सूखे दौर में मिट्टी की नमी में +18% सुधार करता है।",
    },
    "vidarbha-cotton:a3": {
      title: "यवतमाल महिला एफपीओ से जुड़ें",
      description: "सामूहिक मूल्य सुरक्षा और इनपुट छूट प्रदान करता है।",
    },
    "anantapur-groundnut:a1": {
      title: "पिछले सीज़न की सत्यापित मंडी रसीद अपलोड करें",
      description: "स्व-घोषित मूंगफली आय को बैंक-मान्य प्रमाण में बदलता है।",
    },
    "anantapur-groundnut:a2": {
      title: "पोर्टेबल स्प्रिंकलर / ड्रिप योजना अपनाएं",
      description: "सूक्ष्म-सिंचाई सब्सिडी के लिए पात्र बनाता है और सूखे का जोखिम घटाता है।",
    },
    "anantapur-groundnut:a3": {
      title: "अनंतपुर तिलहन एफपीओ सदस्यता जोड़ें",
      description: "एमएसपी न्यूनतम समर्थन मूल्य खरीद और इनपुट क्रेडिट सुनिश्चित करता है।",
    },
    "kolhapur-sugarcane:a1": {
      title: "पाचट मल्चिंग कार्बन क्रेडिट में पंजीकरण करें",
      description: "फसल अवशेष जलाने से रोकता है और सत्यापित मिट्टी बोनस जोड़ता है।",
    },
    "kolhapur-sugarcane:a2": {
      title: "चीनी मिल एस्क्रो कटौती स्वचालित करें",
      description: "ऋणदाता की सर्विसिंग जोखिम लागत को 40 बीपीएस कम करता है।",
    },
    "ludhiana-wheat:a1": {
      title: "सीधी बुवाई धान (DSR) प्लॉट पंजीकृत करें",
      description: "30% कम पानी के उपयोग से भूजल जोखिम जुर्माने को कम करता है।",
    },
    "ludhiana-wheat:a2": {
      title: "ग्रीष्मकालीन मूंग ई-रसीद अपलोड करें",
      description: "ज़ायद मौसम की अतिरिक्त नकदी प्रवाह को सत्यापित करता है।",
    },
  },
  ta: {
    "thanjavur-paddy:a1": {
      title: "தஞ்சாவூர் டெல்டா FPO பதிவேட்டை இணைக்கவும்",
      description: "கூட்டு உரக் கொள்முதல் மற்றும் மொத்த நெல் விற்பனையை இணைக்கவும்.",
    },
    "thanjavur-paddy:a2": {
      title: "மாற்று ஈர மற்றும் உலர் பாசனம் (AWD) செயல்படுத்தவும்",
      description: "கால்வாய் பற்றாக்குறை காலத்தில் ஆழ்துளை பம்ப் செலவை 22% குறைக்கும்.",
    },
    "thanjavur-paddy:a3": {
      title: "மண் வள அட்டை (2026) பதிவேற்றவும்",
      description: "ரபி பருவத்திற்கு கரிம கார்பன் மற்றும் நைட்ரஜன் சமநிலையை உறுதிப்படுத்துகிறது.",
    },
    "vidarbha-cotton:a1": {
      title: "சரிபார்க்கப்பட்ட CCI பருத்தி ரசீதை பதிவேற்றவும்",
      description: "சுய அறிவிப்பு எடையை ஆலை சரிபார்த்த எடையுடன் மாற்றுகிறது.",
    },
    "vidarbha-cotton:a2": {
      title: "மல்ச்சிங் மற்றும் அகலப் பாத்தி முறையைப் பின்பற்றவும்",
      description: "வறட்சி காலத்தில் மண்ணில் +18% ஈரப்பதத்தைத் தக்கவைக்கிறது.",
    },
    "vidarbha-cotton:a3": {
      title: "யவத்மால் மகளிர் FPO-வில் இணையவும்",
      description: "கூட்டு விலை பாதுகாப்பு மற்றும் இடுபொருள் தள்ளுபடி வழங்குகிறது.",
    },
    "anantapur-groundnut:a1": {
      title: "கடந்த பருவ மண்டி ரசீதை பதிவேற்றவும்",
      description: "சுய அறிவிப்பு நிலக்கடலை வருமானத்தை வங்கிச் சான்றாக மாற்றுகிறது.",
    },
    "anantapur-groundnut:a2": {
      title: "தெளிப்பு / சொட்டுநீர் பாசனத் திட்டத்தைத் தேர்வு செய்க",
      description: "நுண்ணீர் பாசன மானியத்திற்குத் தகுதி பெற்று வறட்சி அபாயத்தைக் குறைக்கிறது.",
    },
    "anantapur-groundnut:a3": {
      title: "அனந்தபூர் எண்ணெய் வித்து FPO உறுப்பினரை இணைக்கவும்",
      description: "குறைந்தபட்ச ஆதார விலை கொள்முதல் மற்றும் கடன் வசதியை உறுதி செய்கிறது.",
    },
    "kolhapur-sugarcane:a1": {
      title: "கரும்பு தோகை மல்ச்சிங் கார்பன் திட்டத்தில் சேரவும்",
      description: "அறுவடைக்குப் பின் எரிப்பதைத் தவிர்த்து மண் வள போனஸ் தருகிறது.",
    },
    "kolhapur-sugarcane:a2": {
      title: "சர்க்கரை ஆலை எஸ்க்ரோ பிடித்தத்தை தானியங்குபடுத்தவும்",
      description: "கடன் சேவை அபாயத்தை 40 அடிப்படைப் புள்ளிகள் குறைக்கிறது.",
    },
    "ludhiana-wheat:a1": {
      title: "நேரடி நெல் விதைப்பு (DSR) நிலத்தைப் பதிவு செய்யவும்",
      description: "30% குறைந்த நீர்ப் பயன்பாட்டால் நிலத்தடி நீர் அபாயத்தைக் குறைக்கிறது.",
    },
    "ludhiana-wheat:a2": {
      title: "கோடை பாசிப்பயறு மின்-ரசீதை பதிவேற்றவும்",
      description: "சைத் பருவ கூடுதல் பணப்புழக்கத்தைச் சரிபார்க்கிறது.",
    },
  },
  mr: {
    "thanjavur-paddy:a1": {
      title: "तंजावर डेल्टा एफपीओ खाते जोडा",
      description: "सामूहिक खत खरेदी आणि भात विक्रीची नोंद सिंक करा.",
    },
    "thanjavur-paddy:a2": {
      title: "पर्यायी ओले व कोरडे सिंचन (AWD) वापरा",
      description: "पाणी टंचाईत बोअरवेल पंप खर्च २२% ने कमी होतो.",
    },
    "thanjavur-paddy:a3": {
      title: "मृदा आरोग्य पत्रिका (२०२६) अपलोड करा",
      description: "रब्बी हंगामासाठी सेंद्रिय कार्बन व नायट्रोजन संतुलन सिद्ध करते.",
    },
    "vidarbha-cotton:a1": {
      title: "पडताळलेली CCI जिनिंग पावती अपलोड करा",
      description: "स्वयं-घोषित कापूस दर्जा मिल-पडताळलेल्या वजनाने बदलतो.",
    },
    "vidarbha-cotton:a2": {
      title: "मल्चिंग आणि रुंद सरी वरंबा पद्धत वापरा",
      description: "विदर्भातील कोरड्या काळात मातीत +१८% ओलावा टिकवून ठेवते.",
    },
    "vidarbha-cotton:a3": {
      title: "यवतमाळ महिला एफपीओमध्ये सहभागी व्हा",
      description: "सामूहिक भाव संरक्षण आणि निविष्ठा सवलत मिळते.",
    },
    "anantapur-groundnut:a1": {
      title: "मागील हंगामाची पडताळलेली मंडी पावती अपलोड करा",
      description: "स्वयं-घोषित भुईमूग उत्पन्न बँक-मान्य पुराव्यात रूपांतरित होते.",
    },
    "anantapur-groundnut:a2": {
      title: "तुषार / ठिबक सिंचन योजना स्वीकारा",
      description: "सूक्ष्म सिंचन अनुदानास पात्र ठरते व दुष्काळाचा धोका कमी होतो.",
    },
    "anantapur-groundnut:a3": {
      title: "अनंतपूर तेलबिया एफपीओ सदस्यत्व जोडा",
      description: "हमीभाव खरेदी आणि निविष्ठा पतपुरवठा सुनिश्चित करते.",
    },
    "kolhapur-sugarcane:a1": {
      title: "पाचट मल्चिंग कार्बन क्रेडिटमध्ये नोंदणी करा",
      description: "पाचट जाळणे टाळून मातीसाठी पडताळलेला बोनस मिळतो.",
    },
    "kolhapur-sugarcane:a2": {
      title: "साखर कारखाना एस्क्रो कपात स्वयंचलित करा",
      description: "कर्ज परतफेडीची जोखीम ४० बीपीएसने कमी होते.",
    },
    "ludhiana-wheat:a1": {
      title: "थेट भात पेरणी (DSR) क्षेत्र नोंदवा",
      description: "३०% कमी पाण्याच्या वापरामुळे भूजल जोखीम कमी होते.",
    },
    "ludhiana-wheat:a2": {
      title: "उन्हाळी मूग ई-पावती अपलोड करा",
      description: "उन्हाळी हंगामातील अतिरिक्त रोख प्रवाह प्रमाणित करते.",
    },
  },
  te: {
    "thanjavur-paddy:a1": {
      title: "తంజావూరు డెల్టా FPO లెడ్జర్‌ను లింక్ చేయండి",
      description: "సమిష్టి ఎరువుల కొనుగోలు మరియు ధాన్యం అమ్మకాలను సింక్ చేయండి.",
    },
    "thanjavur-paddy:a2": {
      title: "ప్రత్యామ్నాయ తడి-పొడి నీటిపారుదల (AWD) అమలు చేయండి",
      description: "కాలువ నీటి కొరత సమయంలో బోర్‌వెల్ ఖర్చును 22% తగ్గిస్తుంది.",
    },
    "thanjavur-paddy:a3": {
      title: "నేల ఆరోగ్య కార్డు (2026) అప్‌లోడ్ చేయండి",
      description: "రబీ సీజన్ కోసం సేంద్రీయ కార్బన్ మరియు నత్రజని సమతుల్యతను నిర్ధారిస్తుంది.",
    },
    "vidarbha-cotton:a1": {
      title: "ధృవీకరించిన CCI జిన్నింగ్ రసీదు అప్‌లోడ్ చేయండి",
      description: "స్వీయ-నివేదిత పత్తి గ్రేడ్‌ను మిల్లు ధృవీకరించిన బరువుతో మారుస్తుంది.",
    },
    "vidarbha-cotton:a2": {
      title: "మల్చింగ్ & బ్రాడ్-బెడ్ ఫర్రో పద్ధతి పాటించండి",
      description: "పొడి కాలంలో నేలలో +18% తేమను నిలుపుతుంది.",
    },
    "vidarbha-cotton:a3": {
      title: "యవత్మాల్ మహిళా FPOలో చేరండి",
      description: "సమిష్టి ధర రక్షణ మరియు ఇన్‌పుట్ రాయితీలను అందిస్తుంది.",
    },
    "anantapur-groundnut:a1": {
      title: "గత సీజన్ ధృవీకరించిన మండి రసీదు అప్‌లోడ్ చేయండి",
      description: "స్వీయ-నివేదిత వేరుశనగ ఆదాయాన్ని బ్యాంక్ ఆధారంగా మారుస్తుంది.",
    },
    "anantapur-groundnut:a2": {
      title: "పోర్టబుల్ స్ప్రింక్లర్ / డ్రిప్ ప్లాన్ స్వీకరించండి",
      description: "మైక్రో-ఇరిగేషన్ సబ్సిడీకి అర్హత కల్పించి కరువు ప్రమాదాన్ని తగ్గిస్తుంది.",
    },
    "anantapur-groundnut:a3": {
      title: "అనంతపురం నూనెగింజల FPO సభ్యత్వాన్ని లింక్ చేయండి",
      description: "MSP కనీస మద్దతు ధర కొనుగోలు మరియు ఇన్‌పుట్ క్రెడిట్ హామీ ఇస్తుంది.",
    },
    "kolhapur-sugarcane:a1": {
      title: "ట్రాష్-మల్చింగ్ కార్బన్ క్రెడిట్‌లో నమోదు చేయండి",
      description: "పంట వ్యర్థాల దహనాన్ని నివారించి నేల బోనస్‌ను జోడిస్తుంది.",
    },
    "kolhapur-sugarcane:a2": {
      title: "చక్కెర మిల్లు ఎస్క్రో తగ్గింపును ఆటోమేట్ చేయండి",
      description: "రుణ సర్వీసింగ్ ప్రమాదాన్ని 40 bps తగ్గిస్తుంది.",
    },
    "ludhiana-wheat:a1": {
      title: "డైరెక్ట్-సీడెడ్ రైస్ (DSR) ప్లాట్ నమోదు చేయండి",
      description: "30% తక్కువ నీటి వినియోగంతో భూగర్భ జల ప్రమాదాన్ని తగ్గిస్తుంది.",
    },
    "ludhiana-wheat:a2": {
      title: "వేసవి పెసర ఈ-రసీదు అప్‌లోడ్ చేయండి",
      description: "జైద్ సీజన్ అదనపు నగదు ప్రవాహాన్ని ధృవీకరిస్తుంది.",
    },
  },
  pa: {
    "thanjavur-paddy:a1": {
      title: "ਤੰਜਾਵੁਰ ਡੈਲਟਾ FPO ਖਾਤਾ ਜੋੜੋ",
      description: "ਸਮੂਹਿਕ ਖਾਦ ਖਰੀਦ ਅਤੇ ਝੋਨੇ ਦੀ ਵਿਕਰੀ ਦਾ ਰਿਕਾਰਡ ਸਿੰਕ ਕਰੋ।",
    },
    "thanjavur-paddy:a2": {
      title: "ਵਿਕਲਪਿਕ ਗਿੱਲੀ-ਸੁੱਕੀ ਸਿੰਚਾਈ (AWD) ਅਪਣਾਓ",
      description: "ਨਹਿਰੀ ਕਮੀ ਦੌਰਾਨ ਬੋਰਵੈੱਲ ਪੰਪ ਦਾ ਖਰਚ 22% ਘਟਾਉਂਦੀ ਹੈ।",
    },
    "thanjavur-paddy:a3": {
      title: "ਮਿੱਟੀ ਸਿਹਤ ਕਾਰਡ (2026) ਅੱਪਲੋਡ ਕਰੋ",
      description: "ਹਾੜ੍ਹੀ ਦੇ ਸੀਜ਼ਨ ਲਈ ਜੈਵਿਕ ਕਾਰਬਨ ਅਤੇ ਨਾਈਟ੍ਰੋਜਨ ਸੰਤੁਲਨ ਦੀ ਪੁਸ਼ਟੀ ਕਰਦਾ ਹੈ।",
    },
    "vidarbha-cotton:a1": {
      title: "ਤਸਦੀਕਸ਼ੁਦਾ CCI ਜਿਨਿੰਗ ਰਸੀਦ ਅੱਪਲੋਡ ਕਰੋ",
      description: "ਸਵੈ-ਘੋਸ਼ਿਤ ਨਰਮੇ ਦੇ ਗ੍ਰੇਡ ਨੂੰ ਮਿੱਲ-ਤਸਦੀਕਸ਼ੁਦਾ ਵਜ਼ਨ ਨਾਲ ਬਦਲਦਾ ਹੈ।",
    },
    "vidarbha-cotton:a2": {
      title: "ਮਲਚਿੰਗ ਅਤੇ ਬ੍ਰਾਡ-ਬੈੱਡ ਫਰੋ ਤਰੀਕਾ ਅਪਣਾਓ",
      description: "ਸੋਕੇ ਦੌਰਾਨ ਮਿੱਟੀ ਵਿੱਚ +18% ਨਮੀ ਬਰਕਰਾਰ ਰੱਖਦਾ ਹੈ।",
    },
    "vidarbha-cotton:a3": {
      title: "ਯਵਤਮਾਲ ਮਹਿਲਾ FPO ਨਾਲ ਜੁੜੋ",
      description: "ਸਮੂਹਿਕ ਕੀਮਤ ਸੁਰੱਖਿਆ ਅਤੇ ਇਨਪੁਟ ਛੋਟ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।",
    },
    "anantapur-groundnut:a1": {
      title: "ਪਿਛਲੇ ਸੀਜ਼ਨ ਦੀ ਤਸਦੀਕਸ਼ੁਦਾ ਮੰਡੀ ਰਸੀਦ ਅੱਪਲੋਡ ਕਰੋ",
      description: "ਸਵੈ-ਘੋਸ਼ਿਤ ਮੂੰਗਫਲੀ ਆਮਦਨ ਨੂੰ ਬੈਂਕ-ਪ੍ਰਮਾਣਿਤ ਸਬੂਤ ਵਿੱਚ ਬਦਲਦਾ ਹੈ।",
    },
    "anantapur-groundnut:a2": {
      title: "ਪੋਰਟੇਬਲ ਸਪ੍ਰਿੰਕਲਰ / ਡ੍ਰਿੱਪ ਯੋਜਨਾ ਅਪਣਾਓ",
      description: "ਮਾਈਕ੍ਰੋ-ਸਿੰਚਾਈ ਸਬਸਿਡੀ ਲਈ ਯੋਗ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਸੋਕੇ ਦਾ ਜੋਖਮ ਘਟਾਉਂਦਾ ਹੈ।",
    },
    "anantapur-groundnut:a3": {
      title: "ਅਨੰਤਪੁਰ ਤੇਲਬੀਜ FPO ਮੈਂਬਰਸ਼ਿਪ ਜੋੜੋ",
      description: "MSP ਘੱਟੋ-ਘੱਟ ਸਮਰਥਨ ਮੁੱਲ ਖਰੀਦ ਅਤੇ ਇਨਪੁਟ ਕ੍ਰੈਡਿਟ ਦੀ ਗਾਰੰਟੀ ਦਿੰਦਾ ਹੈ।",
    },
    "kolhapur-sugarcane:a1": {
      title: "ਟਰੈਸ਼-ਮਲਚਿੰਗ ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ ਵਿੱਚ ਰਜਿਸਟਰ ਕਰੋ",
      description: "ਪਰਾਲੀ ਸਾੜਨ ਤੋਂ ਬਚਾਅ ਕਰਕੇ ਤਸਦੀਕਸ਼ੁਦਾ ਮਿੱਟੀ ਬੋਨਸ ਜੋੜਦਾ ਹੈ।",
    },
    "kolhapur-sugarcane:a2": {
      title: "ਖੰਡ ਮਿੱਲ ਐਸਕ੍ਰੋ ਕਟੌਤੀ ਸਵੈਚਾਲਿਤ ਕਰੋ",
      description: "ਕਰਜ਼ਾ ਸੇਵਾ ਜੋਖਮ ਨੂੰ 40 ਬੀਪੀਐਸ ਘਟਾਉਂਦਾ ਹੈ।",
    },
    "ludhiana-wheat:a1": {
      title: "ਝੋਨੇ ਦੀ ਸਿੱਧੀ ਬਿਜਾਈ (DSR) ਪਲਾਟ ਰਜਿਸਟਰ ਕਰੋ",
      description: "30% ਘੱਟ ਪਾਣੀ ਦੀ ਵਰਤੋਂ ਨਾਲ ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਦਾ ਜੋਖਮ ਘਟਾਉਂਦਾ ਹੈ।",
    },
    "ludhiana-wheat:a2": {
      title: "ਗਰਮੀਆਂ ਦੀ ਮੂੰਗੀ ਈ-ਰਸੀਦ ਅੱਪਲੋਡ ਕਰੋ",
      description: "ਜ਼ਾਇਦ ਸੀਜ਼ਨ ਦੀ ਵਾਧੂ ਨਕਦੀ ਆਮਦਨ ਦੀ ਪੁਸ਼ਟੀ ਕਰਦਾ ਹੈ।",
    },
  },
};

export function getTranslatedCategory(locale: LocaleCode, category: string): string {
  return CATEGORY_LABELS[locale]?.[category] ?? category;
}

export function getTranslatedRequiredHint(locale: LocaleCode, category: string): string {
  return (
    REQUIRED_HINTS[locale]?.[category] ??
    REQUIRED_HINTS.en[category] ??
    "Printed paper document with visible ID number, date, and stamp"
  );
}

export function getTranslatedAction(
  locale: LocaleCode,
  farmerId: string,
  actionId: string,
  fallbackTitle: string,
  fallbackDescription: string
): { title: string; description: string } {
  const key = `${farmerId}:${actionId}`;
  const found = ACTION_COPY[locale]?.[key];
  if (found) return found;
  return { title: fallbackTitle, description: fallbackDescription };
}

export function buildVoiceSummary(
  locale: LocaleCode,
  farmerName: string,
  liveScore: number,
  isApproved: boolean,
  maxEligibleLoanInr: number,
  pointsNeeded: number,
  remainingTitles: string[]
): string {
  const formattedLoan = "₹" + Math.round(maxEligibleLoanInr).toLocaleString("en-IN");
  switch (locale) {
    case "hi":
      return `नमस्ते ${farmerName}। आपका लाइव किसानक्रेडिट स्कोर ${liveScore} है। ${
        isApproved
          ? `आपका ऋण ${formattedLoan} तक स्वीकृत है।`
          : `स्वीकृति के लिए आपको ${pointsNeeded} और अंक चाहिए।`
      } ${
        remainingTitles.length > 0
          ? `स्कोर बढ़ाने के लिए इन दस्तावेज़ों की फ़ोटो अपलोड करें: ${remainingTitles.join(", ")}।`
          : "सभी आवश्यक दस्तावेज़ सत्यापित हो चुके हैं।"
      }`;
    case "ta":
      return `வணக்கம் ${farmerName}. உங்கள் கிசான் கிரெடிட் மதிப்பெண் ${liveScore}. ${
        isApproved
          ? `உங்கள் கடன் ${formattedLoan} வரை ஒப்புதல் பெற்றுள்ளது.`
          : `ஒப்புதலுக்கு இன்னும் ${pointsNeeded} புள்ளிகள் தேவை.`
      } ${
        remainingTitles.length > 0
          ? `மதிப்பெண்ணை உயர்த்த ஆவணப் படங்களை பதிவேற்றவும்: ${remainingTitles.join(", ")}.`
          : "அனைத்து ஆவணங்களும் சரிபார்க்கப்பட்டன."
      }`;
    case "mr":
      return `नमस्कार ${farmerName}. तुमचा किसानक्रेडिट स्कोर ${liveScore} आहे. ${
        isApproved
          ? `तुमचे कर्ज ${formattedLoan} पर्यंत मंजूर झाले आहे.`
          : `मंजुरीसाठी तुम्हाला आणखी ${pointsNeeded} गुण हवे आहेत.`
      } ${
        remainingTitles.length > 0
          ? `स्कोर वाढवण्यासाठी कागदपत्रांचे फोटो अपलोड करा: ${remainingTitles.join(", ")}.`
          : "सर्व कागदपत्रे पडताळली गेली आहेत."
      }`;
    case "te":
      return `నమస్కారం ${farmerName}. మీ కిసాన్‌క్రెడిట్ స్కోర్ ${liveScore}. ${
        isApproved
          ? `మీ రుణం ${formattedLoan} వరకు ఆమోదించబడింది.`
          : `ఆమోదం కోసం మీకు మరో ${pointsNeeded} పాయింట్లు అవసరం.`
      } ${
        remainingTitles.length > 0
          ? `స్కోర్ పెంచడానికి పత్రాల ఫోటోలను అప్‌లోడ్ చేయండి: ${remainingTitles.join(", ")}.`
          : "అన్ని పత్రాలు ధృవీకరించబడ్డాయి."
      }`;
    case "pa":
      return `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ${farmerName}। ਤੁਹਾਡਾ ਕਿਸਾਨਕ੍ਰੈਡਿਟ ਸਕੋਰ ${liveScore} ਹੈ। ${
        isApproved
          ? `ਤੁਹਾਡਾ ਕਰਜ਼ਾ ${formattedLoan} ਤੱਕ ਮਨਜ਼ੂਰ ਹੈ।`
          : `ਮਨਜ਼ੂਰੀ ਲਈ ਤੁਹਾਨੂੰ ${pointsNeeded} ਹੋਰ ਅੰਕ ਚਾਹੀਦੇ ਹਨ।`
      } ${
        remainingTitles.length > 0
          ? `ਸਕੋਰ ਵਧਾਉਣ ਲਈ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀਆਂ ਫੋਟੋਆਂ ਅੱਪਲੋਡ ਕਰੋ: ${remainingTitles.join(", ")}।`
          : "ਸਾਰੇ ਦਸਤਾਵੇਜ਼ ਤਸਦੀਕ ਹੋ ਚੁੱਕੇ ਹਨ।"
      }`;
    default:
      return `Namaste ${farmerName}. Your live KisanCredit Agri-Score is ${liveScore} out of 900. ${
        isApproved
          ? `Your loan application is approved for up to ${formattedLoan}.`
          : `Your application is in review. You need ${pointsNeeded} more points for approval.`
      } ${
        remainingTitles.length > 0
          ? `To boost your score, upload photos for: ${remainingTitles.join(", ")}.`
          : "All required verification documents have been submitted."
      }`;
  }
}

export interface LenderTranslations {
  dossierSelectorLabel: string;
  sec1Eyebrow: string;
  sec1Title: string;
  sec1Subtitle: string;
  villageWeatherLabel: string;
  systemicRiskTitle: string;
  systemicRiskSub: string;
  neutralizedLabel: string;
  farmMgmtTitle: string;
  peerBenchmarkTitle: string;
  peerBenchmarkSub: string;
  xaiTitle: string;
  xaiSub: string;
  sec2Eyebrow: string;
  sec2Title: string;
  sec2Subtitle: string;
  stressPass: string;
  stressCaution: string;
  simRainfallLabel: string;
  normalMonsoon: string;
  weakMonsoon: string;
  severeDrought: string;
  safeLimitTitle: string;
  requestedLabel: string;
  projYieldTitle: string;
  projDscrTitle: string;
  defaultProbTitle: string;
  sec3Eyebrow: string;
  sec3Title: string;
  standardEmiBtn: string;
  harvestLinkedBtn: string;
  deficitMonthsTitle: string;
  mandiDatesTitle: string;
  chartTitle: string;
}

export const LENDER_TRANSLATIONS: Record<LocaleCode, LenderTranslations> = {
  en: {
    dossierSelectorLabel: "Active Smallholder Dossier · Select Field Record",
    sec1Eyebrow: "01 · Neighbour-Fair Fairness Engine",
    sec1Title: "Cluster-Normalized Creditworthiness",
    sec1Subtitle: "Isolates systemic village weather shocks from individual farm stewardship.",
    villageWeatherLabel: "Village Weather",
    systemicRiskTitle: "Systemic Village Weather Risk",
    systemicRiskSub: "Excluded from farmer penalty",
    neutralizedLabel: "Neutralized",
    farmMgmtTitle: "Individual Farm Management",
    peerBenchmarkTitle: "Peer Yield Benchmark",
    peerBenchmarkSub: "Quintals / acre · Same soil & rainfall cell",
    xaiTitle: "Explainable AI (XAI) Ledger",
    xaiSub: "Exact point attribution for credit committee audit",
    sec2Eyebrow: "02 · Monsoon Stress Test & Loan-Fit Suggester",
    sec2Title: "Live Rainfall & DSCR Simulator",
    sec2Subtitle: "Stress-test repayment capacity across monsoon regimes and size a drought-safe loan limit.",
    stressPass: "STRESS TEST: PASS (DSCR >= 1.15x)",
    stressCaution: "STRESS TEST: CAUTION (TIGHT COVERAGE)",
    simRainfallLabel: "Simulated Seasonal Rainfall",
    normalMonsoon: "Normal Monsoon",
    weakMonsoon: "Weak Monsoon",
    severeDrought: "Severe Drought",
    safeLimitTitle: "Loan-Fit Suggester (Safe Limit)",
    requestedLabel: "Requested",
    projYieldTitle: "Projected Yield",
    projDscrTitle: "Projected DSCR",
    defaultProbTitle: "Default Probability",
    sec3Eyebrow: "03 · Harvest-Linked Repayment Scheduler",
    sec3Title: "Cash-Flow Aligned Repayment Architecture",
    standardEmiBtn: "Standard Monthly EMI",
    harvestLinkedBtn: "Harvest-Linked Schedule",
    deficitMonthsTitle: "Cash-Flow Deficit Months",
    mandiDatesTitle: "Mandi Sale Repayment Dates",
    chartTitle: "Monthly Net Farm Cash Flow vs. Scheduled Repayment Due (INR)",
  },
  hi: {
    dossierSelectorLabel: "सक्रिय किसान डोजियर · खेत रिकॉर्ड चुनें",
    sec1Eyebrow: "01 · पड़ोसी-निष्पक्ष स्कोर इंजन",
    sec1Title: "क्लस्टर-सामान्यीकृत साख मूल्यांकन",
    sec1Subtitle: "गाँव के मौसम संकट को व्यक्तिगत खेती प्रबंधन से अलग करता है।",
    villageWeatherLabel: "गाँव का मौसम",
    systemicRiskTitle: "सामूहिक गाँव मौसम जोखिम",
    systemicRiskSub: "किसान के स्कोर से अलग रखा गया",
    neutralizedLabel: "निष्प्रभावी",
    farmMgmtTitle: "व्यक्तिगत खेत प्रबंधन",
    peerBenchmarkTitle: "पड़ोसी उपज तुलना",
    peerBenchmarkSub: "क्विंटल / एकड़ · समान मिट्टी और वर्षा क्षेत्र",
    xaiTitle: "व्याख्यात्मक AI (XAI) विवरण",
    xaiSub: "क्रेडिट समिति ऑडिट के लिए सटीक अंक योगदान",
    sec2Eyebrow: "02 · मानसून तनाव परीक्षण और ऋण-सीमा सुझाव",
    sec2Title: "लाइव वर्षा और DSCR सिम्युलेटर",
    sec2Subtitle: "विभिन्न मानसून स्थितियों में भुगतान क्षमता और सुरक्षित ऋण सीमा की जांच करें।",
    stressPass: "तनाव परीक्षण: सफल (DSCR >= 1.15x)",
    stressCaution: "तनाव परीक्षण: सतर्क (कठिन कवरेज)",
    simRainfallLabel: "अनुमानित मौसमी वर्षा",
    normalMonsoon: "सामान्य मानसून",
    weakMonsoon: "कमज़ोर मानसून",
    severeDrought: "गंभीर सूखा",
    safeLimitTitle: "सुरक्षित ऋण सीमा सुझाव",
    requestedLabel: "अनुरोधित",
    projYieldTitle: "अनुमानित उपज",
    projDscrTitle: "अनुमानित DSCR",
    defaultProbTitle: "चूक संभावना",
    sec3Eyebrow: "03 · फसल-आधारित चुकौती अनुसूची",
    sec3Title: "नकदी प्रवाह आधारित ऋण चुकौती",
    standardEmiBtn: "मानक मासिक ईएमआई",
    harvestLinkedBtn: "फसल-आधारित अनुसूची",
    deficitMonthsTitle: "नकदी घाटे वाले महीने",
    mandiDatesTitle: "मंडी बिक्री चुकौती तिथियाँ",
    chartTitle: "मासिक शुद्ध कृषि नकदी प्रवाह बनाम निर्धारित किस्त (INR)",
  },
  ta: {
    dossierSelectorLabel: "செயலில் உள்ள உழவர் கோப்பு · நிலப் பதிவைத் தேர்ந்தெடுக்கவும்",
    sec1Eyebrow: "01 · அண்டை-நியாய மதிப்பீட்டு இயந்திரம்",
    sec1Title: "தொகுப்பு-சமநிலை கடன் தகுதி",
    sec1Subtitle: "கிராம வானிலை பாதிப்பை தனிப்பட்ட விவசாய நிர்வாகத்திலிருந்து பிரிக்கிறது.",
    villageWeatherLabel: "கிராம வானிலை",
    systemicRiskTitle: "கிராம வானிலை இடர்",
    systemicRiskSub: "விவசாயி அபராதத்திலிருந்து விலக்கப்பட்டது",
    neutralizedLabel: "சமநிலைப்படுத்தப்பட்டது",
    farmMgmtTitle: "தனிப்பட்ட பண்ணை நிர்வாகம்",
    peerBenchmarkTitle: "சக உழவர் மகசூல் ஒப்பீடு",
    peerBenchmarkSub: "குவிண்டால் / ஏக்கர் · ஒரே மண் & மழை மண்டலம்",
    xaiTitle: "விளக்கக்கூடிய AI (XAI) பதிவேடு",
    xaiSub: "கடன் குழு தணிக்கைக்கான துல்லிய புள்ளி விவரம்",
    sec2Eyebrow: "02 · பருவமழை அழுத்த சோதனை & கடன் வரம்பு",
    sec2Title: "நேரடி மழை & DSCR சிமுலேட்டர்",
    sec2Subtitle: "பருவமழை மாற்றங்களில் திருப்பிச் செலுத்தும் திறனையும் பாதுகாப்பான கடன் வரம்பையும் சோதிக்கவும்.",
    stressPass: "அழுத்த சோதனை: தேர்ச்சி (DSCR >= 1.15x)",
    stressCaution: "அழுத்த சோதனை: எச்சரிக்கை",
    simRainfallLabel: "மதிப்பிடப்பட்ட பருவமழை",
    normalMonsoon: "சாதாரண பருவமழை",
    weakMonsoon: "குறைந்த பருவமழை",
    severeDrought: "கடும் வறட்சி",
    safeLimitTitle: "பாதுகாப்பான கடன் வரம்பு",
    requestedLabel: "கோரியது",
    projYieldTitle: "மதிப்பிடப்பட்ட மகசூல்",
    projDscrTitle: "மதிப்பிடப்பட்ட DSCR",
    defaultProbTitle: "தவறும் வாய்ப்பு",
    sec3Eyebrow: "03 · அறுவடை சார்ந்த திருப்பிச் செலுத்தும் அட்டவணை",
    sec3Title: "பணப்புழக்க இணைந்த கடன் அட்டவணை",
    standardEmiBtn: "வழக்கமான மாதாந்திர EMI",
    harvestLinkedBtn: "அறுவடை சார்ந்த அட்டவணை",
    deficitMonthsTitle: "பணப் பற்றாக்குறை மாதங்கள்",
    mandiDatesTitle: "மண்டி விற்பனைத் தவணை தேதிகள்",
    chartTitle: "மாதாந்திர நிகர பணப்புழக்கம் vs தவணைத் தொகை (INR)",
  },
  mr: {
    dossierSelectorLabel: "सक्रिय शेतकरी फाइल · शेत नोंद निवडा",
    sec1Eyebrow: "01 · शेजारी-निष्पक्ष मूल्यांकन इंजिन",
    sec1Title: "क्लस्टर-संतुलित पतपात्रता",
    sec1Subtitle: "गावातील हवामान संकट वैयक्तिक शेती व्यवस्थापनापासून वेगळे करते.",
    villageWeatherLabel: "गावाचे हवामान",
    systemicRiskTitle: "सामुदायिक हवामान धोका",
    systemicRiskSub: "शेतकऱ्याच्या दंडातून वगळले",
    neutralizedLabel: "संतुलित",
    farmMgmtTitle: "वैयक्तिक शेत व्यवस्थापन",
    peerBenchmarkTitle: "समकक्ष उत्पादन तुलना",
    peerBenchmarkSub: "क्विंटल / एकर · समान माती व पाऊस विभाग",
    xaiTitle: "स्पष्टीकरणक्षम AI (XAI) खातेवही",
    xaiSub: "कर्ज समिती तपासणीसाठी अचूक गुण तपशील",
    sec2Eyebrow: "02 · मान्सून ताण चाचणी व कर्ज-मर्यादा सल्लागार",
    sec2Title: "थेट पाऊस आणि DSCR सिम्युलेटर",
    sec2Subtitle: "मान्सूनच्या परिस्थितीत परतफेड क्षमता आणि सुरक्षित कर्ज मर्यादा तपासा.",
    stressPass: "ताण चाचणी: उत्तीर्ण (DSCR >= 1.15x)",
    stressCaution: "ताण चाचणी: सावधगिरी",
    simRainfallLabel: "अंदाजित हंगामी पाऊस",
    normalMonsoon: "सामान्य मान्सून",
    weakMonsoon: "कमी मान्सून",
    severeDrought: "तीव्र दुष्काळ",
    safeLimitTitle: "सुरक्षित कर्ज मर्यादा",
    requestedLabel: "मागणी",
    projYieldTitle: "अंदाजित उत्पन्न",
    projDscrTitle: "अंदाजित DSCR",
    defaultProbTitle: "थकबाकी शक्यता",
    sec3Eyebrow: "03 · पीक-आधारित परतफेड वेळापत्रक",
    sec3Title: "रोख प्रवाहाशी सुसंगत परतफेड रचना",
    standardEmiBtn: "मानक मासिक हप्ता",
    harvestLinkedBtn: "पीक-आधारित वेळापत्रक",
    deficitMonthsTitle: "रोख तुटीचे महिने",
    mandiDatesTitle: "बाजार विक्री परतफेड तारखा",
    chartTitle: "मासिक निव्वळ शेती रोख प्रवाह विरुद्ध देय हप्ता (INR)",
  },
  te: {
    dossierSelectorLabel: "యాక్టివ్ రైతు ఫైల్ · పొలం రికార్డును ఎంచుకోండి",
    sec1Eyebrow: "01 · పొరుగు-న్యాయ క్రెడిట్ ఇంజిన్",
    sec1Title: "క్లస్టర్-సాధారణీకరించిన క్రెడిట్ యోగ్యత",
    sec1Subtitle: "గ్రామ వాతావరణ నష్టాన్ని వ్యక్తిగత వ్యవసాయ నిర్వహణ నుండి వేరు చేస్తుంది.",
    villageWeatherLabel: "గ్రామ వాతావరణం",
    systemicRiskTitle: "గ్రామ వాతావరణ ప్రమాదం",
    systemicRiskSub: "రైతు జరిమానా నుండి మినహాయించబడింది",
    neutralizedLabel: "తటస్థీకరించబడింది",
    farmMgmtTitle: "వ్యక్తిగత పొలం నిర్వహణ",
    peerBenchmarkTitle: "సహ రైతుల దిగుబడి పోలిక",
    peerBenchmarkSub: "క్వింటాళ్లు / ఎకరం · ఒకే నేల & వర్షపాతం",
    xaiTitle: "వివరణాత్మక AI (XAI) లెడ్జర్",
    xaiSub: "క్రెడిట్ కమిటీ ఆడిట్ కోసం ఖచ్చితమైన పాయింట్లు",
    sec2Eyebrow: "02 · రుతుపవన ఒత్తిడి పరీక్ష & రుణ పరిమితి",
    sec2Title: "లైవ్ వర్షపాతం & DSCR సిమ్యులేటర్",
    sec2Subtitle: "రుతుపవన మార్పులలో తిరిగి చెల్లించే సామర్థ్యం మరియు సురక్షిత రుణ పరిమితిని పరీక్షించండి.",
    stressPass: "ఒత్తిడి పరీక్ష: ఉత్తీర్ణం (DSCR >= 1.15x)",
    stressCaution: "ఒత్తిడి పరీక్ష: జాగ్రత్త",
    simRainfallLabel: "అంచనా వేసిన సీజన్ వర్షపాతం",
    normalMonsoon: "సాధారణ వర్షపాతం",
    weakMonsoon: "తక్కువ వర్షపాతం",
    severeDrought: "తీవ్ర కరువు",
    safeLimitTitle: "సురక్షిత రుణ పరిమితి",
    requestedLabel: "కోరినది",
    projYieldTitle: "అంచనా దిగుబడి",
    projDscrTitle: "అంచనా DSCR",
    defaultProbTitle: "డిఫాల్ట్ సంభావ్యత",
    sec3Eyebrow: "03 · పంట ఆధారిత చెల్లింపు షెడ్యూల్",
    sec3Title: "నగదు ప్రవాహానికి అనుగుణమైన చెల్లింపు",
    standardEmiBtn: "సాధారణ నెలవారీ EMI",
    harvestLinkedBtn: "పంట ఆధారిత షెడ్యూల్",
    deficitMonthsTitle: "నగదు లోటు నెలలు",
    mandiDatesTitle: "మండి అమ్మకం చెల్లింపు తేదీలు",
    chartTitle: "నెలవారీ నికర నగదు ప్రవాహం vs చెల్లించాల్సిన వాయిదా (INR)",
  },
  pa: {
    dossierSelectorLabel: "ਸਰਗਰਮ ਕਿਸਾਨ ਫਾਈਲ · ਖੇਤ ਰਿਕਾਰਡ ਚੁਣੋ",
    sec1Eyebrow: "01 · ਗੁਆਂਢੀ-ਨਿਰਪੱਖ ਸਕੋਰ ਇੰਜਣ",
    sec1Title: "ਕਲੱਸਟਰ-ਆਧਾਰਿਤ ਕਰਜ਼ਾ ਯੋਗਤਾ",
    sec1Subtitle: "ਪਿੰਡ ਦੇ ਮੌਸਮ ਦੇ ਨੁਕਸਾਨ ਨੂੰ ਵਿਅਕਤੀਗਤ ਖੇਤੀ ਪ੍ਰਬੰਧਨ ਤੋਂ ਵੱਖ ਕਰਦਾ ਹੈ।",
    villageWeatherLabel: "ਪਿੰਡ ਦਾ ਮੌਸਮ",
    systemicRiskTitle: "ਪਿੰਡ ਦਾ ਮੌਸਮੀ ਜੋਖਮ",
    systemicRiskSub: "ਕਿਸਾਨ ਦੇ ਜੁਰਮਾਨੇ ਤੋਂ ਬਾਹਰ ਰੱਖਿਆ",
    neutralizedLabel: "ਸੰਤੁਲਿਤ",
    farmMgmtTitle: "ਵਿਅਕਤੀਗਤ ਖੇਤ ਪ੍ਰਬੰਧਨ",
    peerBenchmarkTitle: "ਸਾਥੀ ਕਿਸਾਨ ਝਾੜ ਤੁਲਨਾ",
    peerBenchmarkSub: "ਕੁਇੰਟਲ / ਏਕੜ · ਇੱਕੋ ਮਿੱਟੀ ਅਤੇ ਮੀਂਹ ਖੇਤਰ",
    xaiTitle: "ਵਿਆਖਿਆਤਮਕ AI (XAI) ਖਾਤਾ",
    xaiSub: "ਕਰਜ਼ਾ ਕਮੇਟੀ ਆਡਿਟ ਲਈ ਸਹੀ ਅੰਕ ਵੇਰਵਾ",
    sec2Eyebrow: "02 · ਮਾਨਸੂਨ ਤਣਾਅ ਟੈਸਟ ਅਤੇ ਕਰਜ਼ਾ ਸੀਮਾ",
    sec2Title: "ਲਾਈਵ ਮੀਂਹ ਅਤੇ DSCR ਸਿਮੂਲੇਟਰ",
    sec2Subtitle: "ਮਾਨਸੂਨ ਹਾਲਾਤਾਂ ਵਿੱਚ ਭੁਗਤਾਨ ਸਮਰੱਥਾ ਅਤੇ ਸੁਰੱਖਿਅਤ ਕਰਜ਼ਾ ਸੀਮਾ ਦੀ ਜਾਂਚ ਕਰੋ।",
    stressPass: "ਤਣਾਅ ਟੈਸਟ: ਪਾਸ (DSCR >= 1.15x)",
    stressCaution: "ਤਣਾਅ ਟੈਸਟ: ਸਾਵਧਾਨੀ",
    simRainfallLabel: "ਅਨੁਮਾਨਿਤ ਮੌਸਮੀ ਮੀਂਹ",
    normalMonsoon: "ਆਮ ਮਾਨਸੂਨ",
    weakMonsoon: "ਘੱਟ ਮਾਨਸੂਨ",
    severeDrought: "ਭਿਆਨਕ ਸੋਕਾ",
    safeLimitTitle: "ਸੁਰੱਖਿਅਤ ਕਰਜ਼ਾ ਸੀਮਾ",
    requestedLabel: "ਮੰਗਿਆ",
    projYieldTitle: "ਅਨੁਮਾਨਿਤ ਝਾੜ",
    projDscrTitle: "ਅਨੁਮਾਨਿਤ DSCR",
    defaultProbTitle: "ਡਿਫਾਲਟ ਸੰਭਾਵਨਾ",
    sec3Eyebrow: "03 · ਫਸਲ-ਆਧਾਰਿਤ ਭੁਗਤਾਨ ਸਮਾਂ-ਸਾਰਣੀ",
    sec3Title: "ਨਕਦੀ ਪ੍ਰਵਾਹ ਅਨੁਸਾਰ ਕਰਜ਼ਾ ਵਾਪਸੀ",
    standardEmiBtn: "ਆਮ ਮਹੀਨਾਵਾਰ EMI",
    harvestLinkedBtn: "ਫਸਲ-ਆਧਾਰਿਤ ਸਮਾਂ-ਸਾਰਣੀ",
    deficitMonthsTitle: "ਨਕਦੀ ਘਾਟੇ ਵਾਲੇ ਮਹੀਨੇ",
    mandiDatesTitle: "ਮੰਡੀ ਵਿਕਰੀ ਭੁਗਤਾਨ ਮਿਤੀਆਂ",
    chartTitle: "ਮਹੀਨਾਵਾਰ ਸ਼ੁੱਧ ਨਕਦੀ ਪ੍ਰਵਾਹ ਬਨਾਮ ਕਿਸ਼ਤ (INR)",
  },
};
