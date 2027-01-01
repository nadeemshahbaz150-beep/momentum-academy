/* =========================================================================
   The Momentum Academy — Class 10th Bihar Board (BSEB Matric 2027) Test Series
   32 Tests (2 Jan – 12 Feb 2027) • ₹100 Total • All 32 Tests
   Passcode Gate + 1-Attempt Lock + Auto-Scored Objective + Handwritten Copy Upload
   ========================================================================= */
(function () {
  "use strict";

  const WA_NUMBER = "919653318038";
  const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw6G27y-TuquLyoCTm-COLWC2J-NvO2PffCbF-m-LUMznIHUllhr3ACKvAXb1AlTojj/exec";
  const STORAGE_KEY = "tma_bseb_class10_attempts_v1";
  const DEMO_PASSCODES = ["TMA-DEMO", "TMA-2027"];

  const TESTS = [
  {
    "id": "B01",
    "num": 1,
    "phase": "phase1",
    "date": "2 Jan 2027",
    "day": "Sat",
    "subject": "Hindi",
    "title": "Hindi — Chapter Test 1",
    "syllabus": "Godhuli Bhag-2, Gadya (Prose) Ch 1–12 (Shram Vibhajan aur Jaati Pratha se Shiksha aur Sanskriti tak) + Apathit Gadyansh",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "durationMin": 90,
    "durationLabel": "1.5 Hours",
    "status": "LIVE",
    "lang": "devanagari"
  },
  {
    "id": "B02",
    "num": 2,
    "phase": "phase1",
    "date": "4 Jan 2027",
    "day": "Mon",
    "subject": "Maths",
    "title": "Maths — Chapter Test 1",
    "syllabus": "Ch 1–5 · Number System + Algebra: Real Numbers; Polynomials; Pair of Linear Equations in Two Variables; Quadratic Equations; Arithmetic Progressions",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "durationMin": 90,
    "durationLabel": "1.5 Hours",
    "status": "LIVE"
  },
  {
    "id": "B03",
    "num": 3,
    "phase": "phase1",
    "date": "5 Jan 2027",
    "day": "Tue",
    "subject": "English",
    "title": "English — Chapter Test 1",
    "syllabus": "Panorama Part-II, Prose Ch 1–8 (The Pace for Living se Little Girls Wiser Than Men tak) + Grammar (Tenses, Voice, Narration) + Unseen Passage",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "durationMin": 90,
    "durationLabel": "1.5 Hours",
    "status": "LIVE"
  },
  {
    "id": "B04",
    "num": 4,
    "phase": "phase1",
    "date": "6 Jan 2027",
    "day": "Wed",
    "subject": "Science",
    "title": "Science — Chapter Test 1",
    "syllabus": "Chemistry · Ch 1–5: Chemical Reactions & Equations; Acids, Bases & Salts; Metals & Non-metals; Carbon & Its Compounds; Periodic Classification of Elements",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "durationMin": 90,
    "durationLabel": "1.5 Hours",
    "status": "LIVE"
  },
  {
    "id": "B05",
    "num": 5,
    "phase": "phase1",
    "date": "7 Jan 2027",
    "day": "Thu",
    "subject": "SST",
    "title": "SST — Chapter Test 1",
    "syllabus": "History · Ch 1–8: Rise of Nationalism in Europe; Socialism & Communism; Indo-China; Nationalism in India; Economy & Livelihood; Urbanisation; Trade & Globalisation; Press & Culture",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "durationMin": 90,
    "durationLabel": "1.5 Hours",
    "status": "LIVE"
  },
  {
    "id": "B06",
    "num": 6,
    "phase": "phase1",
    "date": "8 Jan 2027",
    "day": "Fri",
    "subject": "Optional",
    "title": "Sanskrit / Urdu — Chapter Test 1",
    "syllabus": "Sanskrit: Piyusham Bhag-2, Paath 1–7 (Mangalam se Nitishlok tak) + Sandhi, Samas | Urdu: Darakhshan Part-2, Nasr (Prose) + Qawaid (Ism, Fail, Harf)",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "durationMin": 90,
    "durationLabel": "1.5 Hours",
    "status": "LIVE",
    "hasTracks": true
  },
  {
    "id": "B07",
    "num": 7,
    "phase": "phase1",
    "date": "9 Jan 2027",
    "day": "Sat",
    "subject": "Hindi",
    "title": "Hindi — Chapter Test 2",
    "syllabus": "Godhuli Bhag-2, Kavya (Poetry) Guru Nanak se 'Mere Bina Tum Prabhu' tak + Varnika Bhag-2 (all 5 stories) + Vyakaran, Nibandh, Patra",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "durationMin": 90,
    "durationLabel": "1.5 Hours",
    "status": "LOCKED"
  },
  {
    "id": "B08",
    "num": 8,
    "phase": "phase1",
    "date": "11 Jan 2027",
    "day": "Mon",
    "subject": "Maths",
    "title": "Maths — Chapter Test 2",
    "syllabus": "Ch 6–10 · Trigonometry + Coordinate Geometry + Geometry: Intro to Trigonometry; Applications of Trigonometry; Coordinate Geometry; Triangles; Circles",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "durationMin": 90,
    "durationLabel": "1.5 Hours",
    "status": "LOCKED"
  },
  {
    "id": "B09",
    "num": 9,
    "phase": "phase1",
    "date": "12 Jan 2027",
    "day": "Tue",
    "subject": "English",
    "title": "English — Chapter Test 2",
    "syllabus": "Panorama Part-II Poetry (8 poems: God Made the Country se Martha tak) + Supplementary Reader (7 lessons: January Night se Love Defiled tak) + Paragraph, Letter, Notice",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "durationMin": 90,
    "durationLabel": "1.5 Hours",
    "status": "LOCKED"
  },
  {
    "id": "B10",
    "num": 10,
    "phase": "phase1",
    "date": "13 Jan 2027",
    "day": "Wed",
    "subject": "Science",
    "title": "Science — Chapter Test 2",
    "syllabus": "Biology · Ch 6–9: Life Processes; Control and Coordination; How Do Organisms Reproduce?; Heredity and Evolution",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "durationMin": 90,
    "durationLabel": "1.5 Hours",
    "status": "LOCKED"
  },
  {
    "id": "B11",
    "num": 11,
    "phase": "phase1",
    "date": "14 Jan 2027",
    "day": "Thu",
    "subject": "SST",
    "title": "SST — Chapter Test 2",
    "syllabus": "Geography · Ch 1–9 (Resources & Utilisation se Bihar's Agriculture & Forest Resources tak + Map Study) + Disaster Management · Ch 1–6",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "durationMin": 90,
    "durationLabel": "1.5 Hours",
    "status": "LOCKED"
  },
  {
    "id": "B12",
    "num": 12,
    "phase": "phase1",
    "date": "15 Jan 2027",
    "day": "Fri",
    "subject": "Optional",
    "title": "Sanskrit / Urdu — Chapter Test 2",
    "syllabus": "Sanskrit: Piyusham Bhag-2 remaining chapters + Pratyay, Vachya, Anuvad, Patra | Urdu: Darakhshan Part-2 Nazm & Ghazal + Roshni Part-2 + Mazmoon, Khat",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "durationMin": 90,
    "durationLabel": "1.5 Hours",
    "status": "LOCKED"
  },
  {
    "id": "B13",
    "num": 13,
    "phase": "phase1",
    "date": "16 Jan 2027",
    "day": "Sat",
    "subject": "Maths",
    "title": "Maths — Chapter Test 3",
    "syllabus": "Ch 11–15 · Geometry + Mensuration + Statistics & Probability: Constructions; Areas Related to Circles; Surface Areas & Volumes; Statistics; Probability",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "durationMin": 90,
    "durationLabel": "1.5 Hours",
    "status": "LOCKED"
  },
  {
    "id": "B14",
    "num": 14,
    "phase": "phase1",
    "date": "18 Jan 2027",
    "day": "Mon",
    "subject": "Science",
    "title": "Science — Chapter Test 3",
    "syllabus": "Physics · Ch 10–14 + Environment · Ch 15–16: Light; Human Eye; Electricity; Magnetic Effects; Sources of Energy; Our Environment; Sustainable Management of Natural Resources",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "durationMin": 90,
    "durationLabel": "1.5 Hours",
    "status": "LOCKED"
  },
  {
    "id": "B15",
    "num": 15,
    "phase": "phase1",
    "date": "19 Jan 2027",
    "day": "Tue",
    "subject": "SST",
    "title": "SST — Chapter Test 3",
    "syllabus": "Political Science · Ch 1–7 (Power Sharing se Challenges to Democracy tak) + Economics · Ch 1–7 (Economy & Its Development se Consumer Awareness tak)",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "durationMin": 90,
    "durationLabel": "1.5 Hours",
    "status": "LOCKED",
    "holidayAfter": "20 – 22 Jan 2027 (Wed – Fri) — BSEB Practical / Internal Assessment (No Test)"
  },
  {
    "id": "B16",
    "num": 16,
    "phase": "phase2",
    "date": "23 Jan 2027",
    "day": "Sat",
    "subject": "Hindi",
    "title": "Hindi — Half-Syllabus",
    "syllabus": "Half 1: Godhuli Gadya (Prose) Ch 1–12 + Apathit Gadyansh + Vyakaran",
    "marks": 50,
    "objMarks": 25,
    "subjMarks": 25,
    "durationMin": 120,
    "durationLabel": "2 Hours",
    "status": "LOCKED"
  },
  {
    "id": "B17",
    "num": 17,
    "phase": "phase2",
    "date": "25 Jan 2027",
    "day": "Mon",
    "subject": "Optional",
    "title": "Sanskrit / Urdu — Half-Syllabus",
    "syllabus": "Sanskrit: Piyusham Paath 1–7 + Apathit + Vyakaran | Urdu: Darakhshan Nasr + Qawaid + Ghair Mutalea Shuda Ibarat",
    "marks": 50,
    "objMarks": 25,
    "subjMarks": 25,
    "durationMin": 120,
    "durationLabel": "2 Hours",
    "status": "LOCKED",
    "holidayAfter": "26 Jan 2027 (Tue) — Republic Day Holiday (No Test)"
  },
  {
    "id": "B18",
    "num": 18,
    "phase": "phase2",
    "date": "27 Jan 2027",
    "day": "Wed",
    "subject": "Maths",
    "title": "Maths — Half-Syllabus",
    "syllabus": "Half 1 · Ch 1–8: Real Numbers se Coordinate Geometry tak (Number System, Algebra, Trigonometry, Coordinate Geometry)",
    "marks": 50,
    "objMarks": 25,
    "subjMarks": 25,
    "durationMin": 120,
    "durationLabel": "2 Hours",
    "status": "LOCKED"
  },
  {
    "id": "B19",
    "num": 19,
    "phase": "phase2",
    "date": "28 Jan 2027",
    "day": "Thu",
    "subject": "SST",
    "title": "SST — Half-Syllabus",
    "syllabus": "Half 1: Full History (Ch 1–8) + Full Political Science (Ch 1–7)",
    "marks": 50,
    "objMarks": 25,
    "subjMarks": 25,
    "durationMin": 120,
    "durationLabel": "2 Hours",
    "status": "LOCKED"
  },
  {
    "id": "B20",
    "num": 20,
    "phase": "phase2",
    "date": "29 Jan 2027",
    "day": "Fri",
    "subject": "Science",
    "title": "Science — Half-Syllabus",
    "syllabus": "Half 1 · Ch 1–9: Full Chemistry (Ch 1–5) + Full Biology (Ch 6–9)",
    "marks": 50,
    "objMarks": 25,
    "subjMarks": 25,
    "durationMin": 120,
    "durationLabel": "2 Hours",
    "status": "LOCKED"
  },
  {
    "id": "B21",
    "num": 21,
    "phase": "phase2",
    "date": "30 Jan 2027",
    "day": "Sat",
    "subject": "English",
    "title": "English — Half-Syllabus",
    "syllabus": "Half 1: Panorama Prose Ch 1–8 + Grammar + Unseen Passages",
    "marks": 50,
    "objMarks": 25,
    "subjMarks": 25,
    "durationMin": 120,
    "durationLabel": "2 Hours",
    "status": "LOCKED"
  },
  {
    "id": "B22",
    "num": 22,
    "phase": "phase3",
    "date": "1 Feb 2027",
    "day": "Mon",
    "subject": "Hindi",
    "title": "Hindi — Full Mock 1",
    "syllabus": "Full Syllabus · BSEB board-pattern paper (Godhuli, Varnika, Vyakaran, Rachna, Apathit)",
    "marks": 100,
    "objMarks": 50,
    "subjMarks": 50,
    "durationMin": 195,
    "durationLabel": "3 hr 15 min",
    "status": "LOCKED"
  },
  {
    "id": "B23",
    "num": 23,
    "phase": "phase3",
    "date": "2 Feb 2027",
    "day": "Tue",
    "subject": "Maths",
    "title": "Maths — Full Mock 1",
    "syllabus": "Full Syllabus · Ch 1–15 · BSEB board-pattern paper (50% Objective + 50% Subjective)",
    "marks": 100,
    "objMarks": 50,
    "subjMarks": 50,
    "durationMin": 195,
    "durationLabel": "3 hr 15 min",
    "status": "LOCKED"
  },
  {
    "id": "B24",
    "num": 24,
    "phase": "phase3",
    "date": "3 Feb 2027",
    "day": "Wed",
    "subject": "SST",
    "title": "SST — Full Mock 1",
    "syllabus": "Full Syllabus · History, Geography, Political Science, Economics, Disaster Management + Map Study",
    "marks": 80,
    "objMarks": 40,
    "subjMarks": 40,
    "durationMin": 165,
    "durationLabel": "2 hr 45 min",
    "status": "LOCKED"
  },
  {
    "id": "B25",
    "num": 25,
    "phase": "phase3",
    "date": "4 Feb 2027",
    "day": "Thu",
    "subject": "Science",
    "title": "Science — Full Mock 1",
    "syllabus": "Full Syllabus · Ch 1–16 · Physics, Chemistry, Biology + Environment",
    "marks": 80,
    "objMarks": 40,
    "subjMarks": 40,
    "durationMin": 165,
    "durationLabel": "2 hr 45 min",
    "status": "LOCKED"
  },
  {
    "id": "B26",
    "num": 26,
    "phase": "phase3",
    "date": "5 Feb 2027",
    "day": "Fri",
    "subject": "English",
    "title": "English — Full Mock 1",
    "syllabus": "Full Syllabus · Panorama Prose, Poetry, Supplementary Reader, Grammar, Writing",
    "marks": 100,
    "objMarks": 50,
    "subjMarks": 50,
    "durationMin": 195,
    "durationLabel": "3 hr 15 min",
    "status": "LOCKED"
  },
  {
    "id": "B27",
    "num": 27,
    "phase": "phase3",
    "date": "6 Feb 2027",
    "day": "Sat",
    "subject": "Hindi",
    "title": "Hindi — Full Mock 2",
    "syllabus": "Full Syllabus · Naya BSEB board-pattern paper (final mock, board exam se 11 din pehle)",
    "marks": 100,
    "objMarks": 50,
    "subjMarks": 50,
    "durationMin": 195,
    "durationLabel": "3 hr 15 min",
    "status": "LOCKED"
  },
  {
    "id": "B28",
    "num": 28,
    "phase": "phase3",
    "date": "8 Feb 2027",
    "day": "Mon",
    "subject": "Optional",
    "title": "Sanskrit / Urdu — Full Mock",
    "syllabus": "Full Syllabus · Sanskrit / Urdu ka BSEB board-pattern paper (final mock)",
    "marks": 100,
    "objMarks": 50,
    "subjMarks": 50,
    "durationMin": 195,
    "durationLabel": "3 hr 15 min",
    "status": "LOCKED"
  },
  {
    "id": "B29",
    "num": 29,
    "phase": "phase3",
    "date": "9 Feb 2027",
    "day": "Tue",
    "subject": "Maths",
    "title": "Maths — Full Mock 2",
    "syllabus": "Full Syllabus · Ch 1–15 · Naya BSEB board-pattern paper (final mock)",
    "marks": 100,
    "objMarks": 50,
    "subjMarks": 50,
    "durationMin": 195,
    "durationLabel": "3 hr 15 min",
    "status": "LOCKED"
  },
  {
    "id": "B30",
    "num": 30,
    "phase": "phase3",
    "date": "10 Feb 2027",
    "day": "Wed",
    "subject": "SST",
    "title": "SST — Full Mock 2",
    "syllabus": "Full Syllabus · Naya BSEB board-pattern paper + Map Study (final mock)",
    "marks": 80,
    "objMarks": 40,
    "subjMarks": 40,
    "durationMin": 165,
    "durationLabel": "2 hr 45 min",
    "status": "LOCKED"
  },
  {
    "id": "B31",
    "num": 31,
    "phase": "phase3",
    "date": "11 Feb 2027",
    "day": "Thu",
    "subject": "Science",
    "title": "Science — Full Mock 2",
    "syllabus": "Full Syllabus · Ch 1–16 · Naya BSEB board-pattern paper (final mock)",
    "marks": 80,
    "objMarks": 40,
    "subjMarks": 40,
    "durationMin": 165,
    "durationLabel": "2 hr 45 min",
    "status": "LOCKED"
  },
  {
    "id": "B32",
    "num": 32,
    "phase": "phase3",
    "date": "12 Feb 2027",
    "day": "Fri",
    "subject": "English",
    "title": "English — Full Mock 2",
    "syllabus": "Full Syllabus · Naya BSEB board-pattern paper (final mock)",
    "marks": 100,
    "objMarks": 50,
    "subjMarks": 50,
    "durationMin": 195,
    "durationLabel": "3 hr 15 min",
    "status": "LOCKED"
  }
];

  // Date lock (Sir, 31 Dec 2026): each test opens only from 00:00 IST on its own date.
  (function () {
    var M = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
    var ist = new Date(Date.now() + 5.5 * 3600 * 1000);
    var today = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate());
    TESTS.forEach(function (t) {
      var p = String(t.date || "").trim().split(/\s+/);
      var d = Date.UTC(parseInt(p[2], 10), M[p[1]], parseInt(p[0], 10));
      if (isNaN(d)) return;
      t.status = d > today ? "LOCKED" : "LIVE";
    });
  })();


  const TEST_CONTENT = {
  "B01": {
    "lang": "devanagari",
    "passage": {
      "title": "अपठित गद्यांश (खंड-ब प्रश्न 1 के लिए)",
      "text": "समय संसार की सबसे अमूल्य निधि है। खोया हुआ धन परिश्रम से पुनः अर्जित किया जा सकता है, किंतु बीता हुआ एक क्षण भी किसी मूल्य पर वापस नहीं लाया जा सकता। जो विद्यार्थी समय का सदुपयोग करते हैं और नियमित अध्ययन की आदत डालते हैं, वे जीवन में निश्चित रूप से सफलता प्राप्त करते हैं। आलस्य मनुष्य का सबसे बड़ा शत्रु है, जो उसे अपने लक्ष्य से भटकाता है। अतः प्रत्येक छात्र को अपना दैनिक समय-सारणी बनाकर अनुशासन के साथ आगे बढ़ना चाहिए।"
    },
    "objective": [
      {
        "q": "'श्रम विभाजन और जाति प्रथा' पाठ के लेखक कौन हैं?",
        "opts": [
          "महात्मा गांधी",
          "डॉ. भीमराव अंबेडकर",
          "हजारी प्रसाद द्विवेदी",
          "रामविलास शर्मा"
        ],
        "ans": 1,
        "exp": "यह पाठ डॉ. भीमराव अंबेडकर के प्रसिद्ध भाषण 'एनिहिलेशन ऑफ कास्ट' का हिंदी रूपांतरण है।"
      },
      {
        "q": "भीमराव अंबेडकर का जन्म किस राज्य में हुआ था?",
        "opts": [
          "बिहार",
          "महाराष्ट्र",
          "मध्य प्रदेश",
          "उत्तर प्रदेश"
        ],
        "ans": 2,
        "exp": "डॉ. अंबेडकर का जन्म 14 अप्रैल 1891 को महू, मध्य प्रदेश में हुआ था।"
      },
      {
        "q": "'विष के दाँत' कहानी के रचयिता कौन हैं?",
        "opts": [
          "अमरकांत",
          "नलिन विलोचन शर्मा",
          "विनोद कुमार शुक्ल",
          "यतीन्द्र मिश्र"
        ],
        "ans": 1,
        "exp": "'विष के दाँत' नलिन विलोचन शर्मा की प्रसिद्ध मनोवैज्ञानिक कहानी है।"
      },
      {
        "q": "सेन साहब के बेटे खोखा (कासू) के कितने दाँत मदन ने तोड़े थे?",
        "opts": [
          "एक",
          "दो",
          "तीन",
          "चार"
        ],
        "ans": 1,
        "exp": "लट्टू खेलने के झगड़े में मदन ने कासू के दो दाँत तोड़ दिए थे।"
      },
      {
        "q": "'भारत से हम क्या सीखें' पाठ की साहित्यिक विधा क्या है?",
        "opts": [
          "कहानी",
          "निबंध",
          "भाषण",
          "साक्षात्कार"
        ],
        "ans": 2,
        "exp": "यह मैक्स मूलर द्वारा नवआगंतुक ब्रिटिश अधिकारियों को दिया गया भाषण है।"
      },
      {
        "q": "स्वामी विवेकानंद ने किसे 'वेदांतियों का वेदांती' कहा है?",
        "opts": [
          "दयानंद सरस्वती को",
          "मैक्स मूलर को",
          "रवीन्द्रनाथ टैगोर को",
          "अरविंद घोष को"
        ],
        "ans": 1,
        "exp": "स्वामी विवेकानंद ने मैक्स मूलर के भारतीय दर्शन ज्ञान से प्रभावित होकर उन्हें 'वेदांतियों का वेदांती' कहा।"
      },
      {
        "q": "'नाखून क्यों बढ़ते हैं' किस प्रकार का निबंध है?",
        "opts": [
          "विचारात्मक",
          "ललित निबंध",
          "भावात्मक",
          "वर्णनात्मक"
        ],
        "ans": 1,
        "exp": "हजारी प्रसाद द्विवेदी द्वारा रचित 'नाखून क्यों बढ़ते हैं' एक प्रसिद्ध ललित निबंध है।"
      },
      {
        "q": "लेखक के अनुसार नाखून किसके प्रतीक हैं?",
        "opts": [
          "मनुष्यता के",
          "पाशवी वृत्ति (पशुता) के",
          "अहिंसा के",
          "बुद्धिमत्ता के"
        ],
        "ans": 1,
        "exp": "नाखूनों का बढ़ना मनुष्य की प्राचीन पाशवी वृत्ति का प्रतीक है, जबकि उन्हें काटना मनुष्यता का।"
      },
      {
        "q": "'नागरी लिपि' पाठ के लेखक कौन हैं?",
        "opts": [
          "गुणाकर मुले",
          "अशोक वाजपेयी",
          "रामविलास शर्मा",
          "अमरकांत"
        ],
        "ans": 0,
        "exp": "'नागरी लिपि' गुणाकर मुले की पुस्तक 'भारतीय लिपियों की कहानी' से लिया गया है।"
      },
      {
        "q": "हिंदी तथा इसकी विविध बोलियाँ किस लिपि में लिखी जाती हैं?",
        "opts": [
          "ब्राह्मी",
          "खरोष्ठी",
          "देवनागरी",
          "गुरुमुखी"
        ],
        "ans": 2,
        "exp": "हिंदी, संस्कृत, मराठी और नेपाली देवनागरी लिपि में लिखी जाती हैं।"
      },
      {
        "q": "'बहादुर' कहानी में बहादुर का पूरा नाम क्या था?",
        "opts": [
          "राम बहादुर",
          "दिल बहादुर",
          "वीर बहादुर",
          "शेर बहादुर"
        ],
        "ans": 1,
        "exp": "बहादुर का पूरा नाम दिल बहादुर था, लेकिन लेखक की पत्नी निर्मला ने 'दिल' शब्द हटा दिया।"
      },
      {
        "q": "बहादुर कहाँ से भागकर लेखक के घर आया था?",
        "opts": [
          "भूटान",
          "नेपाल",
          "बंगाल",
          "असम"
        ],
        "ans": 1,
        "exp": "दिल बहादुर नेपाल का रहने वाला था और माँ की मार से दुखी होकर भाग आया था।"
      },
      {
        "q": "'परंपरा का मूल्यांकन' निबंध के लेखक कौन हैं?",
        "opts": [
          "रामविलास शर्मा",
          "हजारी प्रसाद द्विवेदी",
          "गुणाकर मुले",
          "नलिन विलोचन शर्मा"
        ],
        "ans": 0,
        "exp": "डॉ. रामविलास शर्मा हिंदी के प्रसिद्ध प्रगतिशील आलोचक हैं।"
      },
      {
        "q": "पंडित बिरजू महाराज का संबंध किस शास्त्रीय नृत्य से है?",
        "opts": [
          "भरतनाट्यम",
          "कथकली",
          "कथक",
          "ओडिसी"
        ],
        "ans": 2,
        "exp": "पं. बिरजू महाराज लखनऊ घराने के विश्वप्रसिद्ध कथक नर्तक थे।"
      },
      {
        "q": "'आविन्यों' किस देश में स्थित एक पुराना शहर है?",
        "opts": [
          "इटली",
          "दक्षिण फ्रांस",
          "जर्मनी",
          "स्पेन"
        ],
        "ans": 1,
        "exp": "आविन्यों दक्षिण फ्रांस में रोन नदी के किनारे बसा एक प्राचीन सांस्कृतिक नगर है।"
      },
      {
        "q": "'मछली' कहानी के लेखक कौन हैं?",
        "opts": [
          "अमरकांत",
          "विनोद कुमार शुक्ल",
          "अशोक वाजपेयी",
          "यतीन्द्र मिश्र"
        ],
        "ans": 1,
        "exp": "'मछली' विनोद कुमार शुक्ल के कहानी संग्रह 'महाविद्यालय' से ली गई है।"
      },
      {
        "q": "पिताजी ने बाजार से कितनी मछलियाँ खरीदी थीं?",
        "opts": [
          "दो",
          "तीन",
          "चार",
          "पाँच"
        ],
        "ans": 1,
        "exp": "पिताजी ने बाजार से तीन मछलियाँ खरीदी थीं, जिनमें से एक मर चुकी थी।"
      },
      {
        "q": "'नौबतखाने में इबादत' पाठ किस महान कलाकार के जीवन पर आधारित है?",
        "opts": [
          "पं. रविशंकर",
          "उस्ताद बिस्मिल्लाह खाँ",
          "जाकिर हुसैन",
          "भीमसेन जोशी"
        ],
        "ans": 1,
        "exp": "यह व्यक्तिचित्र यतीन्द्र मिश्र ने शहनाई के जादूगर भारत रत्न उस्ताद बिस्मिल्लाह खाँ पर लिखा है।"
      },
      {
        "q": "उस्ताद बिस्मिल्लाह खाँ का जन्म बिहार के किस स्थान पर हुआ था?",
        "opts": [
          "पटना",
          "गया",
          "डुमराँव",
          "मुजफ्फरपुर"
        ],
        "ans": 2,
        "exp": "बिस्मिल्लाह खाँ का जन्म बिहार के बक्सर जिले के डुमराँव में हुआ था।"
      },
      {
        "q": "'शिक्षा और संस्कृति' पाठ के लेखक महात्मा गांधी के अनुसार बढ़िया शिक्षा क्या है?",
        "opts": [
          "केवल किताबी ज्ञान",
          "अहिंसक प्रतिरोध",
          "अंग्रेजी भाषा का ज्ञान",
          "उच्च वेतन की नौकरी"
        ],
        "ans": 1,
        "exp": "गांधीजी के अनुसार 'अहिंसक प्रतिरोध' ही सबसे उदात्त और बढ़िया शिक्षा है।"
      }
    ],
    "subjective": [
      {
        "q": "ऊपर दिए गए अपठित गद्यांश को ध्यानपूर्वक पढ़कर निम्नलिखित प्रश्नों के उत्तर दें: (क) संसार की सबसे अमूल्य निधि क्या है? (ख) मनुष्य का सबसे बड़ा शत्रु क्या है? (ग) इस गद्यांश का एक उपयुक्त शीर्षक लिखें।",
        "marks": 5,
        "type": "Unseen Passage",
        "modelAnswer": "(क) समय संसार की सबसे अमूल्य निधि है (1.5 अंक)। (ख) आलस्य मनुष्य का सबसे बड़ा शत्रु है जो उसे लक्ष्य से भटकाता है (2 अंक)। (ग) उपयुक्त शीर्षक: 'समय का महत्व' या 'समय का सदुपयोग' (1.5 अंक)।"
      },
      {
        "q": "डॉ. भीमराव अंबेडकर जाति प्रथा को श्रम विभाजन का स्वाभाविक रूप क्यों नहीं मानते?",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "क्योंकि जाति प्रथा मनुष्य की रुचि और क्षमता पर आधारित नहीं है, बल्कि जन्म के आधार पर पेशा थोपती है और बेरोजगारी को बढ़ावा देती है। (मुख्य बिंदु: जन्म-आधारित पेशा + रुचि की उपेक्षा = 2 अंक)"
      },
      {
        "q": "कासू और मदन के बीच झगड़े का क्या कारण था?",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "मदन गली के लड़कों के साथ लट्टू नचा रहा था। कासू ने भी लट्टू खेलना चाहा, लेकिन मदन ने उसे खेलने से मना कर दिया और इसी बात पर दोनों में झगड़ा हो गया।"
      },
      {
        "q": "लेखक हजारी प्रसाद द्विवेदी ने नाखूनों के बढ़ने को मनुष्य की किस वृत्ति का प्रतीक माना है?",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "लेखक ने नाखूनों के बढ़ने को मनुष्य की पाशवी वृत्ति (पशुता) और संघर्ष-प्रवृत्ति का प्रतीक माना है, जबकि उन्हें काटना संयम और मनुष्यता का प्रतीक है।"
      },
      {
        "q": "बहादुर अपने घर से क्यों भाग गया था?",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "बहादुर ने अपनी माँ की प्यारी भैंस को बहुत पीटा था। इस पर माँ ने भी उसे डंडे से बहुत मारा, जिससे आहत होकर वह घर से भाग गया।"
      },
      {
        "q": "बिस्मिल्लाह खाँ को शहनाई की मंगलध्वनि का नायक क्यों कहा जाता है?",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "शहनाई मांगलिक अवसरों पर बजाया जाने वाला वाद्य है और उस्ताद बिस्मिल्लाह खाँ ने अपनी साधना से इसे विश्व मंच पर सर्वोच्च सम्मान दिलाया, इसलिए उन्हें मंगलध्वनि का नायक कहा जाता है।"
      },
      {
        "q": "महात्मा गांधी के अनुसार शिक्षा का वास्तविक उद्देश्य क्या होना चाहिए? 'शिक्षा और संस्कृति' पाठ के आधार पर स्पष्ट करें।",
        "marks": 5,
        "type": "Long Answer",
        "modelAnswer": "मुख्य बिंदु (5 अंक): (1) शिक्षा का उद्देश्य केवल अक्षर-ज्ञान नहीं बल्कि चरित्र निर्माण है। (2) शरीर, बुद्धि और आत्मा का संतुलित विकास। (3) स्वावलंबन व हस्तकौशल (दस्तकारी) की शिक्षा। (4) साहस, बल, सदाचार और अहिंसक प्रतिरोध का विकास। (5) अपनी संस्कृति को समझते हुए अन्य संस्कृतियों के अच्छे गुण अपनाना।"
      }
    ]
  },
  "B02": {
    "objective": [
      {
        "q": "What is the HCF of 96 and 404?",
        "opts": [
          "2",
          "4",
          "8",
          "12"
        ],
        "ans": 1,
        "exp": "96 = 2⁵ × 3 and 404 = 2² × 101. Common factor = 2² = 4."
      },
      {
        "q": "Which of the following is an irrational number?",
        "opts": [
          "√16",
          "√(9/25)",
          "√3",
          "0.375"
        ],
        "ans": 2,
        "exp": "3 is not a perfect square, so √3 is irrational."
      },
      {
        "q": "If HCF(26, 91) = 13, then LCM(26, 91) is:",
        "opts": [
          "182",
          "91",
          "26",
          "364"
        ],
        "ans": 0,
        "exp": "LCM = (26 × 91) / 13 = 2 × 91 = 182."
      },
      {
        "q": "The decimal expansion of 17 / 8 is:",
        "opts": [
          "Terminating",
          "Non-terminating repeating",
          "Non-terminating non-repeating",
          "None of these"
        ],
        "ans": 0,
        "exp": "Denominator 8 = 2³, which is of the form 2ⁿ5ᵐ, so it is terminating (2.125)."
      },
      {
        "q": "The degree of the polynomial 5x³ − 4x² + 7x − 1 is:",
        "opts": [
          "1",
          "2",
          "3",
          "5"
        ],
        "ans": 2,
        "exp": "Highest power of x is 3."
      },
      {
        "q": "If α and β are the zeroes of polynomial x² − 5x + 6, then α + β equals:",
        "opts": [
          "−5",
          "5",
          "6",
          "−6"
        ],
        "ans": 1,
        "exp": "Sum of zeroes α + β = −b/a = −(−5)/1 = 5."
      },
      {
        "q": "The product of the zeroes of 2x² − 7x + 3 is:",
        "opts": [
          "7/2",
          "−7/2",
          "3/2",
          "−3/2"
        ],
        "ans": 2,
        "exp": "Product of zeroes αβ = c/a = 3/2."
      },
      {
        "q": "A quadratic polynomial whose sum of zeroes is 4 and product of zeroes is 1 is:",
        "opts": [
          "x² + 4x + 1",
          "x² − 4x + 1",
          "x² − x + 4",
          "x² + x − 4"
        ],
        "ans": 1,
        "exp": "p(x) = x² − (sum)x + (product) = x² − 4x + 1."
      },
      {
        "q": "If the pair of linear equations a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 has a unique solution, then:",
        "opts": [
          "a₁/a₂ = b₁/b₂ = c₁/c₂",
          "a₁/a₂ = b₁/b₂ ≠ c₁/c₂",
          "a₁/a₂ ≠ b₁/b₂",
          "a₁/a₂ = c₁/c₂"
        ],
        "ans": 2,
        "exp": "Intersecting lines (unique solution) occur when a₁/a₂ ≠ b₁/b₂."
      },
      {
        "q": "The solution of x + y = 14 and x − y = 4 is:",
        "opts": [
          "x = 9, y = 5",
          "x = 5, y = 9",
          "x = 10, y = 4",
          "x = 8, y = 6"
        ],
        "ans": 0,
        "exp": "Adding both gives 2x = 18 ⇒ x = 9, and y = 14 − 9 = 5."
      },
      {
        "q": "For what value of k do the lines 3x − y = 8 and 6x − ky = 16 represent coincident lines?",
        "opts": [
          "1",
          "2",
          "−2",
          "4"
        ],
        "ans": 1,
        "exp": "For coincident lines, 3/6 = (−1)/(−k) = 8/16 ⇒ 1/2 = 1/k ⇒ k = 2."
      },
      {
        "q": "The pair of equations 2x + 3y = 5 and 4x + 6y = 15 has:",
        "opts": [
          "Unique solution",
          "Infinitely many solutions",
          "No solution",
          "Two solutions"
        ],
        "ans": 2,
        "exp": "2/4 = 3/6 = 1/2 ≠ 5/15 (1/3). Parallel lines ⇒ No solution."
      },
      {
        "q": "The discriminant (D) of the quadratic equation 3x² − 2x + 1/3 = 0 is:",
        "opts": [
          "4",
          "0",
          "−4",
          "1"
        ],
        "ans": 1,
        "exp": "D = b² − 4ac = (−2)² − 4(3)(1/3) = 4 − 4 = 0."
      },
      {
        "q": "If the roots of quadratic equation x² + kx + 9 = 0 are real and equal, then k equals:",
        "opts": [
          "±3",
          "±6",
          "±9",
          "0"
        ],
        "ans": 1,
        "exp": "D = k² − 4(1)(9) = 0 ⇒ k² = 36 ⇒ k = ±6."
      },
      {
        "q": "The roots of the quadratic equation x² − 9 = 0 are:",
        "opts": [
          "3, 3",
          "−3, −3",
          "3, −3",
          "9, −9"
        ],
        "ans": 2,
        "exp": "x² = 9 ⇒ x = ±3."
      },
      {
        "q": "Which of the following is NOT a quadratic equation?",
        "opts": [
          "x² + 3x = 0",
          "(x − 1)² = 2x + 3",
          "x(x + 1) + 8 = (x + 2)(x − 2)",
          "2x² − 5 = x"
        ],
        "ans": 2,
        "exp": "x² + x + 8 = x² − 4 ⇒ x + 12 = 0, which is linear (x² cancels)."
      },
      {
        "q": "The common difference of the AP: 3, 1, −1, −3, … is:",
        "opts": [
          "2",
          "−2",
          "4",
          "−4"
        ],
        "ans": 1,
        "exp": "d = a₂ − a₁ = 1 − 3 = −2."
      },
      {
        "q": "The 10th term of the AP: 2, 7, 12, … is:",
        "opts": [
          "42",
          "45",
          "47",
          "52"
        ],
        "ans": 2,
        "exp": "a₁₀ = a + 9d = 2 + 9(5) = 2 + 45 = 47."
      },
      {
        "q": "Which term of the AP: 3, 8, 13, 18, … is 78?",
        "opts": [
          "15th",
          "16th",
          "17th",
          "18th"
        ],
        "ans": 1,
        "exp": "3 + (n − 1)5 = 78 ⇒ (n − 1)5 = 75 ⇒ n − 1 = 15 ⇒ n = 16."
      },
      {
        "q": "The sum of the first 10 natural numbers (1 + 2 + … + 10) is:",
        "opts": [
          "45",
          "50",
          "55",
          "60"
        ],
        "ans": 2,
        "exp": "Sₙ = n(n + 1)/2 = 10 × 11 / 2 = 55."
      }
    ],
    "subjective": [
      {
        "q": "Use Euclid's division algorithm to find the HCF of 135 and 225.",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "225 = 135 × 1 + 90 (0.5m); 135 = 90 × 1 + 45 (0.5m); 90 = 45 × 2 + 0 (0.5m). Since remainder is 0, HCF(135, 225) = 45 (0.5m)."
      },
      {
        "q": "Find the zeroes of the quadratic polynomial x² + 7x + 10 and verify the relationship between the zeroes and the coefficients.",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "x² + 7x + 10 = (x + 2)(x + 5) ⇒ zeroes are −2 and −5 (1m). Sum = −2 + (−5) = −7 = −b/a; Product = (−2)(−5) = 10 = c/a (1m)."
      },
      {
        "q": "Solve the pair of linear equations by substitution or elimination: 3x + 4y = 10 and 2x − 2y = 2.",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "Multiply 2nd eq by 2: 4x − 4y = 4. Add to 1st eq: 7x = 14 ⇒ x = 2 (1m). Substitute x = 2 in 2(2) − 2y = 2 ⇒ 2y = 2 ⇒ y = 1 (1m)."
      },
      {
        "q": "Find the discriminant of 2x² − 4x + 3 = 0 and hence state the nature of its roots.",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "a = 2, b = −4, c = 3. D = b² − 4ac = (−4)² − 4(2)(3) = 16 − 24 = −8 (1m). Since D < 0, the equation has no real roots (1m)."
      },
      {
        "q": "Find the sum of the first 22 terms of the AP: 8, 3, −2, …",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "a = 8, d = 3 − 8 = −5, n = 22. S₂₂ = (22/2)[2(8) + (22 − 1)(−5)] = 11[16 − 105] = 11 × (−89) = −979 (2m)."
      },
      {
        "q": "Prove that √5 is an irrational number.",
        "marks": 5,
        "type": "Long Answer",
        "modelAnswer": "Assume √5 = p/q where p, q are coprime integers, q ≠ 0 (1m). Squaring: 5q² = p² ⇒ 5 divides p² ⇒ 5 divides p (1.5m). Put p = 5m ⇒ 5q² = 25m² ⇒ q² = 5m² ⇒ 5 divides q (1.5m). Thus 5 is a common factor of p and q, contradicting coprimality. Hence √5 is irrational (1m)."
      },
      {
        "q": "The sum of the 4th and 8th terms of an AP is 24 and the sum of the 6th and 10th terms is 44. Find the first three terms of the AP.",
        "marks": 5,
        "type": "Long Answer",
        "modelAnswer": "a₄ + a₈ = (a + 3d) + (a + 7d) = 2a + 10d = 24 ⇒ a + 5d = 12 …(i) (1.5m). a₆ + a₁₀ = (a + 5d) + (a + 9d) = 2a + 14d = 44 ⇒ a + 7d = 22 …(ii) (1.5m). Subtracting (i) from (ii): 2d = 10 ⇒ d = 5 (1m). From (i): a = 12 − 25 = −13. First three terms: −13, −8, −3 (1m)."
      }
    ]
  },
  "B03": {
    "passage": {
      "title": "Unseen Passage (for Section B, Q1)",
      "text": "Trees are among nature's greatest gifts to humanity. They purify the air by absorbing carbon dioxide and releasing oxygen, which is essential for all living beings. Their roots hold the soil firmly together and prevent floods and soil erosion. Trees also provide shade, fruits, timber, and shelter to countless birds and animals. In recent decades, rapid urbanisation and deforestation have disturbed ecological balance and increased global temperatures. Planting and protecting trees is therefore the collective duty of every citizen."
    },
    "objective": [
      {
        "q": "Who is the author of 'The Pace for Living'?",
        "opts": [
          "Leo Tolstoy",
          "R. C. Hutchinson",
          "Joan Lexau",
          "Satyajit Ray"
        ],
        "ans": 1,
        "exp": "'The Pace for Living' is an essay by British novelist R. C. Hutchinson."
      },
      {
        "q": "In 'The Pace for Living', the chief character of the play the author saw in Dublin was an elderly:",
        "opts": [
          "Doctor",
          "Corn-merchant",
          "Teacher",
          "Postman"
        ],
        "ans": 1,
        "exp": "The play was about an elderly corn-merchant in a small Irish country town."
      },
      {
        "q": "In 'Me and the Ecology Bit', what work does Jim do on Saturdays and Sundays?",
        "opts": [
          "Gardening",
          "Paper route (delivering newspapers)",
          "Washing cars",
          "Selling milk"
        ],
        "ans": 1,
        "exp": "Jim runs a paper route and tries to preach ecology to his neighbours."
      },
      {
        "q": "In 'Me and the Ecology Bit', Mr. Williams was burning:",
        "opts": [
          "Plastic",
          "Leaves",
          "Old books",
          "Wood"
        ],
        "ans": 1,
        "exp": "Jim asked Mr. Williams not to burn leaves because it is bad for air and ecology."
      },
      {
        "q": "'Gillu' was written by which famous Hindi poetess and writer?",
        "opts": [
          "Subhadra Kumari Chauhan",
          "Mahadevi Verma",
          "Mannu Bhandari",
          "Amrita Pritam"
        ],
        "ans": 1,
        "exp": "Mahadevi Verma wrote the touching memoir 'Gillu'."
      },
      {
        "q": "What was Gillu's favourite food?",
        "opts": [
          "Banana",
          "Kaju (cashew nut)",
          "Bread",
          "Apple"
        ],
        "ans": 1,
        "exp": "Gillu loved kaju (cashew nuts); if not given for several days, he would stop eating other things."
      },
      {
        "q": "Where was Gillu buried after his death?",
        "opts": [
          "Under the mango tree",
          "Under the Sonjuhi creeper",
          "Near the main gate",
          "In the rose garden"
        ],
        "ans": 1,
        "exp": "Gillu was laid to rest beneath the Sonjuhi creeper he loved most."
      },
      {
        "q": "According to Satyajit Ray in 'What is Wrong with Indian Films', the raw material of cinema is:",
        "opts": [
          "Music",
          "Life itself",
          "Expensive sets",
          "Foreign actors"
        ],
        "ans": 1,
        "exp": "Satyajit Ray wrote that the raw material of the cinema is life itself."
      },
      {
        "q": "Who delivered the 'Acceptance Speech' on behalf of Aung San Suu Kyi in Oslo in 1991?",
        "opts": [
          "Her husband",
          "Her son Alexander Aris",
          "Her father",
          "Her sister"
        ],
        "ans": 1,
        "exp": "Because Aung San Suu Kyi was under house arrest, her son Alexander Aris received the Nobel Peace Prize."
      },
      {
        "q": "Toni Morrison, author of 'Once Upon a Time', received the Nobel Prize in Literature in:",
        "opts": [
          "1990",
          "1991",
          "1993",
          "1995"
        ],
        "ans": 2,
        "exp": "Toni Morrison won the Nobel Prize in Literature in 1993."
      },
      {
        "q": "In 'Once Upon a Time', the old blind woman was visited by young people holding a:",
        "opts": [
          "Flower",
          "Bird",
          "Book",
          "Lamp"
        ],
        "ans": 1,
        "exp": "They asked her whether the bird in their hands was living or dead."
      },
      {
        "q": "'The Unity of Indian Culture' is adapted from a lecture delivered by:",
        "opts": [
          "Mahatma Gandhi",
          "Humayun Kabir",
          "Jawaharlal Nehru",
          "Dr. Radhakrishnan"
        ],
        "ans": 1,
        "exp": "Humayun Kabir delivered this lecture at Baroda University."
      },
      {
        "q": "Who are the two little girls in Leo Tolstoy's 'Little Girls Wiser Than Men'?",
        "opts": [
          "Sita and Geeta",
          "Malasha and Akoulya",
          "Anna and Maria",
          "Clara and Lucy"
        ],
        "ans": 1,
        "exp": "Malasha (younger) and Akoulya (older) were playing near a puddle on Easter."
      },
      {
        "q": "Choose the correct tense: 'She ____ to school every day.'",
        "opts": [
          "go",
          "goes",
          "going",
          "gone"
        ],
        "ans": 1,
        "exp": "Simple Present tense with singular third-person subject 'She' takes 'goes'."
      },
      {
        "q": "Choose the correct tense: 'It ____ since morning.'",
        "opts": [
          "is raining",
          "rained",
          "has been raining",
          "rains"
        ],
        "ans": 2,
        "exp": "'Since morning' indicates Present Perfect Continuous tense: 'has been raining'."
      },
      {
        "q": "Choose the correct Passive Voice of: 'Ram writes a letter.'",
        "opts": [
          "A letter was written by Ram.",
          "A letter is written by Ram.",
          "A letter is being written by Ram.",
          "A letter has been written by Ram."
        ],
        "ans": 1,
        "exp": "Simple Present Active (V1/V5) becomes 'is/am/are + V3' in Passive Voice."
      },
      {
        "q": "Choose the correct Passive Voice of: 'He broke the glass.'",
        "opts": [
          "The glass is broken by him.",
          "The glass was broken by him.",
          "The glass had been broken by him.",
          "The glass will be broken by him."
        ],
        "ans": 1,
        "exp": "Simple Past Active (V2) becomes 'was/were + V3' in Passive Voice."
      },
      {
        "q": "Choose the correct Indirect Speech of: He said, \"I am busy.\"",
        "opts": [
          "He said that he is busy.",
          "He said that he was busy.",
          "He said that I was busy.",
          "He says that he was busy."
        ],
        "ans": 1,
        "exp": "Reporting verb 'said' is in past tense, so 'am' changes to 'was' and 'I' to 'he'."
      },
      {
        "q": "Choose the correct Indirect Speech of: She said to me, \"Where do you live?\"",
        "opts": [
          "She asked me where I lived.",
          "She asked me where did I live.",
          "She told me where I live.",
          "She asked me that where I lived."
        ],
        "ans": 0,
        "exp": "Interrogative wh-question changes to 'asked + wh-word + subject + past verb'."
      },
      {
        "q": "Choose the correct Active Voice of: 'The match was won by India.'",
        "opts": [
          "India wins the match.",
          "India won the match.",
          "India has won the match.",
          "India is winning the match."
        ],
        "ans": 1,
        "exp": "'was won' is Simple Past Passive → Simple Past Active is 'India won the match.'"
      }
    ],
    "subjective": [
      {
        "q": "Read the Unseen Passage above carefully and answer: (a) How do trees purify the air? (b) How do tree roots help prevent floods? (c) What has disturbed the ecological balance in recent decades?",
        "marks": 5,
        "type": "Unseen Passage",
        "modelAnswer": "(a) Trees purify the air by absorbing carbon dioxide and releasing oxygen (1.5m). (b) Their roots hold the soil firmly together, preventing floods and soil erosion (1.5m). (c) Rapid urbanisation and deforestation have disturbed ecological balance and increased global temperatures (2m)."
      },
      {
        "q": "Why does the author call himself a 'slow thinker' in 'The Pace for Living'?",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "Because his mind cannot keep up with the rapid pace of modern life and fast-moving cinema scenes; he often thinks of the right reply only after the moment has passed."
      },
      {
        "q": "How did Mahadevi Verma rescue and nurse Gillu?",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "She rescued the tiny wounded baby squirrel from two crows, gently wiped the blood, applied penicillin ointment, and fed him drops of milk using a thin cotton wick."
      },
      {
        "q": "What are two major weaknesses of Indian films pointed out by Satyajit Ray?",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "(1) Blind imitation of Hollywood stories and glossy sets instead of authentic Indian life. (2) Excessive reliance on melodrama, songs, and technical tricks rather than honest storytelling."
      },
      {
        "q": "Why did Akoulya's grandmother say that the little girls were wiser than the grown-up men?",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "While the adults kept quarrelling angrily over a small splash of muddy water, Malasha and Akoulya quickly forgot their anger and started playing happily together again."
      },
      {
        "q": "Change as directed: (a) Change into Passive Voice: 'The teacher praised the student.' (b) Change into Indirect Speech: 'Mohan said to Sohan, \"I will help you.\"'",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "(a) The student was praised by the teacher. (1m) (b) Mohan told Sohan that he would help him. (1m)"
      },
      {
        "q": "According to Humayun Kabir in 'The Unity of Indian Culture', what makes Indian culture unique and enduring compared to ancient civilizations like Greece and Rome?",
        "marks": 5,
        "type": "Long Answer",
        "modelAnswer": "Key points (5m): (1) Remarkable continuity and vitality across thousands of years. (2) Spirit of toleration, synthesis, and assimilation — welcoming Aryans, Sakas, Hunas, and others into one composite culture. (3) Unity in diversity across languages, religions, and customs. (4) Ability to adapt and renew itself without losing its core identity."
      }
    ]
  },
  "B04": {
    "objective": [
      {
        "q": "The reaction Fe₂O₃ + 2Al → Al₂O₃ + 2Fe is an example of a:",
        "opts": [
          "Combination reaction",
          "Double displacement reaction",
          "Decomposition reaction",
          "Displacement reaction"
        ],
        "ans": 3,
        "exp": "More reactive Aluminium (Al) displaces Iron (Fe) from Fe₂O₃."
      },
      {
        "q": "What happens when dilute hydrochloric acid is added to iron filings?",
        "opts": [
          "Hydrogen gas and iron(II) chloride are produced",
          "Chlorine gas and iron hydroxide are produced",
          "No reaction takes place",
          "Iron salt and water are produced"
        ],
        "ans": 0,
        "exp": "Fe + 2HCl → FeCl₂ + H₂↑."
      },
      {
        "q": "Which gas is flushed in chips packets to prevent rancidity (oxidation of oils/fats)?",
        "opts": [
          "Oxygen",
          "Nitrogen",
          "Carbon dioxide",
          "Hydrogen"
        ],
        "ans": 1,
        "exp": "Inert Nitrogen gas prevents oxidation of fats and oils in chips."
      },
      {
        "q": "Respiration is considered an exothermic reaction because:",
        "opts": [
          "Heat is absorbed",
          "Energy is released during breakdown of glucose",
          "Oxygen is released",
          "Water is decomposed"
        ],
        "ans": 1,
        "exp": "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy."
      },
      {
        "q": "A solution turns red litmus blue. Its pH is likely to be:",
        "opts": [
          "1",
          "4",
          "5",
          "10"
        ],
        "ans": 3,
        "exp": "Bases turn red litmus blue and have pH > 7."
      },
      {
        "q": "The chemical formula of Plaster of Paris is:",
        "opts": [
          "CaSO₄·2H₂O",
          "CaSO₄·½H₂O",
          "CaOCl₂",
          "Na₂CO₃·10H₂O"
        ],
        "ans": 1,
        "exp": "Plaster of Paris is calcium sulphate hemihydrate (CaSO₄·½H₂O), made by heating gypsum at 373 K."
      },
      {
        "q": "Which acid is present in bee sting / nettle leaf sting?",
        "opts": [
          "Citric acid",
          "Acetic acid",
          "Methanoic (Formic) acid",
          "Tartaric acid"
        ],
        "ans": 2,
        "exp": "Methanoic acid (HCOOH) causes burning pain; baking soda relieves it."
      },
      {
        "q": "The pH of pure neutral water at 25°C is:",
        "opts": [
          "0",
          "5",
          "7",
          "14"
        ],
        "ans": 2,
        "exp": "Neutral solutions have pH = 7."
      },
      {
        "q": "Which metal is liquid at room temperature?",
        "opts": [
          "Sodium",
          "Mercury",
          "Gallium",
          "Aluminium"
        ],
        "ans": 1,
        "exp": "Mercury (Hg) is the only metal that is liquid at room temperature."
      },
      {
        "q": "Which non-metal is a good conductor of electricity?",
        "opts": [
          "Sulphur",
          "Diamond",
          "Graphite",
          "Phosphorus"
        ],
        "ans": 2,
        "exp": "Graphite (an allotrope of carbon) has free delocalised electrons and conducts electricity."
      },
      {
        "q": "Which of the following is an amphoteric oxide (reacts with both acids and bases)?",
        "opts": [
          "Na₂O",
          "Al₂O₃",
          "CaO",
          "K₂O"
        ],
        "ans": 1,
        "exp": "Al₂O₃ and ZnO are amphoteric oxides."
      },
      {
        "q": "Aqua regia (Royal Water), which can dissolve gold, is a freshly prepared mixture of conc. HCl and conc. HNO₃ in the ratio:",
        "opts": [
          "1 : 3",
          "3 : 1",
          "2 : 1",
          "1 : 1"
        ],
        "ans": 1,
        "exp": "Aqua regia is 3 parts conc. HCl : 1 part conc. HNO₃."
      },
      {
        "q": "The general formula of alkanes is:",
        "opts": [
          "CₙH₂ₙ",
          "CₙH₂ₙ₊₂",
          "CₙH₂ₙ₋₂",
          "CₙH₂ₙ₊₁OH"
        ],
        "ans": 1,
        "exp": "Alkanes (saturated hydrocarbons) have general formula CₙH₂ₙ₊₂."
      },
      {
        "q": "Ethane (C₂H₆) has how many covalent bonds?",
        "opts": [
          "6 covalent bonds",
          "7 covalent bonds",
          "8 covalent bonds",
          "9 covalent bonds"
        ],
        "ans": 1,
        "exp": "1 C–C bond + 6 C–H bonds = 7 covalent bonds."
      },
      {
        "q": "The functional group —CHO represents:",
        "opts": [
          "Alcohol",
          "Aldehyde",
          "Ketone",
          "Carboxylic acid"
        ],
        "ans": 1,
        "exp": "—CHO is the aldehyde functional group (e.g., ethanal CH₃CHO)."
      },
      {
        "q": "Which hydrocarbon undergoes addition reactions with hydrogen in presence of Ni catalyst?",
        "opts": [
          "Methane (CH₄)",
          "Ethane (C₂H₆)",
          "Ethene (C₂H₄)",
          "Propane (C₃H₈)"
        ],
        "ans": 2,
        "exp": "Unsaturated hydrocarbons (alkenes/alkynes like ethene) undergo addition reactions."
      },
      {
        "q": "The Modern Periodic Law (proposed by Henry Moseley) states that properties of elements are a periodic function of their:",
        "opts": [
          "Atomic mass",
          "Atomic number",
          "Number of neutrons",
          "Density"
        ],
        "ans": 1,
        "exp": "Modern Periodic Table is arranged in increasing order of atomic number (Z)."
      },
      {
        "q": "How many vertical columns (groups) and horizontal rows (periods) are there in the Modern Periodic Table?",
        "opts": [
          "7 groups, 18 periods",
          "18 groups, 7 periods",
          "8 groups, 7 periods",
          "16 groups, 8 periods"
        ],
        "ans": 1,
        "exp": "The Modern Periodic Table has 18 groups and 7 periods."
      },
      {
        "q": "Elements of Group 18 (He, Ne, Ar, Kr, Xe, Rn) are known as:",
        "opts": [
          "Alkali metals",
          "Halogens",
          "Noble (inert) gases",
          "Alkaline earth metals"
        ],
        "ans": 2,
        "exp": "Group 18 elements have completely filled valence shells and are called noble gases."
      },
      {
        "q": "On moving from left to right across a period in the Modern Periodic Table, the atomic radius generally:",
        "opts": [
          "Increases",
          "Decreases",
          "Remains constant",
          "First increases then decreases"
        ],
        "ans": 1,
        "exp": "Increasing nuclear charge pulls valence electrons closer to the nucleus, so atomic size decreases."
      }
    ],
    "subjective": [
      {
        "q": "Why should a magnesium ribbon be cleaned before burning in air? Write the balanced chemical equation for burning magnesium in air.",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "Magnesium forms a protective layer of magnesium oxide (MgO) on its surface on exposure to air, which hinders burning; cleaning removes it (1m). Equation: 2Mg + O₂ → 2MgO (1m)."
      },
      {
        "q": "Write two uses each of Baking Soda (NaHCO₃) and Bleaching Powder (CaOCl₂).",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "Baking soda: (1) Making baking powder for soft cakes/bread, (2) As an antacid / in soda-acid fire extinguishers (1m). Bleaching powder: (1) Disinfecting drinking water, (2) Bleaching cotton and linen in textile industry (1m)."
      },
      {
        "q": "Differentiate between Roasting and Calcination of ores with one chemical equation each.",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "Roasting: Heating sulphide ore strongly in presence of excess air — 2ZnS + 3O₂ → 2ZnO + 2SO₂ (1m). Calcination: Heating carbonate ore strongly in limited/absence of air — ZnCO₃ → ZnO + CO₂ (1m)."
      },
      {
        "q": "What is a homologous series? Write the first two members of the alcohol homologous series.",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "A series of carbon compounds with the same functional group where successive members differ by a —CH₂— unit (14 u) (1m). Alcohols: Methanol (CH₃OH) and Ethanol (C₂H₅OH) (1m)."
      },
      {
        "q": "State two limitations of Mendeleev's Periodic Table that were resolved in the Modern Periodic Table.",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "(1) Position of isotopes: isotopes have same atomic number so they occupy one position (1m). (2) Anomalous pairs like Co and Ni (ordered by atomic number instead of atomic mass) (1m)."
      },
      {
        "q": "Explain the cleansing action of soap with a neat labelled diagram of a micelle. Why do soaps not form lather easily in hard water?",
        "marks": 5,
        "type": "Long Answer",
        "modelAnswer": "Key points (5m): (1) Soap molecule has hydrophilic ionic head (water-loving) and hydrophobic hydrocarbon tail (oil-loving) (1.5m). (2) In water, tails attach to oily dirt and heads face water, forming spherical clusters called micelles that wash dirt away (1.5m). (3) Neat labelled diagram of micelle (1m). (4) In hard water, Ca²⁺ and Mg²⁺ ions react with soap to form insoluble scum instead of lather (1m)."
      },
      {
        "q": "Define oxidation and reduction in terms of oxygen/hydrogen and electrons. Identify the substance oxidised, substance reduced, oxidising agent, and reducing agent in: CuO + H₂ → Cu + H₂O.",
        "marks": 5,
        "type": "Long Answer",
        "modelAnswer": "Key points (5m): (1) Oxidation = gain of O / loss of H / loss of electrons; Reduction = loss of O / gain of H / gain of electrons (2m). (2) In CuO + H₂ → Cu + H₂O: Substance oxidised = H₂ (0.75m); Substance reduced = CuO (0.75m); Oxidising agent = CuO (0.75m); Reducing agent = H₂ (0.75m)."
      }
    ]
  },
  "B05": {
    "objective": [
      {
        "q": "Who hosted the Congress of Vienna in 1815?",
        "opts": [
          "Napoleon Bonaparte",
          "Duke Metternich",
          "Otto von Bismarck",
          "Giuseppe Mazzini"
        ],
        "ans": 1,
        "exp": "Austrian Chancellor Duke Metternich hosted the Vienna Congress (1815)."
      },
      {
        "q": "Who adopted the policy of 'Blood and Iron' for the unification of Germany?",
        "opts": [
          "Mazzini",
          "Garibaldi",
          "Otto von Bismarck",
          "Count Cavour"
        ],
        "ans": 2,
        "exp": "Bismarck united Germany through the policy of Blood and Iron."
      },
      {
        "q": "Garibaldi was by profession a:",
        "opts": [
          "Soldier",
          "Farmer",
          "Sailor (Navik)",
          "Landlord"
        ],
        "ans": 2,
        "exp": "Giuseppe Garibaldi was a sailor before leading the Red Shirts in Italian unification."
      },
      {
        "q": "Who wrote 'Das Kapital' (1867), often called the Bible of Socialists?",
        "opts": [
          "Vladimir Lenin",
          "Karl Marx",
          "Friedrich Engels",
          "Stalin"
        ],
        "ans": 1,
        "exp": "Karl Marx published Das Kapital in 1867."
      },
      {
        "q": "When did the Bolshevik Revolution (October/November Revolution) take place in Russia?",
        "opts": [
          "February 1917",
          "November 1917",
          "April 1918",
          "July 1905"
        ],
        "ans": 1,
        "exp": "The Bolshevik Revolution led by Lenin occurred in November 1917 (Oct 25 Old Style)."
      },
      {
        "q": "When did Lenin introduce the New Economic Policy (NEP) in Russia?",
        "opts": [
          "1917",
          "1921",
          "1924",
          "1928"
        ],
        "ans": 1,
        "exp": "Lenin introduced the New Economic Policy (NEP) in 1921."
      },
      {
        "q": "Which countries were included in the region known as 'Indo-China'?",
        "opts": [
          "India, China, Nepal",
          "Vietnam, Laos, Cambodia",
          "China, Vietnam, Thailand",
          "Burma, Laos, India"
        ],
        "ans": 1,
        "exp": "French Indo-China comprised Vietnam, Laos, and Cambodia."
      },
      {
        "q": "Where is the famous temple of Angkor Wat located?",
        "opts": [
          "Vietnam",
          "Laos",
          "Cambodia",
          "Thailand"
        ],
        "ans": 2,
        "exp": "Angkor Wat is in Cambodia, built by King Suryavarman II in the 12th century."
      },
      {
        "q": "On which date did the Jallianwala Bagh Massacre take place in Amritsar?",
        "opts": [
          "13 April 1919",
          "14 April 1919",
          "15 April 1919",
          "16 April 1919"
        ],
        "ans": 0,
        "exp": "General Dyer ordered firing on a peaceful gathering at Jallianwala Bagh on 13 April 1919."
      },
      {
        "q": "Where did Mahatma Gandhi launch his first Satyagraha in India in 1917?",
        "opts": [
          "Kheda",
          "Ahmedabad",
          "Champaran (Bihar)",
          "Bardoli"
        ],
        "ans": 2,
        "exp": "Gandhiji led the Champaran Satyagraha in Bihar in 1917 for indigo farmers."
      },
      {
        "q": "When did the Rampa Rebellion take place?",
        "opts": [
          "1916",
          "1917",
          "1918",
          "1919"
        ],
        "ans": 0,
        "exp": "The Rampa Rebellion in Andhra began in 1916 (later led by Alluri Sitarama Raju)."
      },
      {
        "q": "Who invented the 'Safety Lamp' for coal miners?",
        "opts": [
          "James Hargreaves",
          "Humphry Davy",
          "Richard Arkwright",
          "James Watt"
        ],
        "ans": 1,
        "exp": "Humphry Davy invented the miner's safety lamp in 1815."
      },
      {
        "q": "In which year did Jamshedji Tata establish the Tata Iron and Steel Company (TISCO) at Sakchi?",
        "opts": [
          "1854",
          "1907",
          "1915",
          "1923"
        ],
        "ans": 1,
        "exp": "TISCO was established in 1907 at Sakchi (Jamshedpur)."
      },
      {
        "q": "When was the All India Trade Union Congress (AITUC) founded?",
        "opts": [
          "1918",
          "1920",
          "1925",
          "1929"
        ],
        "ans": 1,
        "exp": "AITUC was established in Bombay in 1920 with Lala Lajpat Rai as its first president."
      },
      {
        "q": "Why was Golghar built in Patna in 1786?",
        "opts": [
          "For military barracks",
          "For grain storage (to prevent famine)",
          "For a royal palace",
          "For tax collection"
        ],
        "ans": 1,
        "exp": "Captain John Garstin built Golghar in 1786 as a granary after the 1770 famine."
      },
      {
        "q": "Who gave the concept of the 'Garden City'?",
        "opts": [
          "Ebenezer Howard",
          "Baron Haussmann",
          "William Hornby",
          "Charles Booth"
        ],
        "ans": 0,
        "exp": "Ebenezer Howard proposed the Garden City plan to decongest industrial cities."
      },
      {
        "q": "From which country did the ancient Silk Route originate?",
        "opts": [
          "India",
          "China",
          "Egypt",
          "Persia"
        ],
        "ans": 1,
        "exp": "The ancient Silk Route started from China and connected Asia with Europe and Africa."
      },
      {
        "q": "In which year did the Bretton Woods Conference take place?",
        "opts": [
          "1944",
          "1945",
          "1947",
          "1950"
        ],
        "ans": 0,
        "exp": "The Bretton Woods Conference (1944) led to the creation of the IMF and World Bank."
      },
      {
        "q": "Who invented the modern printing press with movable type in Germany?",
        "opts": [
          "Martin Luther",
          "Johannes Gutenberg",
          "Marco Polo",
          "Erasmus"
        ],
        "ans": 1,
        "exp": "Johannes Gutenberg invented the printing press in Mainz, Germany (1440s) and first printed the Bible."
      },
      {
        "q": "Which Viceroy passed the Vernacular Press Act in 1878 to curb Indian-language newspapers?",
        "opts": [
          "Lord Ripon",
          "Lord Lytton",
          "Lord Curzon",
          "Lord Dalhousie"
        ],
        "ans": 1,
        "exp": "Lord Lytton enacted the Vernacular Press Act in 1878 (later repealed by Lord Ripon in 1882)."
      }
    ],
    "subjective": [
      {
        "q": "What was the role of Giuseppe Mazzini in the unification of Italy?",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "Mazzini founded 'Young Italy' (1831) and 'Young Europe' (1834) to spread nationalist consciousness among Italian youth and inspire the dream of a unified Italian republic."
      },
      {
        "q": "What was 'Bloody Sunday' (1905) in Russian history?",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "On 9 January 1905 (22 Jan New Style), peaceful workers led by Father Gapon marched to the Tsar's Winter Palace in St. Petersburg demanding bread and rights; the Tsar's troops fired on them, killing hundreds."
      },
      {
        "q": "What was the Ho Chi Minh Trail and why was it important in the Vietnam War?",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "It was a network of footpaths and roads running from North Vietnam through Laos and Cambodia into South Vietnam, used to transport troops and supplies despite heavy US bombing."
      },
      {
        "q": "Why did Mahatma Gandhi withdraw the Non-Cooperation Movement in February 1922?",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "Because of the Chauri Chaura incident (Gorakhpur, UP) where an angry mob set a police station on fire, killing 22 policemen; Gandhiji felt the movement had turned violent."
      },
      {
        "q": "Who were 'Girmitiya Mazdoor' (Indentured Labourers) from Bihar?",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "Labourers recruited under fixed-term agreements ('girmit') mainly from western Bihar (Bhojpur, Shahabad, Saran) and eastern UP to work on sugarcane plantations in Fiji, Mauritius, Trinidad, and Guyana."
      },
      {
        "q": "How did the printing press contribute to the growth of Indian nationalism?",
        "marks": 2,
        "type": "Short Answer",
        "modelAnswer": "Newspapers like Samvad Kaumudi, Kesari, and Young India exposed British exploitation, spread democratic ideas, united people across regions, and mobilised masses for freedom struggles."
      },
      {
        "q": "Explain the causes and results of the Russian Revolution of 1917.",
        "marks": 4,
        "type": "Long Answer",
        "modelAnswer": "Causes (2m): Autocratic rule of Tsar Nicholas II, miserable condition of peasants and factory workers, defeat in Russo-Japanese War & World War I, spread of Marxist ideas. Results (2m): End of Tsarist autocracy, establishment of the world's first socialist state (USSR) under Lenin, land redistributed to peasants, nationalisation of banks and industries."
      },
      {
        "q": "Describe the role of Mahatma Gandhi in the Indian National Movement (Champaran, Non-Cooperation, and Civil Disobedience Movements).",
        "marks": 4,
        "type": "Long Answer",
        "modelAnswer": "Key points (4m): (1) Champaran Satyagraha (1917) ended Tinkathia indigo system in Bihar (1m). (2) Non-Cooperation Movement (1920–22) introduced boycott of foreign goods, schools, courts and promoted Swadeshi (1m). (3) Civil Disobedience & Dandi March (1930) broke the unjust Salt Law and united every section of India (1m). (4) Truth and non-violence (Satyagraha) turned freedom struggle into a mass movement (1m)."
      }
    ]
  },
  "B06": {
    "tracks": {
      "sanskrit": {
        "label": "Sanskrit (संस्कृत)",
        "lang": "devanagari",
        "objective": [
          {
            "q": "'मङ्गलम्' पाठ में कुल कितने मन्त्र संकलित हैं?",
            "opts": [
              "चार",
              "पाँच",
              "छह",
              "सात"
            ],
            "ans": 1,
            "exp": "'मङ्गलम्' पाठ में उपनिषदों से कुल पाँच मन्त्र संकलित हैं।"
          },
          {
            "q": "'सत्यमेव जयते' किस उपनिषद् का मूल मन्त्र है?",
            "opts": [
              "ईशावास्योपनिषद्",
              "कठोपनिषद्",
              "मुण्डकोपनिषद्",
              "श्वेताश्वतरोपनिषद्"
            ],
            "ans": 2,
            "exp": "'सत्यमेव जयते नानृतम्' मुण्डकोपनिषद् से लिया गया है।"
          },
          {
            "q": "पाटलिपुत्र किस नदी के किनारे बसा हुआ है?",
            "opts": [
              "यमुना",
              "गंगा",
              "सोन",
              "गण्डक"
            ],
            "ans": 1,
            "exp": "पाटलिपुत्र (पटना) गंगा नदी के दक्षिणी तट पर स्थित है।"
          },
          {
            "q": "'कुट्टनीमताख्य' काव्य के कवि कौन हैं?",
            "opts": [
              "राजशेखर",
              "दामोदरगुप्त",
              "कालिदास",
              "विशाखदत्त"
            ],
            "ans": 1,
            "exp": "दामोदरगुप्त ने 'कुट्टनीमताख्य' काव्य में पाटलिपुत्र की महिमा का वर्णन किया है।"
          },
          {
            "q": "कौमुदी महोत्सव किस शासनकाल में अत्यंत प्रचलित था?",
            "opts": [
              "मौर्यकाल में",
              "गुप्तकाल में",
              "मुगलकाल में",
              "अंग्रेजकाल में"
            ],
            "ans": 1,
            "exp": "गुप्तवंश शासनकाल में शरद ऋतु में कौमुदी महोत्सव बड़े धूमधाम से मनाया जाता था।"
          },
          {
            "q": "सिखों के दसवें गुरु गोविन्द सिंह का जन्मस्थान कहाँ है?",
            "opts": [
              "अमृतसर",
              "पाटलिपुत्र (पटना)",
              "वाराणसी",
              "लुधियाना"
            ],
            "ans": 1,
            "exp": "गुरु गोविन्द सिंह का जन्म पटना साहिब (पाटलिपुत्र) में हुआ था।"
          },
          {
            "q": "'अलसकथा' पाठ किस ग्रन्थ से संकलित है?",
            "opts": [
              "पंचतंत्र",
              "पुरुषपरीक्षा",
              "हितोपदेश",
              "महाभारत"
            ],
            "ans": 1,
            "exp": "'अलसकथा' मैथिल कवि विद्यापति रचित 'पुरुषपरीक्षा' से ली गई है।"
          },
          {
            "q": "मिथिला के मन्त्री कौन थे जो आलसियों को दान-भोजन देते थे?",
            "opts": [
              "बुद्धिवीर",
              "कर्मवीर",
              "वीरेश्वर",
              "धर्मवीर"
            ],
            "ans": 2,
            "exp": "मिथिला के मन्त्री वीरेश्वर स्वभाव से दानशील और कारुणिक थे।"
          },
          {
            "q": "अलसशाला में आग लगने पर कितने वास्तविक आलसी नहीं भागे?",
            "opts": [
              "दो",
              "तीन",
              "चार",
              "पाँच"
            ],
            "ans": 2,
            "exp": "चार वास्तविक आलसी आग लगने पर भी लेटे रहे और आपस में बातचीत करते रहे।"
          },
          {
            "q": "दण्डी ने किसे 'सर्वशुक्ला सरस्वती' कहा है?",
            "opts": [
              "गार्गी को",
              "मैत्रेयी को",
              "विजयाङ्का को",
              "शीलाभट्टारिका को"
            ],
            "ans": 2,
            "exp": "आचार्य दण्डी ने श्यामवर्णा विजयाङ्का को 'सर्वशुक्ला सरस्वती' कहा है।"
          },
          {
            "q": "आधुनिक संस्कृत लेखिकाओं में सबसे प्रसिद्ध कौन हैं?",
            "opts": [
              "पण्डिता क्षमाराव",
              "मिथिलेश कुमारी मिश्र",
              "गङ्गादेवी",
              "तिरुमलाम्बा"
            ],
            "ans": 0,
            "exp": "पण्डिता क्षमाराव ने 'शङ्करचरितम्', 'सत्याग्रहगीता' आदि अनेक प्रसिद्ध ग्रन्थ लिखे।"
          },
          {
            "q": "'भारतमहिमा' पाठ का प्रथम पद्य किस पुराण से संकलित है?",
            "opts": [
              "भागवत पुराण",
              "विष्णु पुराण",
              "अग्नि पुराण",
              "गरुड़ पुराण"
            ],
            "ans": 1,
            "exp": "प्रथम श्लोक 'गायन्ति देवाः किल गीतकानि...' विष्णु पुराण से लिया गया है।"
          },
          {
            "q": "भारतीय संस्कृति में कुल कितने संस्कार हैं?",
            "opts": [
              "बारह (12)",
              "चौदह (14)",
              "सोलह (16)",
              "अठारह (18)"
            ],
            "ans": 2,
            "exp": "भारतीय जीवन दर्शन में कुल 16 संस्कार हैं, जिन्हें 5 श्रेणियों में बाँटा गया है।"
          },
          {
            "q": "अक्षरारम्भ किस प्रकार का संस्कार है?",
            "opts": [
              "जन्मपूर्व",
              "शैशव",
              "शिक्षा संस्कार",
              "विवाह संस्कार"
            ],
            "ans": 2,
            "exp": "अक्षरारम्भ, उपनयन, वेदारम्भ, केशान्त और समावर्तन — ये 5 शिक्षा संस्कार हैं।"
          },
          {
            "q": "'नीतिश्लोकाः' पाठ महाभारत के किस पर्व से संकलित है?",
            "opts": [
              "आदिपर्व",
              "उद्योगपर्व",
              "भीष्मपर्व",
              "शान्तिपर्व"
            ],
            "ans": 1,
            "exp": "विदुरनीति महाभारत के उद्योगपर्व (अध्याय 33–40) का अंश है।"
          },
          {
            "q": "विदुरनीति के अनुसार नरक के कितने द्वार हैं?",
            "opts": [
              "दो",
              "तीन (काम, क्रोध, लोभ)",
              "चार",
              "छह"
            ],
            "ans": 1,
            "exp": "काम, क्रोध और लोभ — ये तीन नरक के द्वार हैं जो आत्मा का नाश करते हैं।"
          },
          {
            "q": "'हिमालयः' का सही सन्धि-विच्छेद क्या है?",
            "opts": [
              "हिमा + लयः",
              "हिम + आलयः",
              "हिम् + आलयः",
              "हिम + लयः"
            ],
            "ans": 1,
            "exp": "हिम + आलयः = हिमालयः (दीर्घ स्वर सन्धि: अ + आ = आ)।"
          },
          {
            "q": "'देव + इन्द्रः' की सन्धि से कौन-सा शब्द बनता है?",
            "opts": [
              "देवेन्द्रः",
              "देविन्द्रः",
              "देवैन्द्रः",
              "देवान्द्रः"
            ],
            "ans": 0,
            "exp": "अ + इ = ए (गुण स्वर सन्धि) ⇒ देवेन्द्रः।"
          },
          {
            "q": "'प्रतिदिनम्' में कौन-सा समास है?",
            "opts": [
              "तत्पुरुष",
              "अव्ययीभाव",
              "द्वन्द्व",
              "बहुव्रीहि"
            ],
            "ans": 1,
            "exp": "प्रथम पद अव्यय 'प्रति' होने के कारण 'प्रतिदिनम्' अव्ययीभाव समास है।"
          },
          {
            "q": "'पीताम्बरः' (पीतम् अम्बरं यस्य सः — विष्णुः) में कौन-सा समास है?",
            "opts": [
              "द्विगु",
              "द्वन्द्व",
              "बहुव्रीहि",
              "अव्ययीभाव"
            ],
            "ans": 2,
            "exp": "अन्य पद (विष्णु) प्रधान होने के कारण यहाँ बहुव्रीहि समास है।"
          }
        ],
        "subjective": [
          {
            "q": "'मङ्गलम्' पाठ के आधार पर आत्मा के स्वरूप का वर्णन करें।",
            "marks": 2,
            "type": "Short Answer",
            "modelAnswer": "कठोपनिषद् के अनुसार आत्मा जीव के हृदय रूपी गुफा में स्थित है। यह अणु से भी सूक्ष्म और महान् से भी महान् है।"
          },
          {
            "q": "भगवान बुद्ध ने पाटलिग्राम के विषय में क्या भविष्यवाणी की थी?",
            "marks": 2,
            "type": "Short Answer",
            "modelAnswer": "भगवान बुद्ध ने कहा था कि यह ग्राम भविष्य में महानगर बनेगा, किन्तु कलह, अग्निदाह और जलपूर (बाढ़) के भय से सदा पीड़ित रहेगा।"
          },
          {
            "q": "अलसशाला के कर्मचारियों ने आलसियों की परीक्षा क्यों और कैसे ली?",
            "marks": 2,
            "type": "Short Answer",
            "modelAnswer": "धूर्त लोग भी बनावटी आलसी बनकर मुफ्त भोजन करने लगे थे। वास्तविक आलसियों की पहचान के लिए कर्मचारियों ने अलसशाला में आग लगा दी; धूर्त भाग गए और चार सच्चे आलसी वहीं रह गए।"
          },
          {
            "q": "भारतीय संस्कार कितने हैं और उन्हें किन पाँच भागों में बाँटा गया है?",
            "marks": 2,
            "type": "Short Answer",
            "modelAnswer": "कुल 16 संस्कार हैं: (1) जन्मपूर्व (3), (2) शैशव (6), (3) शिक्षा (5), (4) विवाह (1), तथा (5) मरणोपरान्त/अन्त्येष्टि (1)।"
          },
          {
            "q": "सन्धि-विच्छेद करें तथा समास का नाम लिखें: (क) विद्यालयः, (ख) राजपुत्रः।",
            "marks": 2,
            "type": "Short Answer",
            "modelAnswer": "(क) विद्या + आलयः (दीर्घ स्वर सन्धि) (1 अंक)। (ख) राज्ञः पुत्रः — षष्ठी तत्पुरुष समास (1 अंक)।"
          },
          {
            "q": "'नीतिश्लोकाः' पाठ के आधार पर पण्डित किसे कहा गया है? मनुष्य को किन छह दोषों का त्याग कर देना चाहिए?",
            "marks": 5,
            "type": "Long Answer",
            "modelAnswer": "मुख्य बिंदु (5 अंक): (1) जिसके कार्य को शीत, उष्ण, भय, अनुराग, समृद्धि या असमृद्धि बाधित न करे, वही पण्डित है (2 अंक)। (2) ऐश्वर्य चाहने वाले मनुष्य को निद्रा, तन्द्रा, भय, क्रोध, आलस्य और दीर्घसूत्रता — इन छह दोषों का त्याग कर देना चाहिए (3 अंक)।"
          },
          {
            "q": "संस्कृत में अनुवाद करें (किन्हीं पाँच वाक्यों का): (1) गंगा हिमालय से निकलती है। (2) पटना बिहार की राजधानी है। (3) छात्र पुस्तक पढ़ते हैं। (4) सत्य की हमेशा जीत होती है। (5) मैं विद्यालय जाता हूँ।",
            "marks": 5,
            "type": "Long Answer",
            "modelAnswer": "(1) गङ्गा हिमालयात् प्रभवति (निःसरति)। (2) पाटलिपुत्रं बिहारस्य राजधानी अस्ति। (3) छात्राः पुस्तकं पठन्ति। (4) सत्यस्य सदा जयः भवति (सत्यमेव जयते)। (5) अहं विद्यालयं गच्छामि। (प्रत्येक सही अनुवाद = 1 अंक)"
          }
        ]
      },
      "urdu": {
        "label": "Urdu (اردو)",
        "lang": "urdu",
        "objective": [
          {
            "q": "نصاب میں شامل 'حمدِ خدائے عزّوجل' کے شاعر کون ہیں؟",
            "opts": [
              "غالب",
              "شبنم کمالی",
              "اقبال",
              "چکبست"
            ],
            "ans": 1,
            "exp": "حمدِ خدائے عزّوجل کے شاعر شبنم کمالی ہیں (پیدائش 1938ء، سیتامڑھی، بہار)۔"
          },
          {
            "q": "افسانہ 'بھابھی جان' کس کی تخلیق ہے؟",
            "opts": [
              "سہیل عظیم آبادی",
              "قمر جہاں",
              "سید محمد محسن",
              "نگار عظیم"
            ],
            "ans": 0,
            "exp": "افسانہ 'بھابھی جان' سہیل عظیم آبادی کا مشہور افسانہ ہے۔"
          },
          {
            "q": "سہیل عظیم آبادی کا اصل نام کیا تھا؟",
            "opts": [
              "سید مجیب الرحمٰن",
              "سید محمد محسن",
              "سید سلیمان ندوی",
              "سید احمد خاں"
            ],
            "ans": 0,
            "exp": "سہیل عظیم آبادی کا اصل نام سید مجیب الرحمٰن تھا۔"
          },
          {
            "q": "افسانہ 'بھابھی جان' کا مرکزی کردار کون ہے؟",
            "opts": [
              "زلیخا",
              "رقیہ بھابھی",
              "شمی",
              "حمیدہ"
            ],
            "ans": 1,
            "exp": "رقیہ بھابھی اس افسانے کا مرکزی کردار ہیں جو کالج میں پڑھاتی تھیں۔"
          },
          {
            "q": "افسانہ 'فرار' کے مصنف کون ہیں؟",
            "opts": [
              "سہیل عظیم آبادی",
              "سید محمد محسن",
              "قمر جہاں",
              "ڈپٹی نذیر احمد"
            ],
            "ans": 1,
            "exp": "ڈاکٹر سید محمد محسن نفسیات کے پروفیسر اور افسانہ 'فرار' کے مصنف ہیں۔"
          },
          {
            "q": "افسانہ 'فرار' کا مرکزی کردار کون ہے؟",
            "opts": [
              "محمود",
              "سراج",
              "عظیم",
              "جاوید"
            ],
            "ans": 0,
            "exp": "محمود افسانہ 'فرار' کا مرکزی کردار ہے۔"
          },
          {
            "q": "'کٹی ہوئی شاخ' کس افسانہ نگار کا افسانہ ہے؟",
            "opts": [
              "نگار عظیم",
              "قمر جہاں",
              "عصمت چغتائی",
              "قرۃ العین حیدر"
            ],
            "ans": 1,
            "exp": "قمر جہاں (سمستی پور، بہار) 'کٹی ہوئی شاخ' کی مصنفہ ہیں۔"
          },
          {
            "q": "افسانہ 'آشیانہ' کی مصنفہ کون ہیں؟",
            "opts": [
              "قمر جہاں",
              "نگار عظیم",
              "شکیلہ اختر",
              "صالحہ عابد حسین"
            ],
            "ans": 1,
            "exp": "نگار عظیم نے افسانہ 'آشیانہ' لکھا جس کے اہم کردار برکت علی صدیقی ہیں۔"
          },
          {
            "q": "عالمی حدت (Global Warming) کس طرح کا مسئلہ ہے؟",
            "opts": [
              "سیاسی",
              "ماحولیاتی (سنگین عالمی مسئلہ)",
              "تجارتی",
              "صرف دیہی"
            ],
            "ans": 1,
            "exp": "عالمی حدت زمین کے درجہ حرارت میں اضافے کا ایک سنگین ماحولیاتی مسئلہ ہے۔"
          },
          {
            "q": "مضمون 'ریا' کے مصنف کون ہیں؟",
            "opts": [
              "شبلی نعمانی",
              "سر سید احمد خاں",
              "الطاف حسین حالی",
              "ابوالکلام آزاد"
            ],
            "ans": 1,
            "exp": "مضمون 'ریا' سر سید احمد خاں کی اصلاحی تحریر ہے۔"
          },
          {
            "q": "'ادب کی پہچان' کے مضمون نگار کون ہیں؟",
            "opts": [
              "ڈاکٹر عبدالمغنی",
              "لطف الرحمٰن",
              "کلیم الدین احمد",
              "آل احمد سرور"
            ],
            "ans": 0,
            "exp": "ڈاکٹر عبدالمغنی اردو کے ممتاز ناقد اور 'ادب کی پہچان' کے مصنف ہیں۔"
          },
          {
            "q": "ہندوستانی آئین کے معمار کسے کہا جاتا ہے؟",
            "opts": [
              "مہاتما گاندھی",
              "ڈاکٹر بھیم راؤ امبیڈکر",
              "جواہر لال نہرو",
              "راجندر پرساد"
            ],
            "ans": 1,
            "exp": "ڈاکٹر بھیم راؤ امبیڈکر ہندوستانی آئین کی مسودہ کمیٹی کے چیئرمین تھے۔"
          },
          {
            "q": "'اردو ڈرامہ نگاری اور آغا حشر' کے مصنف کون ہیں؟",
            "opts": [
              "لطف الرحمٰن",
              "عبدالمغنی",
              "سہیل عظیم آبادی",
              "قمر جہاں"
            ],
            "ans": 0,
            "exp": "پروفیسر لطف الرحمٰن نے 'اردو ڈرامہ نگاری اور آغا حشر' مضمون لکھا۔"
          },
          {
            "q": "آریہ بھٹ نے اپنا تجربہ گاہ (رصدگاہ) بہار کے کس مقام پر قائم کیا تھا؟",
            "opts": [
              "گیا",
              "ترینگنا (پٹنہ کے قریب)",
              "بھاگلپور",
              "مظفرپور"
            ],
            "ans": 1,
            "exp": "آریہ بھٹ نے پٹنہ کے قریب ترینگنا میں اپنی رصدگاہ قائم کی تھی۔"
          },
          {
            "q": "'فہمیدہ اور منجھلی بیٹی حمیدہ کی گفتگو' کس ناول سے ماخوذ ہے؟",
            "opts": [
              "مراۃ العروس",
              "توبۃ النصوح",
              "بنات النعش",
              "امراؤ جان ادا"
            ],
            "ans": 1,
            "exp": "یہ اقتباس ڈپٹی نذیر احمد کے مشہور ناول 'توبۃ النصوح' سے لیا گیا ہے۔"
          },
          {
            "q": "قواعد کی رو سے کسی شخص، جگہ یا چیز کے نام کو کیا کہتے ہیں؟",
            "opts": [
              "فعل",
              "اسم",
              "حرف",
              "ضمیر"
            ],
            "ans": 1,
            "exp": "کسی شخص، چیز یا جگہ کے نام کو اسم (Noun) کہتے ہیں۔"
          },
          {
            "q": "'پٹنہ' اور 'گنگا' اسم کی کون سی قسم ہیں؟",
            "opts": [
              "اسمِ نکرہ",
              "اسمِ معرفہ (خاص)",
              "اسمِ صفت",
              "اسمِ آلہ"
            ],
            "ans": 1,
            "exp": "کسی خاص شخص، جگہ یا چیز کے نام کو اسمِ معرفہ کہتے ہیں۔"
          },
          {
            "q": "وہ کلمہ جس سے کسی کام کا کرنا یا ہونا زمانے کے ساتھ معلوم ہو، کیا کہلاتا ہے؟",
            "opts": [
              "اسم",
              "فعل",
              "حرف",
              "مصدر"
            ],
            "ans": 1,
            "exp": "کسی کام کے کرنے یا ہونے کو فعل (Verb) کہتے ہیں۔"
          },
          {
            "q": "'وہ کل اسکول گیا تھا' — اس جملے میں فعل کا کون سا زمانہ ہے؟",
            "opts": [
              "فعلِ حال",
              "فعلِ ماضی",
              "فعلِ مستقبل",
              "فعلِ امر"
            ],
            "ans": 1,
            "exp": "گزرا ہوا زمانہ فعلِ ماضی کہلاتا ہے۔"
          },
          {
            "q": "'کتاب میز پر رکھی ہے' — اس جملے میں لفظ 'پر' قواعد کی رو سے کیا ہے؟",
            "opts": [
              "اسم",
              "فعل",
              "حرف (حرفِ جار)",
              "صفت"
            ],
            "ans": 2,
            "exp": "'پر'، 'میں'، 'کو'، 'سے' حروفِ جار ہیں جو اسم اور فعل کو آپس میں جوڑتے ہیں۔"
          }
        ],
        "subjective": [
          {
            "q": "رقیہ بھابھی کس شوہر کی بیوی تھیں اور وہ اپنا وقت کیسے گزارتی تھیں؟ (افسانہ 'بھابھی جان')",
            "marks": 2,
            "type": "Short Answer",
            "modelAnswer": "رقیہ بھابھی کے شوہر سیاسی سرگرمیوں کی وجہ سے اکثر جیل میں رہتے تھے۔ وہ کالج میں پڑھاتی تھیں، ٹیوشن کر کے غریب طالبات کی مدد کرتیں اور فارغ وقت میں خطوط لکھتی تھیں۔"
          },
          {
            "q": "عالمی حدت (Global Warming) سے کیا مراد ہے؟ اس کے دو اسباب لکھیں۔",
            "marks": 2,
            "type": "Short Answer",
            "modelAnswer": "زمین کے اوسط درجہ حرارت میں مسلسل اضافے کو عالمی حدت کہتے ہیں (1 نمبر)۔ اسباب: درختوں کی کٹائی اور کاربن ڈائی آکسائیڈ / گرین ہاؤس گیسوں میں اضافہ (1 نمبر)۔"
          },
          {
            "q": "آریہ بھٹ کون تھے اور ان کی سائنسی خدمات کیا تھیں؟",
            "marks": 2,
            "type": "Short Answer",
            "modelAnswer": "آریہ بھٹ قدیم ہندوستان کے عظیم ریاضی داں اور ماہرِ فلکیات تھے۔ انہوں نے صفر (0) کے استعمال، زمین کے اپنے محور پر گھومنے اور سورج و چاند گرہن کی سائنسی توجیہ پیش کی۔"
          },
          {
            "q": "اسمِ معرفہ اور اسمِ نکرہ کی تعریف مع مثال بیان کریں۔",
            "marks": 2,
            "type": "Short Answer",
            "modelAnswer": "اسمِ معرفہ: کسی خاص شخص، جگہ یا چیز کا نام، مثلاً پٹنہ، غالب (1 نمبر)۔ اسمِ نکرہ: کسی عام شخص، جگہ یا چیز کا نام، مثلاً شہر، کتاب (1 نمبر)۔"
          },
          {
            "q": "فعل اور حرف کی تعریف مثالوں کے ساتھ لکھیں۔",
            "marks": 2,
            "type": "Short Answer",
            "modelAnswer": "فعل: وہ کلمہ جس سے کسی کام کا کرنا یا ہونا ظاہر ہو، جیسے پڑھنا، لکھنا (1 نمبر)۔ حرف: وہ کلمہ جو اکیلا معنی نہ دے بلکہ اسم و فعل کو ملائے، جیسے میں، پر، سے (1 نمبر)۔"
          },
          {
            "q": "ڈاکٹر بھیم راؤ امبیڈکر کی حیات اور ہندوستانی آئین کی تشکیل میں ان کے کردار پر روشنی ڈالیں۔",
            "marks": 5,
            "type": "Long Answer",
            "modelAnswer": "اہم نکات (5 نمبر): (1) پیدائش 14 اپریل 1891ء، مہو (مدھیہ پردیش) اور اعلیٰ تعلیم (1.5 نمبر)۔ (2) سماجی مساوات اور دلتوں کے حقوق کی جدوجہد (1.5 نمبر)۔ (3) آئین ساز مسودہ کمیٹی کے چیئرمین کی حیثیت سے جمہوری، مساوی اور سیکولر آئین کی تشکیل (2 نمبر)۔"
          },
          {
            "q": "سر سید احمد خاں کے مضمون 'ریا' کا خلاصہ اپنے الفاظ میں لکھیں۔",
            "marks": 5,
            "type": "Long Answer",
            "modelAnswer": "اہم نکات (5 نمبر): (1) ریا کا مطلب دکھاوا اور منافقت ہے (1 نمبر)۔ (2) ریاکار انسان اندر سے کچھ اور باہر سے کچھ اور ہوتا ہے (1.5 نمبر)۔ (3) جھوٹی تعریف سن کر انسان خود فریبی کا شکار ہو جاتا ہے (1.5 نمبر)۔ (4) سچی اصلاح کے لیے اخلاص اور خود احتسابی ضروری ہے (1 نمبر)۔"
          }
        ]
      }
    }
  }
};

  let activePhase = "phase1";
  let activeSubject = "all";
  let modalTestId = null;
  let runnerState = null;

  function getLocalAttempts() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); }
    catch (e) { return {}; }
  }
  function saveLocalAttempt(passcode, testId, record) {
    const all = getLocalAttempts();
    all[passcode + "::" + testId] = record;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(all)); } catch (e) {}
  }
  function hasLocalAttempt(passcode, testId) {
    const all = getLocalAttempts();
    return Boolean(all[passcode + "::" + testId]);
  }
  function clearDemoAttempts() {
    const all = getLocalAttempts();
    Object.keys(all).forEach(function (k) {
      if (DEMO_PASSCODES.some(function (code) { return k.indexOf(code + "::") === 0; })) {
        delete all[k];
      }
    });
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(all)); } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function subjectClass(subj) {
    if (subj === "Maths") return "subj-maths";
    if (subj === "Science") return "subj-science";
    if (subj === "SST") return "subj-sst";
    if (subj === "Hindi") return "subj-hindi";
    if (subj === "English") return "subj-english";
    return "subj-optional";
  }

  function subjectDisplay(subj) {
    return subj === "Optional" ? "Sanskrit / Urdu" : subj;
  }

  function renderDashboard() {
    const container = document.getElementById("pts-dashboard-body");
    if (!container) return;

    const list = TESTS.filter(function (t) {
      const phaseOk = activePhase === "all" || t.phase === activePhase;
      const subjOk = activeSubject === "all" || t.subject === activeSubject;
      return phaseOk && subjOk;
    });

    if (!list.length) {
      container.innerHTML = '<div class="pts-alert info">No tests match this phase and subject filter. Try selecting "All 32 Tests" or "All Subjects".</div>';
      return;
    }

    let html = '<div class="pts-grid">';
    list.forEach(function (t) {
      const isLive = t.status === "LIVE" && Boolean(TEST_CONTENT[t.id]);
      const badgeCls = isLive ? "pts-status-live" : "pts-status-locked";
      const badgeTxt = isLive ? "LIVE • READY" : "COMING SOON";
      const cardCls = isLive ? "pts-card is-live" : "pts-card is-locked";

      html += '<article class="' + cardCls + '">';
      html += '  <div class="pts-card-top">';
      html += '    <span class="pts-test-num">' + t.id + ' • ' + escapeHtml(t.date) + ' (' + t.day + ')</span>';
      html += '    <span class="' + badgeCls + '">' + badgeTxt + '</span>';
      html += '  </div>';
      html += '  <div><span class="pts-subj ' + subjectClass(t.subject) + '">' + escapeHtml(subjectDisplay(t.subject)) + '</span></div>';
      html += '  <h3>' + escapeHtml(t.title) + '</h3>';
      html += '  <p class="pts-syllabus">' + escapeHtml(t.syllabus) + '</p>';
      html += '  <div class="pts-meta">';
      html += '    <span>📝 ' + t.marks + ' Marks (' + t.objMarks + ' Obj + ' + t.subjMarks + ' Subj)</span>';
      html += '    <span>⏱ ' + escapeHtml(t.durationLabel) + '</span>';
      html += '  </div>';
      html += '  <div class="pts-card-foot">';
      if (isLive) {
        html += '    <button type="button" class="btn btn-gold btn-sm pts-unlock-btn" data-test-id="' + t.id + '">🔓 Unlock &amp; Start Test</button>';
      } else {
        html += '    <button type="button" class="btn btn-locked btn-sm" disabled>🔒 Unlocks on ' + escapeHtml(t.date) + '</button>';
      }
      html += '  </div>';
      html += '</article>';

      if (t.holidayAfter) {
        html += '<div class="pts-holiday-bar">📅 ' + escapeHtml(t.holidayAfter) + '</div>';
      }
    });
    html += '</div>';
    container.innerHTML = html;

    container.querySelectorAll(".pts-unlock-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openPasscodeModal(btn.getAttribute("data-test-id"));
      });
    });
  }

  function initTabs() {
    document.querySelectorAll(".pts-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        document.querySelectorAll(".pts-tab").forEach(function (el) {
          el.classList.remove("active");
          el.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        activePhase = tab.getAttribute("data-phase") || "phase1";
        renderDashboard();
      });
    });

    document.querySelectorAll(".pts-filter-pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        document.querySelectorAll(".pts-filter-pill").forEach(function (el) { el.classList.remove("active"); });
        pill.classList.add("active");
        activeSubject = pill.getAttribute("data-subj") || "all";
        renderDashboard();
      });
    });
  }

  function updateWhatsAppLink() {
    const name = (document.getElementById("reg-name")?.value || "").trim() || "[Student Name]";
    const cls = (document.getElementById("reg-class")?.value || "Class 10 (BSEB Bihar Board)").trim();
    const school = (document.getElementById("reg-school")?.value || "").trim() || "[School Name]";
    const series = "Complete Class 10 BSEB Matric 32-Test Series (₹100 Total • All 32 Tests)";

    const msg =
      "Hello Sir, I want to register for the Class 10th Bihar Board (BSEB) Matric 2027 Paid Test Series (₹100 Total • All 32 Tests).\n" +
      "Name: " + name + "\n" +
      "Board / Optional: " + cls + "\n" +
      "School: " + school + "\n" +
      "Series: " + series + "\n" +
      "I am sharing my ₹100 UPI payment screenshot below for my unique TMA-XXXX Passcode.";

    const preview = document.getElementById("reg-wa-preview");
    if (preview) preview.textContent = msg;
    const btn = document.getElementById("reg-wa-btn");
    if (btn) btn.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
  }

  function initRegistrationForm() {
    ["reg-name", "reg-class", "reg-school"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", updateWhatsAppLink);
        el.addEventListener("change", updateWhatsAppLink);
      }
    });
    updateWhatsAppLink();
  }

  function initUpiCopy() {
    const copyBtn = document.getElementById("upi-copy-btn");
    const upiVal = document.getElementById("upi-id-value");
    if (!copyBtn || !upiVal) return;
    copyBtn.addEventListener("click", function () {
      const txt = upiVal.textContent.trim();
      const done = function () {
        copyBtn.textContent = "Copied!";
        setTimeout(function () { copyBtn.textContent = "Copy"; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done, done);
      } else {
        done();
      }
    });
  }

  // Passcode Gate Modal
  function openPasscodeModal(testId) {
    const test = TESTS.find(function (t) { return t.id === testId; });
    if (!test || !TEST_CONTENT[test.id]) return;
    modalTestId = testId;

    const backdrop = document.getElementById("pts-modal-backdrop");
    const titleEl = document.getElementById("pts-modal-title");
    const metaEl = document.getElementById("pts-modal-meta");
    const alertEl = document.getElementById("pts-modal-alert");
    const resetWrap = document.getElementById("pts-demo-reset-wrap");

    if (titleEl) titleEl.textContent = "Unlock " + test.id + ": " + test.title;
    if (metaEl) metaEl.textContent = test.date + " • " + test.marks + " Marks (" + test.objMarks + " Obj + " + test.subjMarks + " Subj) • " + test.durationLabel + " • 1 Attempt Only";
    if (alertEl) { alertEl.className = "pts-alert hidden"; alertEl.textContent = ""; }
    if (resetWrap) resetWrap.classList.add("hidden");
    if (backdrop) backdrop.classList.remove("hidden");

    const nameInput = document.getElementById("gate-name");
    if (nameInput) setTimeout(function () { nameInput.focus(); }, 60);
  }

  function closePasscodeModal() {
    const backdrop = document.getElementById("pts-modal-backdrop");
    if (backdrop) backdrop.classList.add("hidden");
    modalTestId = null;
  }

  function showModalAlert(msg, type, showDemoReset) {
    const alertEl = document.getElementById("pts-modal-alert");
    const resetWrap = document.getElementById("pts-demo-reset-wrap");
    if (alertEl) {
      alertEl.className = "pts-alert " + (type || "err");
      alertEl.textContent = msg;
    }
    if (resetWrap) {
      if (showDemoReset) resetWrap.classList.remove("hidden");
      else resetWrap.classList.add("hidden");
    }
  }

  async function verifyPasscode(name, phone, passcode, test) {
    const code = passcode.trim().toUpperCase();
    const isDemo = DEMO_PASSCODES.indexOf(code) !== -1;

    if (hasLocalAttempt(code, test.id)) {
      return {
        ok: false,
        alreadySubmitted: true,
        isDemo: isDemo,
        message: "You have already attempted " + test.id + " (" + test.title + ") with passcode " + code + ". Only 1 attempt is allowed for each test."
      };
    }

    if (isDemo) {
      return { ok: true, mode: "demo", studentName: name, passcode: code };
    }

    if (!APPS_SCRIPT_URL) {
      return {
        ok: false,
        message: "Live passcode verification is not configured yet. Please use demo passcode TMA-DEMO to preview, or contact Sir on WhatsApp 96533 18038."
      };
    }

    try {
      const res = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "verify",
          series: "BSEB",
          passcode: code,
          testId: test.id,
          studentName: name,
          phone: phone,
        }),
      });
      const data = await res.json();
      if (!data.ok) {
        return {
          ok: false,
          alreadySubmitted: Boolean(data.alreadySubmitted),
          message: data.message || "Invalid or unpaid passcode. Please contact Er. Shahbaz Nadeem on WhatsApp 96533 18038."
        };
      }
      return { ok: true, mode: "live", studentName: data.studentName || name, passcode: code };
    } catch (err) {
      return {
        ok: false,
        message: "Could not reach verification server. Please check your internet connection or contact WhatsApp 96533 18038."
      };
    }
  }

  function initPasscodeModal() {
    const closeBtn = document.getElementById("pts-modal-close");
    const backdrop = document.getElementById("pts-modal-backdrop");
    const form = document.getElementById("pts-gate-form");
    const resetBtn = document.getElementById("pts-demo-reset-btn");

    if (closeBtn) closeBtn.addEventListener("click", closePasscodeModal);
    if (backdrop) {
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) closePasscodeModal();
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && backdrop && !backdrop.classList.contains("hidden")) {
        closePasscodeModal();
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        clearDemoAttempts();
        showModalAlert("Demo attempts reset on this device. You can preview the BSEB test again with TMA-DEMO.", "info", false);
      });
    }

    if (form) {
      form.addEventListener("submit", async function (e) {
        e.preventDefault();
        const test = TESTS.find(function (t) { return t.id === modalTestId; });
        if (!test) return;

        const name = (document.getElementById("gate-name")?.value || "").trim();
        const phone = (document.getElementById("gate-phone")?.value || "").replace(/D/g, "");
        const passcode = (document.getElementById("gate-passcode")?.value || "").trim().toUpperCase();

        if (name.length < 2) {
          showModalAlert("Please enter your full name.", "err", false);
          return;
        }
        if (phone.length !== 10) {
          showModalAlert("Please enter a valid 10-digit mobile number.", "err", false);
          return;
        }
        if (passcode.length < 4) {
          showModalAlert("Please enter your Student Passcode (e.g., TMA-1001 or TMA-DEMO).", "err", false);
          return;
        }

        const submitBtn = document.getElementById("gate-submit-btn");
        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Verifying Passcode…"; }
        showModalAlert("Checking passcode and attempt status…", "info", false);

        const result = await verifyPasscode(name, phone, passcode, test);

        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Verify & Start Test"; }

        if (!result.ok) {
          showModalAlert(result.message, "err", Boolean(result.isDemo));
          return;
        }

        closePasscodeModal();
        startTestRunner(test, {
          name: result.studentName || name,
          phone: phone,
          passcode: result.passcode,
          mode: result.mode,
        });
      });
    }
  }

  // Test Runner Helpers
  function formatTime(sec) {
    const s = Math.max(0, sec);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    const pad = function (n) { return n < 10 ? "0" + n : String(n); };
    return h > 0 ? pad(h) + ":" + pad(m) + ":" + pad(r) : pad(m) + ":" + pad(r);
  }

  function activePaper() {
    const content = TEST_CONTENT[runnerState.test.id];
    if (content && content.tracks) {
      return content.tracks[runnerState.track || "sanskrit"];
    }
    return content;
  }

  function paperLangClass(paper) {
    if (paper && paper.lang === "devanagari") return "pts-lang-devanagari";
    if (paper && paper.lang === "urdu") return "pts-lang-urdu";
    return "";
  }

  function startTestRunner(test, student) {
    const content = TEST_CONTENT[test.id];
    if (!content) return;

    const initialTrack = content.tracks ? "sanskrit" : null;
    const paper = initialTrack ? content.tracks[initialTrack] : content;

    runnerState = {
      test: test,
      student: student,
      track: initialTrack,
      currentIdx: 0,
      part: "A",
      answers: new Array(paper.objective.length).fill(null),
      startedAt: Date.now(),
      remainingSec: test.durationMin * 60,
      timerId: null,
      submitted: false,
      partAScore: null,
      lastAuto: false,
      copyFiles: [],
      copyUploading: false,
      copyUploaded: null,
      copyError: "",
    };

    const wrap = document.getElementById("pts-runner-wrap");
    const titleEl = document.getElementById("pts-runner-title");
    const studentEl = document.getElementById("pts-runner-student");

    if (titleEl) titleEl.textContent = test.id + " • " + test.title + " (" + test.marks + " Marks)";
    if (studentEl) studentEl.textContent = student.name + " • " + student.passcode + (student.mode === "demo" ? " (Demo Mode)" : "");
    if (wrap) wrap.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    updateTimerDisplay();
    runnerState.timerId = setInterval(function () {
      if (!runnerState || runnerState.submitted) return;
      runnerState.remainingSec -= 1;
      updateTimerDisplay();
      if (runnerState.remainingSec <= 0) {
        submitActiveTest(true);
      }
    }, 1000);

    runnerState.qOrders = {};
    if (window.TMAAntiShare) window.TMAAntiShare.start(student);

    renderRunnerView();
  }

  // Per-student display order for the active paper (track-specific). order[displayPos] = original index.
  function displayOrder(qs) {
    const key = runnerState.track || "_";
    if (!runnerState.qOrders) runnerState.qOrders = {};
    if (!runnerState.qOrders[key] || runnerState.qOrders[key].length !== qs.length) {
      runnerState.qOrders[key] = window.TMAAntiShare
        ? window.TMAAntiShare.order(runnerState.student.passcode, runnerState.test.id, qs.length, runnerState.track || "")
        : qs.map(function (_, i) { return i; });
    }
    return runnerState.qOrders[key];
  }

  function updateTimerDisplay() {
    const el = document.getElementById("pts-runner-timer");
    if (!el || !runnerState) return;
    el.textContent = "⏱ " + formatTime(runnerState.remainingSec);
    if (runnerState.remainingSec <= 300) el.classList.add("warn");
    else el.classList.remove("warn");
  }

  function trackSwitcherHtml() {
    const content = TEST_CONTENT[runnerState.test.id];
    if (!content || !content.tracks) return "";
    let html = '<div class="pts-track-bar">';
    html += '  <strong>Choose Your Optional Subject:</strong>';
    Object.keys(content.tracks).forEach(function (key) {
      const tr = content.tracks[key];
      const active = runnerState.track === key ? " active" : "";
      html += '  <button type="button" class="pts-track-btn' + active + '" data-track="' + key + '">' + escapeHtml(tr.label) + '</button>';
    });
    html += '</div>';
    return html;
  }

  function bindTrackSwitcher(body) {
    body.querySelectorAll(".pts-track-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nextTrack = btn.getAttribute("data-track");
        if (!nextTrack || nextTrack === runnerState.track || runnerState.submitted) return;
        const paper = TEST_CONTENT[runnerState.test.id].tracks[nextTrack];
        runnerState.track = nextTrack;
        runnerState.currentIdx = 0;
        runnerState.answers = new Array(paper.objective.length).fill(null);
        renderRunnerView();
      });
    });
  }

  function partSwitcherHtml() {
    const t = runnerState.test;
    const isA = runnerState.part === "A";
    return (
      '<div class="pts-part-tabs" role="tablist" aria-label="Test Sections">' +
      '  <button type="button" class="pts-part-tab' + (isA ? ' active' : '') + '" data-part="A" role="tab" aria-selected="' + isA + '">Section A: Objective MCQ (' + t.objMarks + ' Marks • Auto-Scored)</button>' +
      '  <button type="button" class="pts-part-tab' + (!isA ? ' active' : '') + '" data-part="B" role="tab" aria-selected="' + (!isA) + '">Section B: Subjective (' + t.subjMarks + ' Marks • Copy Upload)</button>' +
      '</div>'
    );
  }

  function bindPartTabs(body) {
    body.querySelectorAll(".pts-part-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        runnerState.part = btn.getAttribute("data-part") || "A";
        renderRunnerView();
      });
    });
  }

  function formatBytes(n) {
    if (!n) return "0 KB";
    return n >= 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB";
  }

  function currentObjectiveScore() {
    if (runnerState.partAScore != null) return runnerState.partAScore;
    const qs = activePaper().objective;
    let c = 0;
    qs.forEach(function (q, i) { if (runnerState.answers[i] === q.ans) c += 1; });
    return c;
  }

  function handwrittenWhatsAppHref() {
    const t = runnerState.test;
    const s = runnerState.student;
    const paper = activePaper();
    const score = currentObjectiveScore();
    const trackNote = runnerState.track ? " (" + runnerState.track.toUpperCase() + ")" : "";
    const msg =
      "Hello Sir, I am submitting my handwritten answer sheet for BSEB Class 10 Test Series.\n" +
      "Student: " + s.name + "\n" +
      "Passcode: " + s.passcode + "\n" +
      "Test: " + t.id + " — " + t.title + trackNote + "\n" +
      "Section A (Objective) Score: " + score + " / " + paper.objective.length + "\n" +
      "I am attaching photos/PDF of my Section B handwritten copy below.";
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
  }

  function copyWidgetHtml() {
    const s = runnerState.student;
    const canUpload = Boolean(APPS_SCRIPT_URL) && s.mode === "live";
    let html = '<div class="pts-copy-box">';
    html += '  <h4>📤 Upload Section B Handwritten Answer Sheet (PDF or Photos)</h4>';
    html += '  <p class="pts-copy-hint">Write your Section B subjective answers neatly on your register with Name, Passcode (<strong>' + escapeHtml(s.passcode) + '</strong>) &amp; Test ID (<strong>' + runnerState.test.id + '</strong>) on top, then upload clear photos or a PDF (max 8 files, 5 MB each).</p>';
    html += '  <input type="file" id="pts-copy-input" class="pts-copy-input" accept="image/*,application/pdf" multiple>';
    if (runnerState.copyFiles.length) {
      html += '  <ul class="pts-copy-files">';
      runnerState.copyFiles.forEach(function (f, i) {
        html += '    <li><span>📄 ' + escapeHtml(f.name) + ' (' + formatBytes(f.size) + ')</span><button type="button" class="pts-copy-rm" data-rm="' + i + '" aria-label="Remove file">×</button></li>';
      });
      html += '  </ul>';
    }
    if (runnerState.copyError) {
      html += '  <div class="pts-alert err" style="margin:.6rem 0">' + escapeHtml(runnerState.copyError) + '</div>';
    }
    if (runnerState.copyUploaded) {
      html += '  <div class="pts-alert info" style="margin:.6rem 0">✅ ' + escapeHtml(runnerState.copyUploaded.message) + '</div>';
    }
    html += '  <div class="pts-copy-actions">';
    if (canUpload) {
      html += '    <button type="button" id="pts-copy-upload-btn" class="btn btn-gold btn-sm"' + (runnerState.copyUploading || !runnerState.copyFiles.length ? ' disabled' : '') + '>' + (runnerState.copyUploading ? 'Uploading to Drive…' : 'Upload Handwritten Copy') + '</button>';
    } else {
      html += '    <span class="pts-copy-demo-note">' + (s.mode === "demo" ? 'Demo mode: direct Drive upload works with a paid TMA-XXXX passcode. Use WhatsApp fallback below.' : 'Direct upload unavailable — use WhatsApp fallback.') + '</span>';
    }
    html += '    <a class="btn btn-wa btn-sm" href="' + handwrittenWhatsAppHref() + '" target="_blank" rel="noopener">💬 Send Copy on WhatsApp (96533 18038)</a>';
    html += '  </div>';
    html += '</div>';
    return html;
  }

  function fileToBase64(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () {
        const str = String(reader.result || "");
        const idx = str.indexOf(",");
        resolve(idx >= 0 ? str.slice(idx + 1) : str);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function uploadHandwrittenCopy() {
    if (!runnerState.copyFiles.length || runnerState.copyUploading) return;
    runnerState.copyUploading = true;
    runnerState.copyError = "";
    renderRunnerView();

    try {
      const encoded = [];
      for (let i = 0; i < runnerState.copyFiles.length; i++) {
        const f = runnerState.copyFiles[i];
        const b64 = await fileToBase64(f);
        encoded.push({ name: f.name, mimeType: f.type || "application/octet-stream", data: b64 });
      }
      const res = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "upload_copy",
          series: "BSEB",
          passcode: runnerState.student.passcode,
          studentName: runnerState.student.name,
          phone: runnerState.student.phone,
          testId: runnerState.test.id,
          testTitle: runnerState.test.title,
          files: encoded,
        }),
      });
      const data = await res.json();
      if (!data.ok) {
        runnerState.copyError = data.message || "Upload failed. Please use the WhatsApp fallback button.";
      } else {
        runnerState.copyUploaded = { message: data.message || "Handwritten copy saved to Sir's Google Drive!" };
        runnerState.copyFiles = [];
      }
    } catch (e) {
      runnerState.copyError = "Network error while uploading copy. Please send your copy on WhatsApp 96533 18038.";
    } finally {
      runnerState.copyUploading = false;
      renderRunnerView();
    }
  }

  function bindCopyWidget(body) {
    const input = body.querySelector("#pts-copy-input");
    if (input) {
      input.addEventListener("change", function () {
        const picked = Array.from(input.files || []);
        const valid = [];
        let err = "";
        picked.forEach(function (f) {
          if (f.size > 5 * 1024 * 1024) {
            err = f.name + " exceeds 5 MB limit.";
          } else {
            valid.push(f);
          }
        });
        const merged = runnerState.copyFiles.concat(valid).slice(0, 8);
        runnerState.copyFiles = merged;
        runnerState.copyError = err;
        renderRunnerView();
      });
    }
    body.querySelectorAll(".pts-copy-rm").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = parseInt(btn.getAttribute("data-rm"), 10);
        runnerState.copyFiles.splice(idx, 1);
        renderRunnerView();
      });
    });
    const upBtn = body.querySelector("#pts-copy-upload-btn");
    if (upBtn) upBtn.addEventListener("click", uploadHandwrittenCopy);
  }

  function renderSubjectivePart(body) {
    const paper = activePaper();
    const langCls = paperLangClass(paper);
    let html = trackSwitcherHtml() + partSwitcherHtml();
    html += '<div class="pts-q-card ' + langCls + '">';
    html += '  <div class="pts-q-head"><span class="pts-q-num">Section B • Subjective Paper (' + runnerState.test.subjMarks + ' Marks)</span><span class="pts-q-sec">Handwritten Answer Sheet</span></div>';
    if (paper.passage) {
      html += '  <div class="pts-passage-box"><strong>' + escapeHtml(paper.passage.title) + '</strong><p style="margin:.45rem 0 0">' + escapeHtml(paper.passage.text) + '</p></div>';
    }
    paper.subjective.forEach(function (sq, idx) {
      html += '  <div class="pts-subj-item" style="padding:.9rem 0;border-bottom:1px solid #e5edf7">';
      html += '    <div style="display:flex;justify-content:space-between;gap:.6rem;flex-wrap:wrap;margin-bottom:.35rem">';
      html += '      <strong>Q' + (idx + 1) + '. (' + escapeHtml(sq.type) + ')</strong>';
      html += '      <span class="pts-q-sec">' + sq.marks + ' Marks</span>';
      html += '    </div>';
      html += '    <p style="margin:0">' + escapeHtml(sq.q) + '</p>';
      if (runnerState.submitted && sq.modelAnswer) {
        html += '    <details class="pts-model-ans"><summary>View Model Answer / Marking Points</summary><p>' + escapeHtml(sq.modelAnswer) + '</p></details>';
      }
      html += '  </div>';
    });
    if (!runnerState.submitted) {
      html += '  <p class="muted" style="font-size:.86rem;margin-top:.85rem">💡 Model answers &amp; marking points unlock automatically once you submit Section A.</p>';
    }
    html += '</div>';
    html += copyWidgetHtml();
    html += '<div class="pts-runner-nav">';
    html += '  <button type="button" id="pts-back-a" class="btn btn-outline-dark btn-sm">← Back to Section A (Objective)</button>';
    if (!runnerState.submitted) {
      html += '  <button type="button" id="pts-submit-test" class="btn btn-gold btn-sm">Submit Test ✓</button>';
    } else {
      html += '  <button type="button" id="pts-exit-runner" class="btn btn-gold btn-sm">Return to Dashboard</button>';
    }
    html += '</div>';

    body.innerHTML = html;
    bindTrackSwitcher(body);
    bindPartTabs(body);
    bindCopyWidget(body);

    const backA = body.querySelector("#pts-back-a");
    if (backA) backA.addEventListener("click", function () { runnerState.part = "A"; renderRunnerView(); });
    const subBtn = body.querySelector("#pts-submit-test");
    if (subBtn) subBtn.addEventListener("click", function () { submitActiveTest(false); });
    const exitBtn = body.querySelector("#pts-exit-runner");
    if (exitBtn) exitBtn.addEventListener("click", exitRunner);
  }

  function renderObjectivePart(body) {
    const paper = activePaper();
    const qs = paper.objective;
    const idx = runnerState.currentIdx; // display position (per-student shuffled order)
    const qOrder = displayOrder(qs); // answers[] stays in ORIGINAL order for scoring/Answers_JSON
    const oi0 = qOrder[idx];
    const q = qs[oi0];
    const selected = runnerState.answers[oi0];
    const keys = ["A", "B", "C", "D"];
    const answeredCount = runnerState.answers.filter(function (a) { return a !== null; }).length;
    const langCls = paperLangClass(paper);

    let html = trackSwitcherHtml() + partSwitcherHtml();
    html += '<div class="pts-q-card ' + langCls + '">';
    html += '  <div class="pts-q-head">';
    html += '    <span class="pts-q-num">Question ' + (idx + 1) + ' of ' + qs.length + ' (' + answeredCount + ' answered)</span>';
    html += '    <span class="pts-q-sec">Section A • MCQ (1 Mark • No Negative Marking)</span>';
    html += '  </div>';
    html += '  <div class="pts-q-text">' + escapeHtml(q.q) + '</div>';
    html += '  <div class="pts-opts">';
    q.opts.forEach(function (opt, oi) {
      const sel = selected === oi ? " selected" : "";
      html += '    <button type="button" class="pts-opt' + sel + '" data-opt="' + oi + '"><span class="pts-opt-key">' + keys[oi] + '</span><span>' + escapeHtml(opt) + '</span></button>';
    });
    html += '  </div>';
    html += '</div>';

    // Quick Question Palette
    html += '<div style="display:flex;flex-wrap:wrap;gap:.35rem;margin:.85rem 0">';
    qOrder.forEach(function (origQi, qi) {
      const isCur = qi === idx;
      const isAns = runnerState.answers[origQi] !== null;
      const bg = isCur ? "#0B1D3A" : (isAns ? "#DCFCE7" : "#fff");
      const col = isCur ? "#F7C948" : (isAns ? "#166534" : "#334155");
      const bdr = isCur ? "#0B1D3A" : (isAns ? "#86EFAC" : "#cbd5e1");
      html += '<button type="button" class="pts-q-jump" data-jump="' + qi + '" style="width:34px;height:34px;border-radius:8px;border:1px solid ' + bdr + ';background:' + bg + ';color:' + col + ';font-weight:700;font-size:.8rem;cursor:pointer">' + (qi + 1) + '</button>';
    });
    html += '</div>';

    html += '<div class="pts-runner-nav">';
    html += '  <button type="button" id="pts-prev-q" class="btn btn-outline-dark btn-sm"' + (idx === 0 ? ' disabled' : '') + '>← Previous</button>';
    html += '  <div style="display:flex;gap:.5rem;flex-wrap:wrap">';
    if (idx < qs.length - 1) {
      html += '    <button type="button" id="pts-next-q" class="btn btn-gold btn-sm">Next Question →</button>';
    } else {
      html += '    <button type="button" id="pts-go-b" class="btn btn-outline-dark btn-sm">Open Section B (Subjective) →</button>';
    }
    html += '    <button type="button" id="pts-submit-test" class="btn btn-gold btn-sm">Submit Test ✓</button>';
    html += '  </div>';
    html += '</div>';

    body.innerHTML = html;
    bindTrackSwitcher(body);
    bindPartTabs(body);

    body.querySelectorAll(".pts-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        runnerState.answers[oi0] = parseInt(btn.getAttribute("data-opt"), 10);
        renderRunnerView();
      });
    });
    body.querySelectorAll(".pts-q-jump").forEach(function (btn) {
      btn.addEventListener("click", function () {
        runnerState.currentIdx = parseInt(btn.getAttribute("data-jump"), 10);
        renderRunnerView();
      });
    });

    const prevBtn = body.querySelector("#pts-prev-q");
    if (prevBtn) prevBtn.addEventListener("click", function () { if (runnerState.currentIdx > 0) { runnerState.currentIdx -= 1; renderRunnerView(); } });
    const nextBtn = body.querySelector("#pts-next-q");
    if (nextBtn) nextBtn.addEventListener("click", function () { if (runnerState.currentIdx < qs.length - 1) { runnerState.currentIdx += 1; renderRunnerView(); } });
    const goB = body.querySelector("#pts-go-b");
    if (goB) goB.addEventListener("click", function () { runnerState.part = "B"; renderRunnerView(); });
    const subBtn = body.querySelector("#pts-submit-test");
    if (subBtn) subBtn.addEventListener("click", function () { submitActiveTest(false); });
  }

  function renderResultView(body) {
    const paper = activePaper();
    const qs = paper.objective;
    const score = runnerState.partAScore;
    const pct = Math.round((score / qs.length) * 100);
    const keys = ["A", "B", "C", "D"];
    const langCls = paperLangClass(paper);

    let html = partSwitcherHtml();
    html += '<div class="pts-result-card">';
    html += '  <span class="pts-status-live">' + (runnerState.lastAuto ? "TIME UP • AUTO-SUBMITTED" : "TEST SUBMITTED") + '</span>';
    html += '  <div class="pts-score-big">' + score + ' / ' + qs.length + ' (' + pct + '%)</div>';
    html += '  <p style="margin:.25rem 0 .65rem;font-weight:700">Section A (Objective) Auto-Score • ' + escapeHtml(runnerState.test.id + " — " + runnerState.test.title) + '</p>';
    html += '  <div class="pts-alert info" style="text-align:left">' + escapeHtml(runnerState.syncNote || "") + '</div>';
    html += '</div>';

    html += copyWidgetHtml();

    html += '<div class="pts-q-card ' + langCls + '" style="margin-top:1rem">';
    html += '  <h3 style="margin-bottom:.75rem">Section A: Answer Key &amp; Review</h3>';
    qs.forEach(function (q, i) {
      const picked = runnerState.answers[i];
      const ok = picked === q.ans;
      const badge = ok ? '<span style="color:#15803d;font-weight:700">✓ Correct (+1)</span>' : '<span style="color:#b91c1c;font-weight:700">✗ ' + (picked === null ? 'Skipped' : 'Wrong') + ' (0)</span>';
      html += '  <div style="padding:.75rem 0;border-bottom:1px solid #e5edf7">';
      html += '    <div style="display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap"><strong>Q' + (i + 1) + '. ' + escapeHtml(q.q) + '</strong>' + badge + '</div>';
      html += '    <div style="font-size:.86rem;margin-top:.3rem;color:#334155">Your Answer: <strong>' + (picked === null ? 'Not Attempted' : keys[picked] + ') ' + escapeHtml(q.opts[picked])) + '</strong> • Correct: <strong style="color:#15803d">' + keys[q.ans] + ') ' + escapeHtml(q.opts[q.ans]) + '</strong></div>';
      html += '    <div style="font-size:.84rem;margin-top:.2rem;color:#475569">💡 ' + escapeHtml(q.exp) + '</div>';
      html += '  </div>';
    });
    html += '</div>';

    html += '<div class="pts-runner-nav">';
    html += '  <button type="button" id="pts-view-subj-models" class="btn btn-outline-dark btn-sm">View Section B Model Answers →</button>';
    html += '  <button type="button" id="pts-exit-runner" class="btn btn-gold btn-sm">Return to Dashboard</button>';
    html += '</div>';

    body.innerHTML = html;
    bindPartTabs(body);
    bindCopyWidget(body);
    const subjBtn = body.querySelector("#pts-view-subj-models");
    if (subjBtn) subjBtn.addEventListener("click", function () { runnerState.part = "B"; renderRunnerView(); });
    const exitBtn = body.querySelector("#pts-exit-runner");
    if (exitBtn) exitBtn.addEventListener("click", exitRunner);
  }

  function renderRunnerView() {
    const body = document.getElementById("pts-runner-content");
    if (!body || !runnerState) return;
    if (runnerState.part === "B") {
      renderSubjectivePart(body);
    } else if (runnerState.submitted) {
      renderResultView(body);
    } else {
      renderObjectivePart(body);
    }
  }

  async function submitActiveTest(isAuto) {
    if (!runnerState || runnerState.submitted) return;
    if (!isAuto) {
      const unanswered = runnerState.answers.filter(function (a) { return a === null; }).length;
      if (unanswered > 0 && !window.confirm("You still have " + unanswered + " unanswered MCQ(s) in Section A. Submit now? (Only 1 attempt is allowed)")) {
        return;
      }
    }

    runnerState.submitted = true;
    if (window.TMAAntiShare) window.TMAAntiShare.submitted();
    runnerState.lastAuto = Boolean(isAuto);
    if (runnerState.timerId) clearInterval(runnerState.timerId);

    const paper = activePaper();
    const qs = paper.objective;
    const score = currentObjectiveScore();
    runnerState.partAScore = score;
    const timeTakenSec = Math.max(1, Math.round((Date.now() - runnerState.startedAt) / 1000));
    const s = runnerState.student;
    const t = runnerState.test;

    saveLocalAttempt(s.passcode, t.id, {
      timestamp: new Date().toISOString(),
      score: score,
      maxScore: qs.length,
      timeTakenSec: timeTakenSec,
      track: runnerState.track || undefined,
    });

    runnerState.syncNote = s.mode === "demo"
      ? "Demo submission recorded locally (1-attempt lock active for " + s.passcode + "). Review Section A answers below and open Section B to check model answers!"
      : "Submitting score to The Momentum Academy sheet…";

    runnerState.part = "A";
    renderRunnerView();

    if (APPS_SCRIPT_URL && s.mode === "live") {
      try {
        const res = await fetch(APPS_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            action: "submit",
            series: "BSEB",
            passcode: s.passcode,
            studentName: s.name,
            phone: s.phone,
            testId: t.id,
            testTitle: t.title + (runnerState.track ? " (" + runnerState.track.toUpperCase() + ")" : ""),
            score: score,
            maxScore: qs.length,
            timeTakenSec: timeTakenSec,
            answersJson: JSON.stringify(runnerState.answers),
            tabSwitches: window.TMAAntiShare ? window.TMAAntiShare.tabSwitches() : 0,
          }),
        });
        const data = await res.json();
        runnerState.syncNote = data.ok
          ? "Score & answers recorded in The Momentum Academy official sheet. This test is now locked for your passcode."
          : (data.message || "Recorded locally; please share screenshot on WhatsApp 96533 18038 if needed.");
      } catch (e) {
        runnerState.syncNote = "Could not sync to sheet due to network error. Please share a screenshot of this result on WhatsApp 96533 18038.";
      }
      renderRunnerView();
    }
  }

  function exitRunner() {
    if (runnerState && runnerState.timerId) clearInterval(runnerState.timerId);
    runnerState = null;
    if (window.TMAAntiShare) window.TMAAntiShare.stop();
    const wrap = document.getElementById("pts-runner-wrap");
    if (wrap) wrap.classList.add("hidden");
    document.body.style.overflow = "";
    renderDashboard();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTabs();
    renderDashboard();
    initRegistrationForm();
    initUpiCopy();
    initPasscodeModal();
  });
})();
