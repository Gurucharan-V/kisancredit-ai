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
  trustMeterTitle: string;
  verifiedLabel: string;
  selfReportedLabel: string;
  pathToYesTitle: string;
  pathToYesSubtitle: string;
  uploadDocBtn: string;
  docVerifiedLabel: string;
  reuploadDocBtn: string;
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
    trustMeterTitle: "Trust Meter · Data Provenance",
    verifiedLabel: "Verified",
    selfReportedLabel: "Self-Reported",
    pathToYesTitle: "Upload Required Document Photos to Unlock Credit",
    pathToYesSubtitle: "Submit a clear photo of each supporting document below. Verified uploads immediately raise your Agri-Credit Score and eligible loan limit.",
    uploadDocBtn: "Upload Document Photo",
    docVerifiedLabel: "Photo Submitted & Verified",
    reuploadDocBtn: "Replace",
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
    trustMeterTitle: "भरोसा मीटर · डेटा प्रमाण",
    verifiedLabel: "सत्यापित",
    selfReportedLabel: "स्व-घोषित",
    pathToYesTitle: "क्रेडिट सीमा बढ़ाने के लिए दस्तावेज़ फ़ोटो अपलोड करें",
    pathToYesSubtitle: "नीचे प्रत्येक आवश्यक दस्तावेज़ की स्पष्ट फ़ोटो अपलोड करें। सत्यापन के तुरंत बाद आपका कृषि-क्रेडिट स्कोर और ऋण सीमा बढ़ जाएगी।",
    uploadDocBtn: "दस्तावेज़ फ़ोटो अपलोड करें",
    docVerifiedLabel: "फ़ोटो जमा और सत्यापित",
    reuploadDocBtn: "बदलें",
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
    trustMeterTitle: "நம்பிக்கை அளவீடு · தரவு சான்று",
    verifiedLabel: "சரிபார்க்கப்பட்டது",
    selfReportedLabel: "சுய அறிவிப்பு",
    pathToYesTitle: "கடன் தகுதியை உயர்த்த ஆவணப் புகைப்படம் பதிவேற்றவும்",
    pathToYesSubtitle: "கீழே உள்ள ஒவ்வொரு ஆவணத்தின் தெளிவான புகைப்படத்தை பதிவேற்றவும். சரிபார்த்தவுடன் உங்கள் மதிப்பெண்ணும் கடன் வரம்பும் உடனே உயரும்.",
    uploadDocBtn: "ஆவணப் படம் பதிவேற்றவும்",
    docVerifiedLabel: "படம் பதிவேற்றம் & சரிபார்ப்பு",
    reuploadDocBtn: "மாற்றுக",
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
    trustMeterTitle: "विश्वास मीटर · डेटा पुरावा",
    verifiedLabel: "पडताळलेले",
    selfReportedLabel: "स्वयं-घोषित",
    pathToYesTitle: "कर्ज मर्यादा वाढवण्यासाठी कागदपत्रांचा फोटो अपलोड करा",
    pathToYesSubtitle: "खालील प्रत्येक आवश्यक कागदपत्राचा स्पष्ट फोटो अपलोड करा. पडताळणीनंतर तुमचा कृषी-क्रेडिट स्कोर आणि कर्ज मर्यादा लगेच वाढेल.",
    uploadDocBtn: "दस्तऐवज फोटो अपलोड करा",
    docVerifiedLabel: "फोटो सादर व पडताळलेला",
    reuploadDocBtn: "बदला",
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
    trustMeterTitle: "నమ్మకం మీటర్ · డేటా ఆధారాలు",
    verifiedLabel: "ధృవీకరించబడింది",
    selfReportedLabel: "స్వీయ-నివేదిత",
    pathToYesTitle: "రుణ అర్హత పెంచుకోవడానికి పత్రాల ఫోటోను అప్‌లోడ్ చేయండి",
    pathToYesSubtitle: "క్రింది అవసరమైన ప్రతి పత్రం యొక్క స్పష్టమైన ఫోటోను అప్‌లోడ్ చేయండి. ధృవీకరణ తర్వాత మీ స్కోర్ మరియు రుణ పరిమితి వెంటనే పెరుగుతాయి.",
    uploadDocBtn: "పత్రం ఫోటో అప్‌లోడ్",
    docVerifiedLabel: "ఫోటో సమర్పించబడింది",
    reuploadDocBtn: "మార్చండి",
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
    trustMeterTitle: "ਭਰੋਸਾ ਮੀਟਰ · ਡਾਟਾ ਸਬੂਤ",
    verifiedLabel: "ਤਸਦੀਕਸ਼ੁਦਾ",
    selfReportedLabel: "ਸਵੈ-ਘੋਸ਼ਿਤ",
    pathToYesTitle: "ਕਰਜ਼ਾ ਸੀਮਾ ਵਧਾਉਣ ਲਈ ਦਸਤਾਵੇਜ਼ ਦੀ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ",
    pathToYesSubtitle: "ਹੇਠਾਂ ਦਿੱਤੇ ਹਰੇਕ ਜ਼ਰੂਰੀ ਦਸਤਾਵੇਜ਼ ਦੀ ਸਾਫ਼ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ। ਤਸਦੀਕ ਤੋਂ ਬਾਅਦ ਤੁਹਾਡਾ ਸਕੋਰ ਅਤੇ ਕਰਜ਼ਾ ਸੀਮਾ ਤੁਰੰਤ ਵਧ ਜਾਵੇਗੀ।",
    uploadDocBtn: "ਦਸਤਾਵੇਜ਼ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ",
    docVerifiedLabel: "ਫੋਟੋ ਜਮ੍ਹਾਂ ਅਤੇ ਤਸਦੀਕ",
    reuploadDocBtn: "ਬਦਲੋ",
    voicePlay: "ਆਵਾਜ਼ ਵਿੱਚ ਸੁਣੋ",
    voiceStop: "ਆਵਾਜ਼ ਬੰਦ ਕਰੋ",
    eligibleLimit: "ਯੋਗ ਕਰਜ਼ਾ ਸੀਮਾ",
    approvalGap: "ਮਨਜ਼ੂਰੀ ਫਰਕ",
    cleared: "ਪੂਰਾ",
    reviewOfferBtn: "ਫਸਲ ਕਰਜ਼ਾ ਪੇਸ਼ਕਸ਼ ਵੇਖੋ",
    greetingPrefix: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ",
  },
};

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
