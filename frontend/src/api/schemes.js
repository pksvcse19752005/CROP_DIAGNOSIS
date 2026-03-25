const SCHEMES = [{
        id: 1,
        name: "PM-KISAN",
        fullName: {
            "en-IN": "Pradhan Mantri Kisan Samman Nidhi",
            "te-IN": "ప్రధాన మంత్రి కిసాన్ సమ్మాన్ నిధి",
            "hi-IN": "प्रधानमंत्री किसान सम्मान निधि",
            "kn-IN": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ"
        },
        benefit: {
            "en-IN": "₹6,000/year direct cash in 3 installments of ₹2,000",
            "te-IN": "సంవత్సరానికి ₹6,000 నేరుగా 3 వాయిదాలలో ₹2,000 చొప్పున",
            "hi-IN": "प्रति वर्ष ₹6,000 सीधे 3 किस्तों में ₹2,000 प्रत्येक",
            "kn-IN": "ವರ್ಷಕ್ಕೆ ₹6,000 ನೇರವಾಗಿ 3 ಕಂತುಗಳಲ್ಲಿ ₹2,000 ಪ್ರತಿ"
        },
        eligibility: {
            "en-IN": "All small and marginal farmers with cultivable land",
            "te-IN": "సాగుభూమి ఉన్న చిన్న మరియు సన్నకారు రైతులందరూ",
            "hi-IN": "खेती योग्य भूमि वाले सभी छोटे और सीमांत किसान",
            "kn-IN": "ಸಾಗುವಳಿ ಭೂಮಿ ಹೊಂದಿರುವ ಎಲ್ಲಾ ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ ರೈತರು"
        },
        howToApply: {
            "en-IN": "Visit CSC or pmkisan.gov.in with Aadhaar + land records",
            "te-IN": "ఆధార్ + భూమి రికార్డులతో CSC లేదా pmkisan.gov.in సందర్శించండి",
            "hi-IN": "आधार + भूमि रिकॉर्ड के साथ CSC या pmkisan.gov.in पर जाएं",
            "kn-IN": "ಆಧಾರ್ + ಭೂಮಿ ದಾಖಲೆಗಳೊಂದಿಗೆ CSC ಅಥವಾ pmkisan.gov.in ಗೆ ಭೇಟಿ ನೀಡಿ"
        },
        keywords: ["money", "cash", "income", "kisan", "pm kisan", "financial",
            "డబ్బు", "నగదు", "కిసాన్", "పైసలు",
            "पैसा", "नकद", "किसान", "धन",
            "ಹಣ", "ನಗದು", "ಕಿಸಾನ್"
        ],
        emoji: "💰",
        color: "#16a34a"
    },
    {
        id: 2,
        name: "PMFBY",
        fullName: {
            "en-IN": "Pradhan Mantri Fasal Bima Yojana",
            "te-IN": "ప్రధాన మంత్రి ఫసల్ బీమా యోజన",
            "hi-IN": "प्रधानमंत्री फसल बीमा योजना",
            "kn-IN": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ"
        },
        benefit: {
            "en-IN": "Crop insurance at 1.5-2% premium covering flood, drought, disease",
            "te-IN": "వరద, కరువు, వ్యాధి కవర్ చేసే 1.5-2% ప్రీమియంతో పంట బీమా",
            "hi-IN": "बाढ़, सूखा, बीमारी को कवर करने वाला 1.5-2% प्रीमियम पर फसल बीमा",
            "kn-IN": "ಪ್ರವಾಹ, ಬರ, ರೋಗ ಒಳಗೊಂಡ 1.5-2% ಪ್ರೀಮಿಯಂನಲ್ಲಿ ಬೆಳೆ ವಿಮೆ"
        },
        eligibility: {
            "en-IN": "All farmers growing notified crops in notified areas",
            "te-IN": "నోటిఫైడ్ ప్రాంతాలలో నోటిఫైడ్ పంటలు పండించే రైతులందరూ",
            "hi-IN": "अधिसूचित क्षेत्रों में अधिसूचित फसल उगाने वाले सभी किसान",
            "kn-IN": "ಅಧಿಸೂಚಿತ ಪ್ರದೇಶಗಳಲ್ಲಿ ಅಧಿಸೂಚಿತ ಬೆಳೆ ಬೆಳೆಯುವ ಎಲ್ಲಾ ರೈತರು"
        },
        howToApply: {
            "en-IN": "Apply at bank or CSC before sowing season",
            "te-IN": "విత్తన కాలానికి ముందు బ్యాంక్ లేదా CSC లో దరఖాస్తు చేయండి",
            "hi-IN": "बुवाई के मौसम से पहले बैंक या CSC में आवेदन करें",
            "kn-IN": "ಬಿತ್ತನೆ ಸೀಜನ್ ಮೊದಲು ಬ್ಯಾಂಕ್ ಅಥವಾ CSC ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ"
        },
        keywords: ["insurance", "flood", "drought", "damage", "bima", "fasal",
            "బీమా", "వరద", "కరువు", "నష్టం", "ఫసల్",
            "बीमा", "बाढ़", "सूखा", "नुकसान", "फसल",
            "ವಿಮೆ", "ಪ್ರವಾಹ", "ಬರ", "ನಷ್ಟ", "ಫಸಲ್"
        ],
        emoji: "🛡️",
        color: "#2563eb"
    },
    {
        id: 3,
        name: "Kisan Credit Card",
        fullName: {
            "en-IN": "Kisan Credit Card Scheme",
            "te-IN": "కిసాన్ క్రెడిట్ కార్డ్ పథకం",
            "hi-IN": "किसान क्रेडिट कार्ड योजना",
            "kn-IN": "ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಯೋಜನೆ"
        },
        benefit: {
            "en-IN": "Credit up to ₹3 lakh at 4% interest rate",
            "te-IN": "4% వడ్డీ రేటుతో ₹3 లక్షల వరకు క్రెడిట్",
            "hi-IN": "4% ब्याज दर पर ₹3 लाख तक क्रेडिट",
            "kn-IN": "4% ಬಡ್ಡಿ ದರದಲ್ಲಿ ₹3 ಲಕ್ಷದವರೆಗೆ ಸಾಲ"
        },
        eligibility: {
            "en-IN": "All farmers, sharecroppers, tenant farmers",
            "te-IN": "రైతులందరూ, కౌలు రైతులు, అద్దె రైతులు",
            "hi-IN": "सभी किसान, बटाईदार, काश्तकार किसान",
            "kn-IN": "ಎಲ್ಲಾ ರೈತರು, ಪಾಲು ಬೆಳೆಗಾರರು, ಗೇಣಿ ರೈತರು"
        },
        howToApply: {
            "en-IN": "Apply at any nationalized bank with land records",
            "te-IN": "భూమి రికార్డులతో ఏదైనా జాతీయ బ్యాంక్‌లో దరఖాస్తు చేయండి",
            "hi-IN": "भूमि रिकॉर्ड के साथ किसी भी राष्ट्रीयकृत बैंक में आवेदन करें",
            "kn-IN": "ಭೂಮಿ ದಾಖಲೆಗಳೊಂದಿಗೆ ಯಾವುದೇ ರಾಷ್ಟ್ರೀಕೃತ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ"
        },
        keywords: ["loan", "credit", "borrow", "bank", "seeds", "fertilizer",
            "రుణం", "క్రెడిట్", "బ్యాంక్", "విత్తనాలు", "ఎరువు",
            "ऋण", "कर्ज", "बैंक", "बीज", "खाद",
            "ಸಾಲ", "ಕ್ರೆಡಿಟ್", "ಬ್ಯಾಂಕ್", "ಬೀಜ", "ಗೊಬ್ಬರ"
        ],
        emoji: "💳",
        color: "#7c3aed"
    },
    {
        id: 4,
        name: "PM Kusum",
        fullName: {
            "en-IN": "PM Kisan Urja Suraksha Utthan Mahabhiyan",
            "te-IN": "పిఎం కిసాన్ ఉర్జా సురక్షా ఉత్థాన్ మహాభియాన్",
            "hi-IN": "पीएम किसान ऊर्जा सुरक्षा उत्थान महाभियान",
            "kn-IN": "ಪಿಎಂ ಕಿಸಾನ್ ಊರ್ಜಾ ಸುರಕ್ಷಾ ಉತ್ಥಾನ್ ಮಹಾಭಿಯಾನ್"
        },
        benefit: {
            "en-IN": "Solar pump subsidy up to 90%",
            "te-IN": "సోలార్ పంప్ సబ్సిడీ 90% వరకు",
            "hi-IN": "सोलर पंप पर 90% तक सब्सिडी",
            "kn-IN": "ಸೋಲಾರ್ ಪಂಪ್ ಮೇಲೆ 90% ವರೆಗೆ ಸಬ್ಸಿಡಿ"
        },
        eligibility: {
            "en-IN": "Individual farmers, cooperatives, panchayats",
            "te-IN": "వ్యక్తిగత రైతులు, సహకార సంఘాలు, పంచాయతీలు",
            "hi-IN": "व्यक्तिगत किसान, सहकारी समितियां, पंचायतें",
            "kn-IN": "ವೈಯಕ್ತಿಕ ರೈತರು, ಸಹಕಾರ ಸಂಘಗಳು, ಪಂಚಾಯತ್‌ಗಳು"
        },
        howToApply: {
            "en-IN": "Apply through state DISCOM office",
            "te-IN": "రాష్ట్ర DISCOM కార్యాలయం ద్వారా దరఖాస్తు చేయండి",
            "hi-IN": "राज्य DISCOM कार्यालय के माध्यम से आवेदन करें",
            "kn-IN": "ರಾಜ್ಯ DISCOM ಕಚೇರಿ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ"
        },
        keywords: ["solar", "pump", "electricity", "irrigation", "water", "power",
            "సోలార్", "పంప్", "విద్యుత్", "నీరు", "సాగు",
            "सोलर", "पंप", "बिजली", "सिंचाई", "पानी",
            "ಸೋಲಾರ್", "ಪಂಪ್", "ವಿದ್ಯುತ್", "ನೀರು", "ನೀರಾವರಿ"
        ],
        emoji: "☀️",
        color: "#d97706"
    },
    {
        id: 5,
        name: "SMAM",
        fullName: {
            "en-IN": "Sub Mission on Agricultural Mechanization",
            "te-IN": "వ్యవసాయ యాంత్రీకరణపై సబ్ మిషన్",
            "hi-IN": "कृषि यंत्रीकरण पर उप मिशन",
            "kn-IN": "ಕೃಷಿ ಯಾಂತ್ರೀಕರಣದ ಉಪ ಮಿಷನ್"
        },
        benefit: {
            "en-IN": "40-50% subsidy on tractors and farm machinery",
            "te-IN": "ట్రాక్టర్లు మరియు వ్యవసాయ యంత్రాలపై 40-50% సబ్సిడీ",
            "hi-IN": "ट्रैक्टर और कृषि मशीनरी पर 40-50% सब्सिडी",
            "kn-IN": "ಟ್ರ್ಯಾಕ್ಟರ್ ಮತ್ತು ಕೃಷಿ ಯಂತ್ರೋಪಕರಣಗಳ ಮೇಲೆ 40-50% ಸಬ್ಸಿಡಿ"
        },
        eligibility: {
            "en-IN": "Individual farmers, priority to SC/ST and women",
            "te-IN": "వ్యక్తిగత రైతులు, SC/ST మరియు మహిళలకు ప్రాధాన్యత",
            "hi-IN": "व्यक्तिगत किसान, SC/ST और महिलाओं को प्राथमिकता",
            "kn-IN": "ವೈಯಕ್ತಿಕ ರೈತರು, SC/ST ಮತ್ತು ಮಹಿಳೆಯರಿಗೆ ಆದ್ಯತೆ"
        },
        howToApply: {
            "en-IN": "Apply at District Agriculture Office",
            "te-IN": "జిల్లా వ్యవసాయ కార్యాలయంలో దరఖాస్తు చేయండి",
            "hi-IN": "जिला कृषि कार्यालय में आवेदन करें",
            "kn-IN": "ಜಿಲ್ಲಾ ಕೃಷಿ ಕಚೇರಿಯಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ"
        },
        keywords: ["tractor", "machine", "equipment", "harvest", "tools",
            "ట్రాక్టర్", "యంత్రం", "పరికరాలు", "కోత",
            "ट्रैक्टर", "मशीन", "उपकरण", "कटाई",
            "ಟ್ರ್ಯಾಕ್ಟರ್", "ಯಂತ್ರ", "ಉಪಕರಣ", "ಕೊಯ್ಲು"
        ],
        emoji: "🚜",
        color: "#dc2626"
    },
    {
        id: 6,
        name: "Soil Health Card",
        fullName: {
            "en-IN": "Soil Health Card Scheme",
            "te-IN": "మట్టి ఆరోగ్య కార్డ్ పథకం",
            "hi-IN": "मृदा स्वास्थ्य कार्ड योजना",
            "kn-IN": "ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಯೋಜನೆ"
        },
        benefit: {
            "en-IN": "Free soil testing + personalized fertilizer recommendation",
            "te-IN": "ఉచిత మట్టి పరీక్ష + వ్యక్తిగతీకరించిన ఎరువు సిఫార్సు",
            "hi-IN": "मुफ्त मिट्टी परीक्षण + व्यक्तिगत उर्वरक सिफारिश",
            "kn-IN": "ಉಚಿತ ಮಣ್ಣು ಪರೀಕ್ಷೆ + ವೈಯಕ್ತಿಕ ಗೊಬ್ಬರ ಶಿಫಾರಸು"
        },
        eligibility: {
            "en-IN": "All farmers across India — completely free",
            "te-IN": "భారతదేశం అంతటా రైతులందరూ — పూర్తిగా ఉచితం",
            "hi-IN": "पूरे भारत में सभी किसान — पूरी तरह मुफ्त",
            "kn-IN": "ಭಾರತದಾದ್ಯಂತ ಎಲ್ಲಾ ರೈತರು — ಸಂಪೂರ್ಣ ಉಚಿತ"
        },
        howToApply: {
            "en-IN": "Contact local Krishi Vigyan Kendra — completely free",
            "te-IN": "స్థానిక కృషి విజ్ఞాన కేంద్రాన్ని సంప్రదించండి — పూర్తిగా ఉచితం",
            "hi-IN": "स्थानीय कृषि विज्ञान केंद्र से संपर्क करें — पूरी तरह मुफ्त",
            "kn-IN": "ಸ್ಥಳೀಯ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರವನ್ನು ಸಂಪರ್ಕಿಸಿ — ಸಂಪೂರ್ಣ ಉಚಿತ"
        },
        keywords: ["soil", "fertilizer", "nutrients", "test", "land", "mitti",
            "మట్టి", "ఎరువు", "పోషకాలు", "పరీక్ష", "భూమి",
            "मिट्टी", "उर्वरक", "पोषक", "परीक्षण", "भूमि",
            "ಮಣ್ಣು", "ಗೊಬ್ಬರ", "ಪೋಷಕಾಂಶ", "ಪರೀಕ್ಷೆ", "ಭೂಮಿ"
        ],
        emoji: "🌍",
        color: "#0891b2"
    }
];

export function searchSchemes(query, lang = "en-IN") {
    if (!query) return SCHEMES;
    const q = query.toLowerCase();
    return SCHEMES.filter(s =>
        s.keywords.some(k => q.includes(k.toLowerCase())) ||
        s.name.toLowerCase().includes(q) ||
        (typeof s.fullName === "object" ?
            s.fullName[lang].toLowerCase().includes(q) :
            s.fullName.toLowerCase().includes(q))
    );
}

export function getAllSchemes() {
    return SCHEMES;
}