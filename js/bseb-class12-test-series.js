/* =========================================================================
   The Momentum Academy — Bihar Board Class 12 (Inter Science) Test Series 2027
   Physics, Chemistry, Maths & Biology • 20 Tests (2 Jan – 30 Jan 2027)
   Passcode Gate + 1-Attempt Lock + BSEB "Attempt Any N of M" Auto-Scored MCQ + Handwritten Copy Upload
   ========================================================================= */
(function () {
  "use strict";

  const WA_NUMBER = "919653318038";
  const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw6G27y-TuquLyoCTm-COLWC2J-NvO2PffCbF-m-LUMznIHUllhr3ACKvAXb1AlTojj/exec";
  const STORAGE_KEY = "tma_bseb_class12_attempts_v1";

  // Single constant for fee — one-line change once Sir confirms the fee
  const SERIES_FEE_LABEL = "Fee: ₹99 — all 20 tests (pay via UPI, then WhatsApp 96533 18038)";

  // Demo passcodes kept in one place (easy to restrict later)
  const DEMO_PASSCODES = ["TMA-DEMO", "TMA-2027"];

  const TESTS = [
  {
    "id": "B12-01",
    "num": 1,
    "phase": "phase1",
    "type": "Chapter-wise",
    "date": "2 Jan 2027",
    "isoDate": "2027-01-02",
    "day": "Sat",
    "session": "Session 1",
    "subject": "Biology",
    "title": "Biology — Chapter Test 1",
    "syllabus": "First Half: 1. Sexual Reproduction in Flowering Plants; 2. Human Reproduction; 3. Reproductive Health; 4. Principles of Inheritance and Variation; 5. Molecular Basis of Inheritance; 6. Evolution",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "objGiven": 40,
    "objAttempt": 20,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 4,
    "longAttempt": 2,
    "durationMin": 90,
    "durationLabel": "1.5 hours",
    "status": "LIVE"
  },
  {
    "id": "B12-02",
    "num": 2,
    "phase": "phase1",
    "type": "Chapter-wise",
    "date": "2 Jan 2027",
    "isoDate": "2027-01-02",
    "day": "Sat",
    "session": "Session 2",
    "subject": "Maths",
    "title": "Maths — Chapter Test 1",
    "syllabus": "First Half: 1. Relations and Functions; 2. Inverse Trigonometric Functions; 3. Matrices; 4. Determinants; 5. Continuity and Differentiability; 6. Application of Derivatives",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "objGiven": 40,
    "objAttempt": 20,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 4,
    "longAttempt": 2,
    "durationMin": 90,
    "durationLabel": "1.5 hours",
    "status": "LIVE"
  },
  {
    "id": "B12-03",
    "num": 3,
    "phase": "phase1",
    "type": "Chapter-wise",
    "date": "4 Jan 2027",
    "isoDate": "2027-01-04",
    "day": "Mon",
    "session": "",
    "subject": "Physics",
    "title": "Physics — Chapter Test 1",
    "syllabus": "First Half: 1. Electric Charges and Fields; 2. Electrostatic Potential and Capacitance; 3. Current Electricity; 4. Moving Charges and Magnetism; 5. Magnetism and Matter; 6. Electromagnetic Induction; 7. Alternating Current",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "objGiven": 40,
    "objAttempt": 20,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 4,
    "longAttempt": 2,
    "durationMin": 90,
    "durationLabel": "1.5 hours",
    "status": "LIVE"
  },
  {
    "id": "B12-04",
    "num": 4,
    "phase": "phase1",
    "type": "Chapter-wise",
    "date": "5 Jan 2027",
    "isoDate": "2027-01-05",
    "day": "Tue",
    "session": "",
    "subject": "Chemistry",
    "title": "Chemistry — Chapter Test 1",
    "syllabus": "First Half: 1. The Solid State; 2. Solutions; 3. Electrochemistry; 4. Chemical Kinetics; 5. Surface Chemistry; 6. General Principles and Processes of Isolation of Elements; 7. The p-Block Elements; 8. The d- and f-Block Elements; 9. Coordination Compounds",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "objGiven": 40,
    "objAttempt": 20,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 4,
    "longAttempt": 2,
    "durationMin": 90,
    "durationLabel": "1.5 hours",
    "status": "LIVE"
  },
  {
    "id": "B12-05",
    "num": 5,
    "phase": "phase1",
    "type": "Chapter-wise",
    "date": "6 Jan 2027",
    "isoDate": "2027-01-06",
    "day": "Wed",
    "session": "Session 1",
    "subject": "Biology",
    "title": "Biology — Chapter Test 2",
    "syllabus": "Second Half: 7. Human Health and Disease; 8. Microbes in Human Welfare; 9. Biotechnology: Principles and Processes; 10. Biotechnology and its Applications; 11. Organisms and Populations; 12. Ecosystem; 13. Biodiversity and Conservation",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "objGiven": 40,
    "objAttempt": 20,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 4,
    "longAttempt": 2,
    "durationMin": 90,
    "durationLabel": "1.5 hours",
    "status": "LIVE"
  },
  {
    "id": "B12-06",
    "num": 6,
    "phase": "phase1",
    "type": "Chapter-wise",
    "date": "6 Jan 2027",
    "isoDate": "2027-01-06",
    "day": "Wed",
    "session": "Session 2",
    "subject": "Maths",
    "title": "Maths — Chapter Test 2",
    "syllabus": "Second Half: 7. Integrals; 8. Application of Integrals; 9. Differential Equations; 10. Vector Algebra; 11. Three Dimensional Geometry; 12. Linear Programming; 13. Probability",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "objGiven": 40,
    "objAttempt": 20,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 4,
    "longAttempt": 2,
    "durationMin": 90,
    "durationLabel": "1.5 hours",
    "status": "LIVE"
  },
  {
    "id": "B12-07",
    "num": 7,
    "phase": "phase1",
    "type": "Chapter-wise",
    "date": "7 Jan 2027",
    "isoDate": "2027-01-07",
    "day": "Thu",
    "session": "",
    "subject": "Physics",
    "title": "Physics — Chapter Test 2",
    "syllabus": "Second Half: 8. Electromagnetic Waves; 9. Ray Optics and Optical Instruments; 10. Wave Optics; 11. Dual Nature of Radiation and Matter; 12. Atoms; 13. Nuclei; 14. Semiconductor Electronics: Materials, Devices and Simple Circuits; 15. Communication Systems",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "objGiven": 40,
    "objAttempt": 20,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 4,
    "longAttempt": 2,
    "durationMin": 90,
    "durationLabel": "1.5 hours",
    "status": "LIVE"
  },
  {
    "id": "B12-08",
    "num": 8,
    "phase": "phase1",
    "type": "Chapter-wise",
    "date": "8 Jan 2027",
    "isoDate": "2027-01-08",
    "day": "Fri",
    "session": "",
    "subject": "Chemistry",
    "title": "Chemistry — Chapter Test 2",
    "syllabus": "Second Half: 10. Haloalkanes and Haloarenes; 11. Alcohols, Phenols and Ethers; 12. Aldehydes, Ketones and Carboxylic Acids; 13. Amines; 14. Biomolecules; 15. Polymers; 16. Chemistry in Everyday Life",
    "marks": 40,
    "objMarks": 20,
    "subjMarks": 20,
    "objGiven": 40,
    "objAttempt": 20,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 4,
    "longAttempt": 2,
    "durationMin": 90,
    "durationLabel": "1.5 hours",
    "status": "LIVE"
  },
  {
    "id": "B12-09",
    "num": 9,
    "phase": "phase2",
    "type": "Half-syllabus",
    "date": "9 Jan 2027",
    "isoDate": "2027-01-09",
    "day": "Sat",
    "session": "Session 1",
    "subject": "Biology",
    "title": "Biology — Half-Syllabus 1",
    "syllabus": "First Half: 1. Sexual Reproduction in Flowering Plants; 2. Human Reproduction; 3. Reproductive Health; 4. Principles of Inheritance and Variation; 5. Molecular Basis of Inheritance; 6. Evolution",
    "marks": 50,
    "objMarks": 25,
    "subjMarks": 25,
    "objGiven": 50,
    "objAttempt": 25,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 6,
    "longAttempt": 3,
    "durationMin": 120,
    "durationLabel": "2 hours",
    "status": "UPCOMING"
  },
  {
    "id": "B12-10",
    "num": 10,
    "phase": "phase2",
    "type": "Half-syllabus",
    "date": "9 Jan 2027",
    "isoDate": "2027-01-09",
    "day": "Sat",
    "session": "Session 2",
    "subject": "Maths",
    "title": "Maths — Half-Syllabus 1",
    "syllabus": "First Half: 1. Relations and Functions; 2. Inverse Trigonometric Functions; 3. Matrices; 4. Determinants; 5. Continuity and Differentiability; 6. Application of Derivatives",
    "marks": 50,
    "objMarks": 25,
    "subjMarks": 25,
    "objGiven": 50,
    "objAttempt": 25,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 6,
    "longAttempt": 3,
    "durationMin": 120,
    "durationLabel": "2 hours",
    "status": "UPCOMING"
  },
  {
    "id": "B12-11",
    "num": 11,
    "phase": "phase2",
    "type": "Half-syllabus",
    "date": "22 Jan 2027",
    "isoDate": "2027-01-22",
    "day": "Fri",
    "session": "Session 1",
    "subject": "Physics",
    "title": "Physics — Half-Syllabus 1",
    "syllabus": "First Half: 1. Electric Charges and Fields; 2. Electrostatic Potential and Capacitance; 3. Current Electricity; 4. Moving Charges and Magnetism; 5. Magnetism and Matter; 6. Electromagnetic Induction; 7. Alternating Current",
    "marks": 50,
    "objMarks": 25,
    "subjMarks": 25,
    "objGiven": 50,
    "objAttempt": 25,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 6,
    "longAttempt": 3,
    "durationMin": 120,
    "durationLabel": "2 hours",
    "status": "UPCOMING"
  },
  {
    "id": "B12-12",
    "num": 12,
    "phase": "phase2",
    "type": "Half-syllabus",
    "date": "22 Jan 2027",
    "isoDate": "2027-01-22",
    "day": "Fri",
    "session": "Session 2",
    "subject": "Chemistry",
    "title": "Chemistry — Half-Syllabus 1",
    "syllabus": "First Half: 1. The Solid State; 2. Solutions; 3. Electrochemistry; 4. Chemical Kinetics; 5. Surface Chemistry; 6. General Principles and Processes of Isolation of Elements; 7. The p-Block Elements; 8. The d- and f-Block Elements; 9. Coordination Compounds",
    "marks": 50,
    "objMarks": 25,
    "subjMarks": 25,
    "objGiven": 50,
    "objAttempt": 25,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 6,
    "longAttempt": 3,
    "durationMin": 120,
    "durationLabel": "2 hours",
    "status": "UPCOMING"
  },
  {
    "id": "B12-13",
    "num": 13,
    "phase": "phase2",
    "type": "Half-syllabus",
    "date": "23 Jan 2027",
    "isoDate": "2027-01-23",
    "day": "Sat",
    "session": "Session 1",
    "subject": "Biology",
    "title": "Biology — Half-Syllabus 2",
    "syllabus": "Second Half: 7. Human Health and Disease; 8. Microbes in Human Welfare; 9. Biotechnology: Principles and Processes; 10. Biotechnology and its Applications; 11. Organisms and Populations; 12. Ecosystem; 13. Biodiversity and Conservation",
    "marks": 50,
    "objMarks": 25,
    "subjMarks": 25,
    "objGiven": 50,
    "objAttempt": 25,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 6,
    "longAttempt": 3,
    "durationMin": 120,
    "durationLabel": "2 hours",
    "status": "UPCOMING"
  },
  {
    "id": "B12-14",
    "num": 14,
    "phase": "phase2",
    "type": "Half-syllabus",
    "date": "23 Jan 2027",
    "isoDate": "2027-01-23",
    "day": "Sat",
    "session": "Session 2",
    "subject": "Maths",
    "title": "Maths — Half-Syllabus 2",
    "syllabus": "Second Half: 7. Integrals; 8. Application of Integrals; 9. Differential Equations; 10. Vector Algebra; 11. Three Dimensional Geometry; 12. Linear Programming; 13. Probability",
    "marks": 50,
    "objMarks": 25,
    "subjMarks": 25,
    "objGiven": 50,
    "objAttempt": 25,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 6,
    "longAttempt": 3,
    "durationMin": 120,
    "durationLabel": "2 hours",
    "status": "UPCOMING"
  },
  {
    "id": "B12-15",
    "num": 15,
    "phase": "phase2",
    "type": "Half-syllabus",
    "date": "25 Jan 2027",
    "isoDate": "2027-01-25",
    "day": "Mon",
    "session": "Session 1",
    "subject": "Physics",
    "title": "Physics — Half-Syllabus 2",
    "syllabus": "Second Half: 8. Electromagnetic Waves; 9. Ray Optics and Optical Instruments; 10. Wave Optics; 11. Dual Nature of Radiation and Matter; 12. Atoms; 13. Nuclei; 14. Semiconductor Electronics: Materials, Devices and Simple Circuits; 15. Communication Systems",
    "marks": 50,
    "objMarks": 25,
    "subjMarks": 25,
    "objGiven": 50,
    "objAttempt": 25,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 6,
    "longAttempt": 3,
    "durationMin": 120,
    "durationLabel": "2 hours",
    "status": "UPCOMING"
  },
  {
    "id": "B12-16",
    "num": 16,
    "phase": "phase2",
    "type": "Half-syllabus",
    "date": "25 Jan 2027",
    "isoDate": "2027-01-25",
    "day": "Mon",
    "session": "Session 2",
    "subject": "Chemistry",
    "title": "Chemistry — Half-Syllabus 2",
    "syllabus": "Second Half: 10. Haloalkanes and Haloarenes; 11. Alcohols, Phenols and Ethers; 12. Aldehydes, Ketones and Carboxylic Acids; 13. Amines; 14. Biomolecules; 15. Polymers; 16. Chemistry in Everyday Life",
    "marks": 50,
    "objMarks": 25,
    "subjMarks": 25,
    "objGiven": 50,
    "objAttempt": 25,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 6,
    "longAttempt": 3,
    "durationMin": 120,
    "durationLabel": "2 hours",
    "status": "UPCOMING"
  },
  {
    "id": "B12-17",
    "num": 17,
    "phase": "phase3",
    "type": "Full mock",
    "date": "27 Jan 2027",
    "isoDate": "2027-01-27",
    "day": "Wed",
    "session": "",
    "subject": "Biology",
    "title": "Biology — Full Mock",
    "syllabus": "Full Syllabus: 1. Sexual Reproduction in Flowering Plants; 2. Human Reproduction; 3. Reproductive Health; 4. Principles of Inheritance and Variation; 5. Molecular Basis of Inheritance; 6. Evolution; 7. Human Health and Disease; 8. Microbes in Human Welfare; 9. Biotechnology: Principles and Processes; 10. Biotechnology and its Applications; 11. Organisms and Populations; 12. Ecosystem; 13. Biodiversity and Conservation",
    "marks": 70,
    "objMarks": 35,
    "subjMarks": 35,
    "objGiven": 70,
    "objAttempt": 35,
    "shortGiven": 20,
    "shortAttempt": 10,
    "longGiven": 6,
    "longAttempt": 3,
    "durationMin": 195,
    "durationLabel": "3 hr 15 min",
    "status": "UPCOMING"
  },
  {
    "id": "B12-18",
    "num": 18,
    "phase": "phase3",
    "type": "Full mock",
    "date": "28 Jan 2027",
    "isoDate": "2027-01-28",
    "day": "Thu",
    "session": "",
    "subject": "Maths",
    "title": "Maths — Full Mock",
    "syllabus": "Full Syllabus: 1. Relations and Functions; 2. Inverse Trigonometric Functions; 3. Matrices; 4. Determinants; 5. Continuity and Differentiability; 6. Application of Derivatives; 7. Integrals; 8. Application of Integrals; 9. Differential Equations; 10. Vector Algebra; 11. Three Dimensional Geometry; 12. Linear Programming; 13. Probability",
    "marks": 100,
    "objMarks": 50,
    "subjMarks": 50,
    "objGiven": 100,
    "objAttempt": 50,
    "shortGiven": 30,
    "shortAttempt": 15,
    "longGiven": 8,
    "longAttempt": 4,
    "durationMin": 195,
    "durationLabel": "3 hr 15 min",
    "status": "UPCOMING"
  },
  {
    "id": "B12-19",
    "num": 19,
    "phase": "phase3",
    "type": "Full mock",
    "date": "29 Jan 2027",
    "isoDate": "2027-01-29",
    "day": "Fri",
    "session": "",
    "subject": "Physics",
    "title": "Physics — Full Mock",
    "syllabus": "Full Syllabus: 1. Electric Charges and Fields; 2. Electrostatic Potential and Capacitance; 3. Current Electricity; 4. Moving Charges and Magnetism; 5. Magnetism and Matter; 6. Electromagnetic Induction; 7. Alternating Current; 8. Electromagnetic Waves; 9. Ray Optics and Optical Instruments; 10. Wave Optics; 11. Dual Nature of Radiation and Matter; 12. Atoms; 13. Nuclei; 14. Semiconductor Electronics: Materials, Devices and Simple Circuits; 15. Communication Systems",
    "marks": 70,
    "objMarks": 35,
    "subjMarks": 35,
    "objGiven": 70,
    "objAttempt": 35,
    "shortGiven": 20,
    "shortAttempt": 10,
    "longGiven": 6,
    "longAttempt": 3,
    "durationMin": 195,
    "durationLabel": "3 hr 15 min",
    "status": "UPCOMING"
  },
  {
    "id": "B12-20",
    "num": 20,
    "phase": "phase3",
    "type": "Full mock",
    "date": "30 Jan 2027",
    "isoDate": "2027-01-30",
    "day": "Sat",
    "session": "",
    "subject": "Chemistry",
    "title": "Chemistry — Full Mock",
    "syllabus": "Full Syllabus: 1. The Solid State; 2. Solutions; 3. Electrochemistry; 4. Chemical Kinetics; 5. Surface Chemistry; 6. General Principles and Processes of Isolation of Elements; 7. The p-Block Elements; 8. The d- and f-Block Elements; 9. Coordination Compounds; 10. Haloalkanes and Haloarenes; 11. Alcohols, Phenols and Ethers; 12. Aldehydes, Ketones and Carboxylic Acids; 13. Amines; 14. Biomolecules; 15. Polymers; 16. Chemistry in Everyday Life",
    "marks": 70,
    "objMarks": 35,
    "subjMarks": 35,
    "objGiven": 70,
    "objAttempt": 35,
    "shortGiven": 20,
    "shortAttempt": 10,
    "longGiven": 6,
    "longAttempt": 3,
    "durationMin": 195,
    "durationLabel": "3 hr 15 min",
    "status": "UPCOMING"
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


  const TEST_PAPERS = {
  "B12-01": {
    "objGiven": 40,
    "objAttempt": 20,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 4,
    "longAttempt": 2,
    "objective": [
      {
        "q": "In a typical angiosperm, the mature embryo sac at the time of fertilisation is:",
        "opts": [
          "8-celled, 7-nucleate",
          "7-celled, 8-nucleate",
          "8-celled, 8-nucleate",
          "7-celled, 7-nucleate"
        ],
        "ans": 1,
        "exp": "A mature Polygonum-type embryo sac has 7 cells (3 antipodals, 1 central cell, 2 synergids, 1 egg cell) and 8 nuclei."
      },
      {
        "q": "The innermost wall layer of a microsporangium that nourishes the developing pollen grains is:",
        "opts": [
          "Epidermis",
          "Endothecium",
          "Middle layers",
          "Tapetum"
        ],
        "ans": 3,
        "exp": "Tapetum is the innermost nutritive layer of the anther wall."
      },
      {
        "q": "The tough outer wall (exine) of pollen grains is made of a highly resistant organic material called:",
        "opts": [
          "Cellulose",
          "Pectin",
          "Sporopollenin",
          "Lignin"
        ],
        "ans": 2,
        "exp": "Sporopollenin is one of the most resistant organic materials known, forming the pollen exine."
      },
      {
        "q": "Double fertilisation in angiosperms was first discovered by:",
        "opts": [
          "S. G. Nawaschin",
          "P. Maheshwari",
          "Gregor Mendel",
          "Hugo de Vries"
        ],
        "ans": 0,
        "exp": "S. G. Nawaschin (1898) discovered double fertilisation in Lilium and Fritillaria."
      },
      {
        "q": "The ploidy of the Primary Endosperm Nucleus (PEN) in a typical diploid angiosperm is:",
        "opts": [
          "Haploid (n)",
          "Diploid (2n)",
          "Triploid (3n)",
          "Tetraploid (4n)"
        ],
        "ans": 2,
        "exp": "Triple fusion of one haploid male gamete (n) with two polar nuclei (n + n) produces a triploid (3n) PEN."
      },
      {
        "q": "Pollination carried out by wind is known as:",
        "opts": [
          "Hydrophily",
          "Entomophily",
          "Anemophily",
          "Ornithophily"
        ],
        "ans": 2,
        "exp": "Anemophily is pollination by wind (e.g., maize, grasses)."
      },
      {
        "q": "Development of fruit without fertilisation is called:",
        "opts": [
          "Apomixis",
          "Polyembryony",
          "Parthenocarpy",
          "Syngamy"
        ],
        "ans": 2,
        "exp": "Parthenocarpy produces seedless fruits without fertilisation, such as banana."
      },
      {
        "q": "In human males, the cells that secrete androgens (testosterone) are:",
        "opts": [
          "Sertoli cells",
          "Leydig (interstitial) cells",
          "Spermatogonia",
          "Primary spermatocytes"
        ],
        "ans": 1,
        "exp": "Leydig cells located in the interstitial spaces of the testis synthesise and secrete androgens."
      },
      {
        "q": "The cap-like structure on the anterior part of the human sperm head containing hydrolytic enzymes is:",
        "opts": [
          "Centrosome",
          "Acrosome",
          "Nebenkern",
          "Axial filament"
        ],
        "ans": 1,
        "exp": "The acrosome is derived from the Golgi apparatus and contains enzymes like hyaluronidase that help fertilisation."
      },
      {
        "q": "In human females, fertilisation normally takes place in which region of the fallopian tube?",
        "opts": [
          "Infundibulum",
          "Ampulla",
          "Isthmus",
          "Uterine fundus"
        ],
        "ans": 1,
        "exp": "Fertilisation occurs in the ampullary region of the fallopian tube."
      },
      {
        "q": "During the menstrual cycle, ovulation is triggered by a rapid surge of which hormone around day 14?",
        "opts": [
          "Progesterone",
          "Luteinising Hormone (LH)",
          "Oxytocin",
          "Prolactin"
        ],
        "ans": 1,
        "exp": "The LH surge induces rupture of the Graafian follicle and release of the secondary oocyte (ovulation)."
      },
      {
        "q": "The corpus luteum secretes large amounts of which hormone essential for maintaining the endometrium?",
        "opts": [
          "Progesterone",
          "FSH",
          "Relaxin",
          "GnRH"
        ],
        "ans": 0,
        "exp": "Progesterone maintains the thickened endometrium required for implantation and pregnancy."
      },
      {
        "q": "Which of the following hormones is produced ONLY during pregnancy in human females?",
        "opts": [
          "Estrogen",
          "Progesterone",
          "hCG (human Chorionic Gonadotropin)",
          "LH"
        ],
        "ans": 2,
        "exp": "hCG, hPL and relaxin are produced in women only during pregnancy."
      },
      {
        "q": "The first milk produced during the initial few days of lactation, rich in IgA antibodies, is called:",
        "opts": [
          "Serum",
          "Colostrum",
          "Casein",
          "Chyme"
        ],
        "ans": 1,
        "exp": "Colostrum contains antibodies (especially IgA) that provide passive immunity to the newborn."
      },
      {
        "q": "Which of the following is a copper-releasing intrauterine device (IUD)?",
        "opts": [
          "Lippes loop",
          "LNG-20",
          "CuT (Copper-T)",
          "Progestasert"
        ],
        "ans": 2,
        "exp": "CuT, Cu7 and Multiload 375 are copper-releasing IUDs that suppress sperm motility and fertilising capacity."
      },
      {
        "q": "The surgical method of permanent contraception in human males is:",
        "opts": [
          "Tubectomy",
          "Vasectomy",
          "Amniocentesis",
          "MTP"
        ],
        "ans": 1,
        "exp": "In vasectomy, a small part of the vas deferens is removed or tied up through a small incision in the scrotum."
      },
      {
        "q": "The non-steroidal, once-a-week oral contraceptive pill developed by CDRI, Lucknow is:",
        "opts": [
          "Mala-D",
          "Saheli",
          "i-Pill",
          "LNG-20"
        ],
        "ans": 1,
        "exp": "Saheli (centchroman) is a non-steroidal oral contraceptive pill developed at CDRI, Lucknow."
      },
      {
        "q": "In ART, transferring an early embryo (up to 8 blastomeres) into the fallopian tube is called:",
        "opts": [
          "IUT",
          "ZIFT",
          "GIFT",
          "ICSI"
        ],
        "ans": 1,
        "exp": "ZIFT stands for Zygote Intra-Fallopian Transfer (zygote or early embryo up to 8 blastomeres)."
      },
      {
        "q": "Which of the following is a sexually transmitted infection (STI) caused by a bacterium?",
        "opts": [
          "Genital herpes",
          "Hepatitis-B",
          "Syphilis",
          "AIDS"
        ],
        "ans": 2,
        "exp": "Syphilis is caused by the bacterium Treponema pallidum; the other three are viral."
      },
      {
        "q": "In a Mendelian monohybrid cross between two heterozygous tall pea plants (Tt × Tt), the genotypic ratio in F₂ is:",
        "opts": [
          "3 : 1",
          "1 : 2 : 1",
          "9 : 3 : 3 : 1",
          "1 : 1"
        ],
        "ans": 1,
        "exp": "Tt × Tt gives 1 TT : 2 Tt : 1 tt (genotypic ratio 1:2:1; phenotypic ratio 3:1)."
      },
      {
        "q": "In Snapdragon (Antirrhinum majus), a cross between red-flowered (RR) and white-flowered (rr) plants produces pink F₁ flowers. This is an example of:",
        "opts": [
          "Co-dominance",
          "Incomplete dominance",
          "Pleiotropy",
          "Epistasis"
        ],
        "ans": 1,
        "exp": "Neither allele is completely dominant over the other, producing an intermediate pink phenotype."
      },
      {
        "q": "Human ABO blood group inheritance shows which pair of genetic phenomena?",
        "opts": [
          "Incomplete dominance and linkage",
          "Co-dominance and multiple allelism",
          "Pleiotropy and polygenic inheritance",
          "Sex-linked inheritance and epistasis"
        ],
        "ans": 1,
        "exp": "ABO blood groups have three alleles (Iᴬ, Iᴮ, i) — multiple allelism — and Iᴬ and Iᴮ are co-dominant."
      },
      {
        "q": "A cross of an F₁ hybrid with its homozygous recessive parent to determine its genotype is called:",
        "opts": [
          "Reciprocal cross",
          "Test cross",
          "Dihybrid cross",
          "Selfing"
        ],
        "ans": 1,
        "exp": "A test cross (e.g., Tt × tt → 1:1) reveals whether an organism showing the dominant phenotype is homozygous or heterozygous."
      },
      {
        "q": "The chromosomal constitution of an individual with Down's syndrome is:",
        "opts": [
          "45, XO",
          "47, XXY",
          "47, trisomy of chromosome 21",
          "46, XY"
        ],
        "ans": 2,
        "exp": "Down's syndrome is caused by trisomy of chromosome 21 (total 47 chromosomes)."
      },
      {
        "q": "Which genetic disorder is caused by substitution of glutamic acid by valine at the 6th position of the β-globin chain?",
        "opts": [
          "Haemophilia",
          "Sickle-cell anaemia",
          "Phenylketonuria",
          "Colour blindness"
        ],
        "ans": 1,
        "exp": "A point mutation (GAG → GUG) substitutes Glu with Val at the 6th position of the β-globin chain."
      },
      {
        "q": "In birds, the sex determination mechanism is of which type?",
        "opts": [
          "XX–XY",
          "XX–XO",
          "ZZ–ZW",
          "Haplodiploidy"
        ],
        "ans": 2,
        "exp": "In birds, males are homogametic (ZZ) and females are heterogametic (ZW)."
      },
      {
        "q": "The unequivocal proof that DNA is the genetic material came from the experiment of:",
        "opts": [
          "Frederick Griffith",
          "Alfred Hershey and Martha Chase",
          "Meselson and Stahl",
          "Watson and Crick"
        ],
        "ans": 1,
        "exp": "Hershey and Chase (1952) used radioactive ³²P (DNA) and ³⁵S (protein) in bacteriophages to prove DNA is the genetic material."
      },
      {
        "q": "In a double-stranded DNA molecule, if cytosine constitutes 22% of the bases, what is the percentage of adenine?",
        "opts": [
          "22%",
          "28%",
          "44%",
          "56%"
        ],
        "ans": 1,
        "exp": "By Chargaff's rule, C = G = 22%, so C + G = 44%. Thus A + T = 56%, and A = T = 28%."
      },
      {
        "q": "The histone protein that is NOT part of the nucleosome core octamer is:",
        "opts": [
          "H2A",
          "H2B",
          "H3",
          "H1"
        ],
        "ans": 3,
        "exp": "The histone octamer consists of two copies each of H2A, H2B, H3 and H4; H1 is the linker histone."
      },
      {
        "q": "Semi-conservative mode of DNA replication in E. coli was experimentally proved using ¹⁵N by:",
        "opts": [
          "Meselson and Stahl",
          "Beadle and Tatum",
          "Jacob and Monod",
          "Khorana and Nirenberg"
        ],
        "ans": 0,
        "exp": "Matthew Meselson and Franklin Stahl (1958) used ¹⁵NH₄Cl and CsCl density gradient centrifugation."
      },
      {
        "q": "During DNA replication, DNA polymerase catalyses polymerisation ONLY in which direction?",
        "opts": [
          "3' → 5'",
          "5' → 3'",
          "Both 5' → 3' and 3' → 5'",
          "Randomly"
        ],
        "ans": 1,
        "exp": "DNA-dependent DNA polymerase always synthesises new DNA in the 5' → 3' direction."
      },
      {
        "q": "Which codon acts as the initiator codon and also codes for methionine?",
        "opts": [
          "UAA",
          "UAG",
          "AUG",
          "UGA"
        ],
        "ans": 2,
        "exp": "AUG has dual function: it codes for methionine and acts as the start (initiator) codon."
      },
      {
        "q": "Which of the following is NOT a stop (nonsense) codon?",
        "opts": [
          "UAA",
          "UAG",
          "UGA",
          "UGG"
        ],
        "ans": 3,
        "exp": "UAA, UAG and UGA are stop codons; UGG codes for tryptophan."
      },
      {
        "q": "In the lac operon of E. coli, the inducer that binds to and inactivates the repressor protein is:",
        "opts": [
          "Glucose",
          "Allolactose (lactose)",
          "Galactose",
          "Tryptophan"
        ],
        "ans": 1,
        "exp": "Lactose (specifically allolactose) binds the repressor, allowing RNA polymerase to transcribe lac z, y, a."
      },
      {
        "q": "DNA fingerprinting technique was initially developed by:",
        "opts": [
          "Alec Jeffreys",
          "Kary Mullis",
          "Frederick Sanger",
          "Har Gobind Khorana"
        ],
        "ans": 0,
        "exp": "Sir Alec Jeffreys developed DNA fingerprinting using VNTRs (Variable Number of Tandem Repeats)."
      },
      {
        "q": "In the Stanley Miller spark-discharge experiment (1953), which mixture of gases was used to simulate primitive Earth's atmosphere?",
        "opts": [
          "CH₄, H₂, NH₃ and water vapour",
          "O₂, N₂, CO₂ and water vapour",
          "CH₄, O₂, NH₃ and H₂S",
          "CO₂, O₂, H₂ and N₂"
        ],
        "ans": 0,
        "exp": "Miller used a reducing mixture of CH₄, NH₃, H₂ and H₂O vapour at 800 °C and obtained amino acids."
      },
      {
        "q": "Forelimbs of whales, bats, cheetahs and humans share the same basic bone pattern but perform different functions. They represent:",
        "opts": [
          "Analogous organs and convergent evolution",
          "Homologous organs and divergent evolution",
          "Vestigial organs",
          "Atavism"
        ],
        "ans": 1,
        "exp": "Homologous structures have common ancestry and anatomical plan, indicating divergent evolution."
      },
      {
        "q": "Darwin's finches on the Galapagos Islands are a classic example of:",
        "opts": [
          "Convergent evolution",
          "Adaptive radiation",
          "Genetic drift",
          "Saltation"
        ],
        "ans": 1,
        "exp": "Adaptive radiation is the evolution of different species in a given geographical area starting from a common ancestor."
      },
      {
        "q": "According to the Hardy-Weinberg principle, the sum of allele frequencies (p + q) in a population at equilibrium equals:",
        "opts": [
          "0",
          "0.5",
          "1",
          "2"
        ],
        "ans": 2,
        "exp": "In Hardy-Weinberg equilibrium, p + q = 1 and p² + 2pq + q² = 1."
      },
      {
        "q": "The cranial capacity of Homo erectus was approximately:",
        "opts": [
          "400 cc",
          "650–800 cc",
          "900 cc",
          "1400 cc"
        ],
        "ans": 2,
        "exp": "Homo habilis had 650–800 cc, Homo erectus about 900 cc, and Neanderthal man about 1400 cc."
      }
    ],
    "short": [
      {
        "q": "Differentiate between geitonogamy and xenogamy.",
        "marks": 2,
        "ans": "Geitonogamy: transfer of pollen from anther to stigma of another flower on the SAME plant (functionally cross-pollination, genetically similar to autogamy). Xenogamy: transfer of pollen from anther to stigma of a flower on a DIFFERENT plant of the same species (brings genetically different pollen)."
      },
      {
        "q": "What is triple fusion? Name the nuclei involved and the product formed.",
        "marks": 2,
        "ans": "Triple fusion is the fusion of one haploid male gamete (n) with the two haploid polar nuclei (n + n) inside the central cell of the embryo sac. Product: triploid Primary Endosperm Nucleus (PEN, 3n)."
      },
      {
        "q": "Mention two functions of the human placenta.",
        "marks": 2,
        "ans": "(1) Facilitates supply of O₂ and nutrients to the embryo and removes CO₂ and excretory wastes. (2) Acts as an endocrine tissue secreting hormones like hCG, hPL, estrogens and progestogens."
      },
      {
        "q": "Write two differences between spermatogenesis and oogenesis.",
        "marks": 2,
        "ans": "(1) Spermatogenesis begins at puberty and produces 4 functional haploid sperms per primary spermatocyte. (2) Oogenesis begins during embryonic development and produces 1 functional ovum plus polar bodies per primary oocyte."
      },
      {
        "q": "What is amniocentesis? Why has it been statutorily banned for sex determination in India?",
        "marks": 2,
        "ans": "Amniocentesis is a foetal diagnostic technique analysing chromosomal pattern of cells in amniotic fluid to detect genetic disorders. It is banned for sex determination to prevent illegal female foeticide."
      },
      {
        "q": "State Mendel's Law of Segregation with a brief example.",
        "marks": 2,
        "ans": "Alleles of a gene pair do not blend; they segregate (separate) during gamete formation so each gamete receives only one allele. Example: heterozygous tall (Tt) forms T and t gametes in 1:1 ratio, giving 3 tall : 1 dwarf in F₂."
      },
      {
        "q": "Distinguish between Klinefelter's syndrome and Turner's syndrome.",
        "marks": 2,
        "ans": "Klinefelter's syndrome: 47, XXY (extra X chromosome in males; gynaecomastia, sterile). Turner's syndrome: 45, XO (absence of one X chromosome in females; rudimentary ovaries, sterile)."
      },
      {
        "q": "State Chargaff's rules for double-stranded DNA.",
        "marks": 2,
        "ans": "(1) Molar ratio of purines equals pyrimidines: A = T and G = C (so A + G = T + C). (2) The ratio (A + T)/(G + C) is constant for a given species."
      },
      {
        "q": "What is the role of RNA polymerase and sigma factor in prokaryotic transcription?",
        "marks": 2,
        "ans": "A single DNA-dependent RNA polymerase transcribes all types of RNA in prokaryotes. The sigma (σ) factor binds to the core enzyme to recognise the promoter and initiate transcription."
      },
      {
        "q": "Define homologous and analogous organs with one example each.",
        "marks": 2,
        "ans": "Homologous organs: similar basic structure and common origin, different functions (e.g., thorns of Bougainvillea and tendrils of Cucurbita). Analogous organs: different origin/structure, similar function (e.g., wings of butterfly and wings of birds)."
      }
    ],
    "long": [
      {
        "q": "Describe the structure of a mature angiosperm embryo sac with a neat labelled diagram and explain double fertilisation.",
        "marks": 5,
        "ans": "7-celled, 8-nucleate Polygonum-type embryo sac: (a) Egg apparatus at micropylar end (1 egg cell + 2 synergids with filiform apparatus), (b) 3 antipodals at chalazal end, (c) Central cell with 2 polar nuclei. Double fertilisation: (i) Syngamy — 1st male gamete (n) + egg (n) → diploid zygote (2n); (ii) Triple fusion — 2nd male gamete (n) + 2 polar nuclei (n+n) → triploid PEN (3n). Diagram carries 2 marks, explanation 3 marks."
      },
      {
        "q": "Explain the hormonal regulation and phases of the human menstrual cycle.",
        "marks": 5,
        "ans": "Four phases (~28 days): (1) Menstrual phase (days 1–5): breakdown of endometrium due to low progesterone. (2) Follicular/proliferative phase (days 6–13): FSH & LH stimulate follicle growth and estrogen secretion; endometrium regenerates. (3) Ovulatory phase (~day 14): LH surge ruptures Graafian follicle releasing secondary oocyte. (4) Luteal/secretory phase (days 15–28): corpus luteum secretes progesterone maintaining endometrium; if no fertilisation, corpus luteum degenerates."
      },
      {
        "q": "Explain the lac operon model of gene regulation in E. coli proposed by Jacob and Monod.",
        "marks": 5,
        "ans": "Components: regulatory gene (i) coding for repressor, promoter (p), operator (o), and structural genes z (β-galactosidase), y (permease), a (transacetylase). In absence of lactose: repressor binds operator, blocking RNA polymerase (operon OFF). In presence of lactose (inducer): lactose binds repressor, inactivating it; RNA polymerase transcribes polycistronic mRNA (operon ON). Neat labelled diagram of switched-off and switched-on states carries 2 marks."
      },
      {
        "q": "State Hardy-Weinberg principle. Explain the five factors known to affect Hardy-Weinberg equilibrium.",
        "marks": 5,
        "ans": "Principle: Allele frequencies in a population remain constant from generation to generation (p + q = 1; p² + 2pq + q² = 1) in absence of evolutionary influences. Five factors: (1) Gene migration / gene flow, (2) Genetic drift (random change in small populations, founder effect), (3) Mutation, (4) Genetic recombination, (5) Natural selection (stabilising, directional, disruptive)."
      }
    ]
  },
  "B12-02": {
    "objGiven": 40,
    "objAttempt": 20,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 4,
    "longAttempt": 2,
    "objective": [
      {
        "q": "Let A = {1, 2, 3}. The number of equivalence relations on A containing (1, 2) is:",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 1,
        "exp": "Equivalence relations correspond to partitions of {1,2,3} where 1 and 2 lie in the same block: {{1,2},{3}} and {{1,2,3}} — total 2."
      },
      {
        "q": "A relation R on the set {1, 2, 3} given by R = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)} is:",
        "opts": [
          "Reflexive and symmetric only",
          "Symmetric and transitive only",
          "An equivalence relation",
          "Neither reflexive nor transitive"
        ],
        "ans": 2,
        "exp": "R contains all (a,a), is symmetric, and (1,2),(2,1) give (1,1)∈R, so it is reflexive, symmetric and transitive."
      },
      {
        "q": "If f : R → R is defined by f(x) = 3x − 4, then f⁻¹(x) is:",
        "opts": [
          "(x + 4)/3",
          "(x − 4)/3",
          "3x + 4",
          "1/(3x − 4)"
        ],
        "ans": 0,
        "exp": "y = 3x − 4 ⇒ x = (y + 4)/3, so f⁻¹(x) = (x + 4)/3."
      },
      {
        "q": "If n(A) = 3 and n(B) = 4, the number of one-one (injective) functions from A to B is:",
        "opts": [
          "12",
          "24",
          "64",
          "81"
        ],
        "ans": 1,
        "exp": "Number of injections = ⁴P₃ = 4 × 3 × 2 = 24."
      },
      {
        "q": "The function f : N → N defined by f(x) = 2x is:",
        "opts": [
          "One-one and onto",
          "One-one but not onto",
          "Onto but not one-one",
          "Neither one-one nor onto"
        ],
        "ans": 1,
        "exp": "2x₁ = 2x₂ ⇒ x₁ = x₂ (one-one), but odd natural numbers like 1 have no pre-image in N (not onto)."
      },
      {
        "q": "The principal value of sin⁻¹(−1/2) is:",
        "opts": [
          "π/6",
          "−π/6",
          "5π/6",
          "−π/3"
        ],
        "ans": 1,
        "exp": "Principal branch of sin⁻¹ is [−π/2, π/2], and sin(−π/6) = −1/2."
      },
      {
        "q": "The principal value of cos⁻¹(−1/2) is:",
        "opts": [
          "−π/3",
          "π/3",
          "2π/3",
          "5π/6"
        ],
        "ans": 2,
        "exp": "Principal branch of cos⁻¹ is [0, π], and cos(2π/3) = −1/2."
      },
      {
        "q": "The value of tan⁻¹(√3) − sec⁻¹(−2) is:",
        "opts": [
          "π",
          "−π/3",
          "π/3",
          "2π/3"
        ],
        "ans": 1,
        "exp": "tan⁻¹(√3) = π/3 and sec⁻¹(−2) = π − π/3 = 2π/3, so π/3 − 2π/3 = −π/3."
      },
      {
        "q": "For x ∈ [−1, 1], sin⁻¹(x) + cos⁻¹(x) equals:",
        "opts": [
          "0",
          "π/4",
          "π/2",
          "π"
        ],
        "ans": 2,
        "exp": "Standard identity: sin⁻¹(x) + cos⁻¹(x) = π/2 for all x ∈ [−1, 1]."
      },
      {
        "q": "The value of sin(π/3 − sin⁻¹(−1/2)) is:",
        "opts": [
          "1/2",
          "1/3",
          "1/4",
          "1"
        ],
        "ans": 3,
        "exp": "sin⁻¹(−1/2) = −π/6, so π/3 − (−π/6) = π/2, and sin(π/2) = 1."
      },
      {
        "q": "The value of tan⁻¹(1/2) + tan⁻¹(1/3) is:",
        "opts": [
          "π/6",
          "π/4",
          "π/3",
          "π/2"
        ],
        "ans": 1,
        "exp": "tan⁻¹((1/2 + 1/3)/(1 − 1/6)) = tan⁻¹((5/6)/(5/6)) = tan⁻¹(1) = π/4."
      },
      {
        "q": "The value of cos⁻¹(cos(7π/6)) is:",
        "opts": [
          "7π/6",
          "5π/6",
          "π/6",
          "π/3"
        ],
        "ans": 1,
        "exp": "cos(7π/6) = cos(2π − 5π/6) = cos(5π/6), and 5π/6 ∈ [0, π]."
      },
      {
        "q": "The number of all possible matrices of order 2 × 2 with each entry 0 or 1 is:",
        "opts": [
          "4",
          "8",
          "16",
          "32"
        ],
        "ans": 2,
        "exp": "A 2 × 2 matrix has 4 entries, each with 2 choices: 2⁴ = 16."
      },
      {
        "q": "If A is a matrix of order 2 × 3 and B is of order 3 × 4, then the order of AB is:",
        "opts": [
          "2 × 4",
          "3 × 3",
          "4 × 2",
          "Not defined"
        ],
        "ans": 0,
        "exp": "Order of (2 × 3)(3 × 4) is 2 × 4."
      },
      {
        "q": "For any square matrix A, the matrix A − Aᵀ is always:",
        "opts": [
          "Symmetric",
          "Skew-symmetric",
          "Diagonal",
          "Identity"
        ],
        "ans": 1,
        "exp": "(A − Aᵀ)ᵀ = Aᵀ − A = −(A − Aᵀ), so A − Aᵀ is skew-symmetric."
      },
      {
        "q": "If A = [[cos α, −sin α], [sin α, cos α]] and A + Aᵀ = I, then the value of α is:",
        "opts": [
          "π/6",
          "π/3",
          "π",
          "3π/2"
        ],
        "ans": 1,
        "exp": "A + Aᵀ = [[2 cos α, 0], [0, 2 cos α]] = I ⇒ 2 cos α = 1 ⇒ cos α = 1/2 ⇒ α = π/3."
      },
      {
        "q": "Every diagonal element of a skew-symmetric matrix is:",
        "opts": [
          "1",
          "−1",
          "0",
          "Any real number"
        ],
        "ans": 2,
        "exp": "aᵢᵢ = −aᵢᵢ ⇒ 2aᵢᵢ = 0 ⇒ aᵢᵢ = 0."
      },
      {
        "q": "If A and B are invertible matrices of the same order, then (AB)⁻¹ equals:",
        "opts": [
          "A⁻¹B⁻¹",
          "B⁻¹A⁻¹",
          "AB",
          "(BA)⁻¹"
        ],
        "ans": 1,
        "exp": "Reversal law for inverses: (AB)⁻¹ = B⁻¹A⁻¹."
      },
      {
        "q": "If |[[x, 2], [18, x]]| = |[[6, 2], [18, 6]]|, then x is equal to:",
        "opts": [
          "6",
          "±6",
          "−6",
          "0"
        ],
        "ans": 1,
        "exp": "x² − 36 = 36 − 36 = 0 ⇒ x² = 36 ⇒ x = ±6."
      },
      {
        "q": "If A is a square matrix of order 3 and |A| = 5, then |2A| equals:",
        "opts": [
          "10",
          "15",
          "40",
          "125"
        ],
        "ans": 2,
        "exp": "For order n, |kA| = kⁿ|A|. Here 2³ × 5 = 8 × 5 = 40."
      },
      {
        "q": "If A is a non-singular square matrix of order 3 with |A| = 4, then |adj A| is:",
        "opts": [
          "4",
          "16",
          "64",
          "12"
        ],
        "ans": 1,
        "exp": "|adj A| = |A|ⁿ⁻¹ = 4³⁻¹ = 4² = 16."
      },
      {
        "q": "The area of the triangle with vertices (0, 0), (4, 0) and (0, 6) is:",
        "opts": [
          "24",
          "12",
          "10",
          "6"
        ],
        "ans": 1,
        "exp": "Area = (1/2)|4 × 6| = 12 sq. units."
      },
      {
        "q": "A square matrix A is singular if and only if:",
        "opts": [
          "|A| = 1",
          "|A| = 0",
          "|A| ≠ 0",
          "A = Aᵀ"
        ],
        "ans": 1,
        "exp": "A square matrix is singular iff det(A) = 0."
      },
      {
        "q": "If A is an invertible matrix of order 2 with |A| = 5, then det(A⁻¹) is:",
        "opts": [
          "5",
          "1/5",
          "1/25",
          "−5"
        ],
        "ans": 1,
        "exp": "det(A⁻¹) = 1 / det(A) = 1/5."
      },
      {
        "q": "The function f(x) = |x| at x = 0 is:",
        "opts": [
          "Continuous and differentiable",
          "Continuous but not differentiable",
          "Differentiable but not continuous",
          "Neither continuous nor differentiable"
        ],
        "ans": 1,
        "exp": "|x| is continuous at x = 0, but LHD = −1 ≠ RHD = +1, so it is not differentiable at 0."
      },
      {
        "q": "If f(x) = { kx + 1 if x ≤ 5; 3x − 5 if x > 5 } is continuous at x = 5, then k equals:",
        "opts": [
          "9/5",
          "5/9",
          "2",
          "1"
        ],
        "ans": 0,
        "exp": "5k + 1 = 3(5) − 5 = 10 ⇒ 5k = 9 ⇒ k = 9/5."
      },
      {
        "q": "The derivative of sin(x²) with respect to x is:",
        "opts": [
          "cos(x²)",
          "2x cos(x²)",
          "2 cos(x²)",
          "x cos(x²)"
        ],
        "ans": 1,
        "exp": "By chain rule: d/dx[sin(x²)] = cos(x²) · 2x = 2x cos(x²)."
      },
      {
        "q": "If y = log(cos eˣ), then dy/dx is:",
        "opts": [
          "−eˣ tan(eˣ)",
          "eˣ tan(eˣ)",
          "−tan(eˣ)",
          "eˣ sec(eˣ)"
        ],
        "ans": 0,
        "exp": "dy/dx = (1/cos eˣ)(−sin eˣ)(eˣ) = −eˣ tan(eˣ)."
      },
      {
        "q": "If y = e^(log x) for x > 0, then dy/dx is:",
        "opts": [
          "eˣ",
          "1/x",
          "1",
          "0"
        ],
        "ans": 2,
        "exp": "e^(log x) = x, so dy/dx = 1."
      },
      {
        "q": "If x = a t² and y = 2at, then dy/dx is:",
        "opts": [
          "t",
          "1/t",
          "2t",
          "1/(2t)"
        ],
        "ans": 1,
        "exp": "dy/dt = 2a and dx/dt = 2at ⇒ dy/dx = (2a)/(2at) = 1/t."
      },
      {
        "q": "The derivative of tan⁻¹(x) with respect to x is:",
        "opts": [
          "1/(1 − x²)",
          "1/(1 + x²)",
          "1/√(1 − x²)",
          "−1/(1 + x²)"
        ],
        "ans": 1,
        "exp": "Standard derivative: d/dx(tan⁻¹ x) = 1/(1 + x²)."
      },
      {
        "q": "If y = x³, then d²y/dx² at x = 2 is:",
        "opts": [
          "6",
          "12",
          "8",
          "24"
        ],
        "ans": 1,
        "exp": "dy/dx = 3x², d²y/dx² = 6x; at x = 2, value is 6(2) = 12."
      },
      {
        "q": "If y = 5 cos x − 3 sin x, then d²y/dx² + y equals:",
        "opts": [
          "1",
          "−1",
          "0",
          "2y"
        ],
        "ans": 2,
        "exp": "d²y/dx² = −5 cos x + 3 sin x = −y, so d²y/dx² + y = 0."
      },
      {
        "q": "The rate of change of the area of a circle with respect to its radius r at r = 5 cm is:",
        "opts": [
          "5π cm²/cm",
          "10π cm²/cm",
          "25π cm²/cm",
          "20π cm²/cm"
        ],
        "ans": 1,
        "exp": "A = πr² ⇒ dA/dr = 2πr; at r = 5, dA/dr = 10π."
      },
      {
        "q": "The function f(x) = x² − 4x + 6 is strictly increasing on the interval:",
        "opts": [
          "(−∞, 2)",
          "(2, ∞)",
          "(−∞, 4)",
          "(−2, 2)"
        ],
        "ans": 1,
        "exp": "f'(x) = 2x − 4 > 0 for x > 2."
      },
      {
        "q": "The slope of the tangent to the curve y = x³ − x at x = 2 is:",
        "opts": [
          "11",
          "12",
          "10",
          "7"
        ],
        "ans": 0,
        "exp": "dy/dx = 3x² − 1; at x = 2, slope = 3(4) − 1 = 11."
      },
      {
        "q": "The minimum value of f(x) = (2x − 1)² + 3 for x ∈ R is:",
        "opts": [
          "0",
          "1",
          "3",
          "−3"
        ],
        "ans": 2,
        "exp": "Since (2x − 1)² ≥ 0, the minimum value is 0 + 3 = 3 at x = 1/2."
      },
      {
        "q": "The function f(x) = e^(2x) on R is:",
        "opts": [
          "Strictly increasing",
          "Strictly decreasing",
          "Constant",
          "Neither increasing nor decreasing"
        ],
        "ans": 0,
        "exp": "f'(x) = 2e^(2x) > 0 for all x ∈ R, so f is strictly increasing."
      },
      {
        "q": "The critical point of f(x) = x² − 6x + 5 is at x =",
        "opts": [
          "−3",
          "3",
          "5",
          "6"
        ],
        "ans": 1,
        "exp": "f'(x) = 2x − 6 = 0 ⇒ x = 3."
      },
      {
        "q": "The maximum value of sin x + cos x for x ∈ R is:",
        "opts": [
          "1",
          "2",
          "√2",
          "1/√2"
        ],
        "ans": 2,
        "exp": "sin x + cos x = √2 sin(x + π/4), whose maximum value is √2."
      }
    ],
    "short": [
      {
        "q": "Show that the relation R on the set Z of integers given by R = {(a, b) : 2 divides (a − b)} is an equivalence relation.",
        "marks": 2,
        "ans": "Reflexive: a − a = 0 is divisible by 2 ⇒ (a,a)∈R. Symmetric: if 2|(a−b), then 2|(b−a) ⇒ (b,a)∈R. Transitive: if 2|(a−b) and 2|(b−c), then 2|[(a−b)+(b−c)] = (a−c) ⇒ (a,c)∈R. Hence R is an equivalence relation."
      },
      {
        "q": "Prove that 2 tan⁻¹(1/2) + tan⁻¹(1/7) = tan⁻¹(31/17).",
        "marks": 2,
        "ans": "2 tan⁻¹(1/2) = tan⁻¹((2·1/2)/(1 − 1/4)) = tan⁻¹(4/3). Then tan⁻¹(4/3) + tan⁻¹(1/7) = tan⁻¹((4/3 + 1/7)/(1 − 4/21)) = tan⁻¹((31/21)/(17/21)) = tan⁻¹(31/17)."
      },
      {
        "q": "Find x and y if 2[[1, 3], [0, x]] + [[y, 0], [1, 2]] = [[5, 6], [1, 8]].",
        "marks": 2,
        "ans": "[[2+y, 6], [1, 2x+2]] = [[5, 6], [1, 8]] ⇒ 2 + y = 5 ⇒ y = 3, and 2x + 2 = 8 ⇒ x = 3."
      },
      {
        "q": "Express the matrix A = [[3, 5], [1, −1]] as the sum of a symmetric and a skew-symmetric matrix.",
        "marks": 2,
        "ans": "P = (1/2)(A + Aᵀ) = [[3, 3], [3, −1]] (symmetric); Q = (1/2)(A − Aᵀ) = [[0, 2], [−2, 0]] (skew-symmetric). Check: P + Q = [[3, 5], [1, −1]] = A."
      },
      {
        "q": "Using determinants, find the equation of the line joining A(1, 3) and B(0, 0).",
        "marks": 2,
        "ans": "det([[x, y, 1], [1, 3, 1], [0, 0, 1]]) = 0 ⇒ 3x − y = 0 ⇒ y = 3x."
      },
      {
        "q": "Find the adjoint and inverse of A = [[2, 3], [1, 4]].",
        "marks": 2,
        "ans": "|A| = 8 − 3 = 5 ≠ 0. adj(A) = [[4, −3], [−1, 2]]. A⁻¹ = (1/5)[[4, −3], [−1, 2]]."
      },
      {
        "q": "Find dy/dx if x² + xy + y² = 100.",
        "marks": 2,
        "ans": "Differentiating w.r.t. x: 2x + (x dy/dx + y) + 2y dy/dx = 0 ⇒ (x + 2y) dy/dx = −(2x + y) ⇒ dy/dx = −(2x + y)/(x + 2y)."
      },
      {
        "q": "Differentiate y = x^(sin x) (x > 0) with respect to x.",
        "marks": 2,
        "ans": "log y = sin x · log x ⇒ (1/y)(dy/dx) = (sin x)/x + cos x · log x ⇒ dy/dx = x^(sin x) [(sin x)/x + cos x · log x]."
      },
      {
        "q": "Find the intervals in which f(x) = 2x³ − 3x² − 36x + 7 is strictly increasing or strictly decreasing.",
        "marks": 2,
        "ans": "f'(x) = 6x² − 6x − 36 = 6(x − 3)(x + 2). Critical points x = −2, 3. Strictly increasing on (−∞, −2) ∪ (3, ∞); strictly decreasing on (−2, 3)."
      },
      {
        "q": "The radius of a balloon is increasing at 2 cm/s. Find the rate at which its surface area is increasing when radius is 7 cm.",
        "marks": 2,
        "ans": "S = 4πr² ⇒ dS/dt = 8πr(dr/dt) = 8π(7)(2) = 112π cm²/s (≈ 352 cm²/s taking π = 22/7)."
      }
    ],
    "long": [
      {
        "q": "Solve the following system of linear equations by matrix method: x − y + 2z = 7, 3x + 4y − 5z = −5, 2x − y + 3z = 12.",
        "marks": 5,
        "ans": "AX = B with A = [[1,−1,2],[3,4,−5],[2,−1,3]], B = [7,−5,12]ᵀ. |A| = 1(12−5) + 1(9+10) + 2(−3−8) = 7 + 19 − 22 = 4 ≠ 0. Cofactor transpose adj(A) = [[7,1,−3],[−19,−1,11],[−11,−1,7]]. X = (1/4)adj(A)B = (1/4)[8, 4, 12]ᵀ = [2, 1, 3]ᵀ. Verify: 2−1+6=7, 6+4−15=−5, 4−1+9=12. Answer: x = 2, y = 1, z = 3."
      },
      {
        "q": "If y = (tan⁻¹ x)², prove that (x² + 1)² y₂ + 2x(x² + 1) y₁ = 2.",
        "marks": 5,
        "ans": "y₁ = 2(tan⁻¹ x)/(1 + x²) ⇒ (1 + x²) y₁ = 2 tan⁻¹ x. Differentiating again w.r.t. x: (1 + x²) y₂ + 2x y₁ = 2/(1 + x²). Multiplying both sides by (1 + x²): (x² + 1)² y₂ + 2x(x² + 1) y₁ = 2. Q.E.D."
      },
      {
        "q": "Prove that the volume of the largest cone that can be inscribed in a sphere of radius R is 8/27 of the volume of the sphere.",
        "marks": 5,
        "ans": "Let cone height h = R + x, base radius r = √(R² − x²). V = (1/3)πr²h = (1/3)π(R² − x²)(R + x). dV/dx = (1/3)π[(R² − x²) − 2x(R + x)] = (1/3)π(R + x)(R − 3x) = 0 ⇒ x = R/3 (since x > −R). d²V/dx² at x = R/3 is −(4/3)πR < 0 (maximum). V_max = (1/3)π(8R²/9)(4R/3) = (8/27)·(4/3)πR³."
      },
      {
        "q": "Show that the function f : R − {3} → R − {1} defined by f(x) = (x − 2)/(x − 3) is bijective (one-one and onto), and find f⁻¹(x).",
        "marks": 5,
        "ans": "One-one: (x₁−2)/(x₁−3) = (x₂−2)/(x₂−3) ⇒ x₁x₂ − 3x₁ − 2x₂ + 6 = x₁x₂ − 2x₁ − 3x₂ + 6 ⇒ x₁ = x₂. Onto: for any y ∈ R − {1}, set y = (x−2)/(x−3) ⇒ x(y−1) = 3y − 2 ⇒ x = (3y−2)/(y−1) ≠ 3 (since 3y−2 = 3y−3 is impossible). Hence f is bijective and f⁻¹(x) = (3x − 2)/(x − 1)."
      }
    ]
  },
  "B12-03": {
    "objGiven": 40,
    "objAttempt": 20,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 4,
    "longAttempt": 2,
    "objective": [
      {
        "q": "The SI unit of electric permittivity of free space (ε₀) is:",
        "opts": [
          "C² N⁻¹ m⁻²",
          "N m² C⁻²",
          "C N⁻¹ m⁻²",
          "N m C⁻²"
        ],
        "ans": 0,
        "exp": "From F = q₁q₂/(4πε₀r²), ε₀ has unit C² N⁻¹ m⁻² (or F m⁻¹)."
      },
      {
        "q": "The minimum possible magnitude of free electric charge on any body is:",
        "opts": [
          "1 C",
          "1.6 × 10⁻¹⁹ C",
          "9.1 × 10⁻³¹ C",
          "8.85 × 10⁻¹² C"
        ],
        "ans": 1,
        "exp": "By quantisation of charge, q = ±ne where e = 1.6 × 10⁻¹⁹ C."
      },
      {
        "q": "The electric field intensity E inside a uniformly charged hollow spherical conducting shell is:",
        "opts": [
          "kQ/R²",
          "kQ/r²",
          "Zero",
          "Infinite"
        ],
        "ans": 2,
        "exp": "Since enclosed charge inside a hollow conducting shell is zero, E = 0 everywhere inside."
      },
      {
        "q": "The torque τ acting on an electric dipole of moment p in a uniform electric field E is:",
        "opts": [
          "p · E",
          "p × E",
          "p / E",
          "E × p"
        ],
        "ans": 1,
        "exp": "τ = p × E, with magnitude pE sin θ."
      },
      {
        "q": "According to Gauss's law, the total electric flux through a closed surface enclosing charge q is:",
        "opts": [
          "q ε₀",
          "q / ε₀",
          "ε₀ / q",
          "4πq"
        ],
        "ans": 1,
        "exp": "Φ = ∮ E · dA = q_enclosed / ε₀."
      },
      {
        "q": "The electric potential V due to a point charge q at distance r in vacuum is:",
        "opts": [
          "q / (4πε₀r²)",
          "q / (4πε₀r)",
          "q r / (4πε₀)",
          "q² / (4πε₀r)"
        ],
        "ans": 1,
        "exp": "V = (1 / 4πε₀)(q / r), which falls as 1/r."
      },
      {
        "q": "The work done in moving a charge q along an equipotential surface is:",
        "opts": [
          "qV",
          "qE",
          "Zero",
          "Infinite"
        ],
        "ans": 2,
        "exp": "Potential difference ΔV = 0 between any two points on an equipotential surface, so W = qΔV = 0."
      },
      {
        "q": "Three capacitors of 3 μF each are connected in series. Their equivalent capacitance is:",
        "opts": [
          "9 μF",
          "3 μF",
          "1 μF",
          "1/3 μF"
        ],
        "ans": 2,
        "exp": "1/C_eq = 1/3 + 1/3 + 1/3 = 1 ⇒ C_eq = 1 μF."
      },
      {
        "q": "The energy stored in a capacitor of capacitance C charged to potential V is:",
        "opts": [
          "CV",
          "½ CV²",
          "CV²",
          "½ C²V"
        ],
        "ans": 1,
        "exp": "Electrostatic energy U = ½ CV² = Q²/(2C) = ½ QV."
      },
      {
        "q": "When a dielectric slab of constant K is completely inserted between the plates of an isolated parallel-plate capacitor, its capacitance:",
        "opts": [
          "Increases K times",
          "Decreases K times",
          "Remains unchanged",
          "Becomes zero"
        ],
        "ans": 0,
        "exp": "C' = K C₀, so capacitance increases by a factor K."
      },
      {
        "q": "The SI unit of specific resistance (resistivity ρ) is:",
        "opts": [
          "Ω",
          "Ω m",
          "Ω m⁻¹",
          "Ω⁻¹ m⁻¹"
        ],
        "ans": 1,
        "exp": "From R = ρl/A, ρ = RA/l has SI unit Ω m."
      },
      {
        "q": "Kirchhoff's junction rule (first law) is based on the conservation of:",
        "opts": [
          "Energy",
          "Charge",
          "Momentum",
          "Mass"
        ],
        "ans": 1,
        "exp": "Sum of currents entering a junction equals sum leaving — conservation of electric charge."
      },
      {
        "q": "Kirchhoff's loop rule (second law) is based on the conservation of:",
        "opts": [
          "Charge",
          "Energy",
          "Angular momentum",
          "Current"
        ],
        "ans": 1,
        "exp": "Algebraic sum of potential changes around a closed loop is zero — conservation of energy."
      },
      {
        "q": "A wire of resistance 4 Ω is stretched to double its length (volume constant). Its new resistance is:",
        "opts": [
          "4 Ω",
          "8 Ω",
          "16 Ω",
          "2 Ω"
        ],
        "ans": 2,
        "exp": "When length doubles at constant volume, area halves; R' = ρ(2l)/(A/2) = 4R = 16 Ω."
      },
      {
        "q": "The relation between drift velocity v_d and electric field E in a conductor is (μ = mobility):",
        "opts": [
          "v_d = μ / E",
          "v_d = μ E",
          "v_d = E / μ",
          "v_d = μ E²"
        ],
        "ans": 1,
        "exp": "Mobility is defined as μ = |v_d| / E, so v_d = μE."
      },
      {
        "q": "A Wheatstone bridge with resistances P, Q, R, S is balanced when:",
        "opts": [
          "P/Q = R/S",
          "P·Q = R·S",
          "P + Q = R + S",
          "P/R = S/Q"
        ],
        "ans": 0,
        "exp": "Balanced bridge condition: P/Q = R/S (no current through galvanometer)."
      },
      {
        "q": "The terminal potential difference V of a cell of emf E and internal resistance r supplying current I is:",
        "opts": [
          "V = E + Ir",
          "V = E − Ir",
          "V = Ir − E",
          "V = E / Ir"
        ],
        "ans": 1,
        "exp": "During discharging, V = E − Ir."
      },
      {
        "q": "The SI unit of magnetic field B is:",
        "opts": [
          "Weber",
          "Tesla",
          "Henry",
          "Farad"
        ],
        "ans": 1,
        "exp": "Tesla (T) = Wb m⁻² = N A⁻¹ m⁻¹ is the SI unit of magnetic field B."
      },
      {
        "q": "The magnetic force F on a charge q moving with velocity v in a magnetic field B is:",
        "opts": [
          "q(v · B)",
          "q(v × B)",
          "q v B cos θ",
          "q B / v"
        ],
        "ans": 1,
        "exp": "Lorentz magnetic force F = q(v × B)."
      },
      {
        "q": "A charged particle enters a uniform magnetic field perpendicular to B. Its path is:",
        "opts": [
          "A straight line",
          "A parabola",
          "A circle",
          "A hyperbola"
        ],
        "ans": 2,
        "exp": "Magnetic force is always perpendicular to velocity, providing centripetal force for uniform circular motion."
      },
      {
        "q": "The magnetic field at the centre of a circular coil of radius R carrying current I (1 turn) is:",
        "opts": [
          "μ₀I / (2πR)",
          "μ₀I / (2R)",
          "μ₀I / (4πR)",
          "μ₀IR / 2"
        ],
        "ans": 1,
        "exp": "By Biot-Savart law, B = μ₀I / (2R) at the centre of a circular loop."
      },
      {
        "q": "Two long parallel conductors carrying currents in the SAME direction:",
        "opts": [
          "Repel each other",
          "Attract each other",
          "Exert no force on each other",
          "Rotate about their midpoint"
        ],
        "ans": 1,
        "exp": "Parallel currents in the same direction attract; in opposite directions they repel."
      },
      {
        "q": "To convert a moving-coil galvanometer into an ammeter, we connect:",
        "opts": [
          "A high resistance in series",
          "A low resistance (shunt) in parallel",
          "A high resistance in parallel",
          "A low resistance in series"
        ],
        "ans": 1,
        "exp": "A small shunt resistance in parallel bypasses most current and lowers the effective resistance."
      },
      {
        "q": "To convert a moving-coil galvanometer into a voltmeter, we connect:",
        "opts": [
          "A high resistance in series",
          "A low resistance in parallel",
          "A low resistance in series",
          "A capacitor in parallel"
        ],
        "ans": 0,
        "exp": "A high resistance in series limits current and increases the voltage range."
      },
      {
        "q": "Ampere's circuital law is expressed as:",
        "opts": [
          "∮ B · dl = μ₀ I",
          "∮ B · dA = μ₀ I",
          "∮ E · dl = μ₀ I",
          "∮ B · dl = I / μ₀"
        ],
        "ans": 0,
        "exp": "Line integral of B around a closed loop equals μ₀ times the enclosed current."
      },
      {
        "q": "The magnetic susceptibility χ of a diamagnetic substance is:",
        "opts": [
          "Large and positive",
          "Small and positive",
          "Small and negative",
          "Infinite"
        ],
        "ans": 2,
        "exp": "Diamagnetic materials (like bismuth, copper) have small negative susceptibility (−1 ≤ χ < 0)."
      },
      {
        "q": "The net magnetic flux through any closed surface is always:",
        "opts": [
          "μ₀ m",
          "Zero",
          "B A",
          "Infinite"
        ],
        "ans": 1,
        "exp": "Gauss's law for magnetism: ∮ B · dA = 0 because magnetic monopoles do not exist."
      },
      {
        "q": "Which of the following is a ferromagnetic material?",
        "opts": [
          "Aluminium",
          "Bismuth",
          "Iron",
          "Copper"
        ],
        "ans": 2,
        "exp": "Iron, cobalt and nickel are strongly attracted by magnets (ferromagnetic)."
      },
      {
        "q": "The angle of dip (inclination) at the Earth's magnetic poles is:",
        "opts": [
          "0°",
          "45°",
          "90°",
          "180°"
        ],
        "ans": 2,
        "exp": "At magnetic poles, Earth's magnetic field is vertical, so angle of dip is 90° (and 0° at the magnetic equator)."
      },
      {
        "q": "Lenz's law is a direct consequence of the law of conservation of:",
        "opts": [
          "Charge",
          "Momentum",
          "Energy",
          "Mass"
        ],
        "ans": 2,
        "exp": "Induced emf opposes the cause producing it; mechanical work done against this opposition converts into electrical energy."
      },
      {
        "q": "The SI unit of self-inductance (L) is:",
        "opts": [
          "Tesla",
          "Weber",
          "Henry",
          "Ohm"
        ],
        "ans": 2,
        "exp": "1 Henry (H) = 1 Wb A⁻¹ = 1 V s A⁻¹."
      },
      {
        "q": "Faraday's law of electromagnetic induction gives induced emf as:",
        "opts": [
          "e = −N (dΦ/dt)",
          "e = N Φ t",
          "e = −N (dt/dΦ)",
          "e = Φ / N"
        ],
        "ans": 0,
        "exp": "Induced emf equals the negative rate of change of magnetic flux linkage."
      },
      {
        "q": "The magnetic energy stored in an inductor of inductance L carrying current I is:",
        "opts": [
          "½ LI",
          "½ LI²",
          "LI²",
          "½ L²I"
        ],
        "ans": 1,
        "exp": "U_B = ½ L I²."
      },
      {
        "q": "A step-up transformer increases:",
        "opts": [
          "AC voltage",
          "DC voltage",
          "AC frequency",
          "Total power"
        ],
        "ans": 0,
        "exp": "A step-up transformer (N_s > N_p) increases AC voltage and decreases current while keeping frequency constant."
      },
      {
        "q": "In India, the standard frequency of domestic AC supply is:",
        "opts": [
          "25 Hz",
          "50 Hz",
          "60 Hz",
          "100 Hz"
        ],
        "ans": 1,
        "exp": "Domestic AC mains in India operates at 220 V (rms), 50 Hz."
      },
      {
        "q": "The relation between peak current I₀ and rms current I_rms for sinusoidal AC is:",
        "opts": [
          "I_rms = I₀ / √2",
          "I_rms = √2 I₀",
          "I_rms = I₀ / 2",
          "I_rms = 2 I₀"
        ],
        "ans": 0,
        "exp": "For sinusoidal AC, I_rms = I₀ / √2 ≈ 0.707 I₀."
      },
      {
        "q": "The inductive reactance X_L of an inductor L for AC of angular frequency ω is:",
        "opts": [
          "1 / (ωL)",
          "ωL",
          "ω²L",
          "L / ω"
        ],
        "ans": 1,
        "exp": "X_L = ωL = 2πfL."
      },
      {
        "q": "In a purely capacitive AC circuit, the current:",
        "opts": [
          "Lags the voltage by π/2",
          "Leads the voltage by π/2",
          "Is in phase with voltage",
          "Leads the voltage by π"
        ],
        "ans": 1,
        "exp": "In a pure capacitor, current leads voltage by 90° (π/2)."
      },
      {
        "q": "At resonance in a series LCR circuit, the impedance Z is minimum and equals:",
        "opts": [
          "ωL",
          "1/(ωC)",
          "R",
          "√(R² + X_L²)"
        ],
        "ans": 2,
        "exp": "At resonance X_L = X_C, so Z = √(R² + (X_L − X_C)²) = R."
      },
      {
        "q": "The power factor (cos φ) of a purely inductive or purely capacitive AC circuit is:",
        "opts": [
          "1",
          "0.5",
          "0",
          "√2"
        ],
        "ans": 2,
        "exp": "Phase difference φ = 90°, so cos φ = cos 90° = 0 (wattless current)."
      }
    ],
    "short": [
      {
        "q": "State Coulomb's law in vector form and define 1 coulomb.",
        "marks": 2,
        "ans": "F₁₂ = (1/4πε₀)(q₁q₂/r²) r̂₂₁. One coulomb is the charge that repels an equal and identical charge placed 1 m away in vacuum with a force of 9 × 10⁹ N."
      },
      {
        "q": "Write two properties of electric field lines.",
        "marks": 2,
        "ans": "(1) They start from positive charges and end on negative charges without forming closed loops. (2) Two electric field lines never intersect each other (otherwise there would be two directions of E at one point)."
      },
      {
        "q": "A 6 μF capacitor is charged by a 100 V supply. Calculate the electrostatic energy stored in it.",
        "marks": 2,
        "ans": "U = ½ CV² = ½ × (6 × 10⁻⁶) × (100)² = 3 × 10⁻⁶ × 10⁴ = 0.03 J (30 mJ)."
      },
      {
        "q": "Define drift velocity and write the relation between electric current I and drift velocity v_d.",
        "marks": 2,
        "ans": "Drift velocity is the average constant velocity acquired by free electrons in a conductor under an applied electric field. Relation: I = n e A v_d."
      },
      {
        "q": "State Biot-Savart law in vector form.",
        "marks": 2,
        "ans": "dB = (μ₀ / 4π) · [I (dl × r̂) / r²] = (μ₀ / 4π) · [I (dl × r) / r³], where μ₀/4π = 10⁻⁷ T m A⁻¹."
      },
      {
        "q": "Define Lorentz force and write its mathematical expression.",
        "marks": 2,
        "ans": "The total force experienced by a charge q moving with velocity v in a region having both electric field E and magnetic field B: F = q(E + v × B)."
      },
      {
        "q": "Write two differences between paramagnetic and diamagnetic substances.",
        "marks": 2,
        "ans": "(1) Diamagnetic substances are weakly repelled by magnets (χ small & negative); paramagnetic substances are weakly attracted (χ small & positive). (2) Diamagnetic susceptibility is temperature-independent; paramagnetic χ varies inversely with T (Curie's law)."
      },
      {
        "q": "Define self-induction and give the formula for self-inductance of a long solenoid.",
        "marks": 2,
        "ans": "Self-induction is the phenomenon in which an opposing emf is induced in a coil when the current through it changes. For a long solenoid: L = μ₀ n² A l = μ₀ N² A / l."
      },
      {
        "q": "What are eddy currents? Mention one application.",
        "marks": 2,
        "ans": "Eddy currents are circulating currents induced in bulk conducting pieces when subjected to changing magnetic flux. Application: electromagnetic braking in trains / induction furnace / dead-beat galvanometer."
      },
      {
        "q": "Calculate the resonant frequency of a series LCR circuit with L = 2 H and C = 32 μF.",
        "marks": 2,
        "ans": "ω₀ = 1/√(LC) = 1/√(2 × 32 × 10⁻⁶) = 1/√(64 × 10⁻⁶) = 1/(8 × 10⁻³) = 125 rad/s. f₀ = ω₀/(2π) = 125/(2π) ≈ 19.9 Hz."
      }
    ],
    "long": [
      {
        "q": "State Gauss's theorem in electrostatics. Use it to derive the expression for electric field intensity due to an infinitely long straight uniformly charged wire of linear charge density λ.",
        "marks": 5,
        "ans": "Gauss's law: Φ = ∮ E · dA = q_enc / ε₀. Consider a coaxial cylindrical Gaussian surface of radius r and length l. Flux through flat ends = 0 (E ⊥ dA); flux through curved surface = E(2πrl). Enclosed charge q = λl. Hence E(2πrl) = λl/ε₀ ⇒ E = λ / (2πε₀r) radially outward for λ > 0."
      },
      {
        "q": "Derive the expression for the capacitance of a parallel-plate capacitor when a dielectric slab of thickness t (t < d) and dielectric constant K is introduced between the plates.",
        "marks": 5,
        "ans": "Electric field in air gap (thickness d − t): E₀ = σ/ε₀; in dielectric (thickness t): E = σ/(Kε₀). Potential difference V = E₀(d − t) + E t = (σ/ε₀)[d − t + t/K] = (Q / Aε₀)[d − t(1 − 1/K)]. Therefore C = Q/V = ε₀A / [d − t(1 − 1/K)]. Special case t = d gives C = Kε₀A/d."
      },
      {
        "q": "Explain the principle, construction and working of a moving-coil galvanometer. Define current sensitivity.",
        "marks": 5,
        "ans": "Principle: A current-carrying coil in a radial uniform magnetic field experiences a deflecting torque τ = NIBA. Construction: rectangular coil wound on soft-iron core, radial concave pole pieces, phosphor-bronze suspension and hairspring. At equilibrium, NIBA = kφ ⇒ I = (k/NBA)φ, so φ ∝ I. Current sensitivity S_I = φ/I = NBA/k (rad A⁻¹)."
      },
      {
        "q": "Explain the principle, construction and working of a transformer. Mention any three causes of energy loss in a transformer and how they are minimised.",
        "marks": 5,
        "ans": "Principle: Mutual induction between primary (N_p) and secondary (N_s) coils on a laminated soft-iron core. Transformation ratio: V_s/V_p = N_s/N_p = I_p/I_s (ideal). Energy losses: (1) Eddy current loss → minimised by laminated core; (2) Hysteresis loss → soft iron with narrow loop; (3) Copper (I²R) loss → thick copper wire; (4) Flux leakage → winding coils over each other."
      }
    ]
  },
  "B12-04": {
    "objGiven": 40,
    "objAttempt": 20,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 4,
    "longAttempt": 2,
    "objective": [
      {
        "q": "The number of atoms per unit cell in a body-centred cubic (bcc) crystal is:",
        "opts": [
          "1",
          "2",
          "4",
          "6"
        ],
        "ans": 1,
        "exp": "bcc has 8 corner atoms (8 × 1/8 = 1) + 1 body-centre atom = 2 atoms per unit cell."
      },
      {
        "q": "Which point defect decreases the density of an ionic crystal?",
        "opts": [
          "Frenkel defect",
          "Schottky defect",
          "Metal excess defect",
          "Interstitial defect"
        ],
        "ans": 1,
        "exp": "In Schottky defect, equal numbers of cations and anions are missing from lattice sites, reducing density."
      },
      {
        "q": "The packing efficiency of a face-centred cubic (fcc / ccp) lattice is:",
        "opts": [
          "52.4%",
          "68%",
          "74%",
          "80%"
        ],
        "ans": 2,
        "exp": "Packing efficiency: simple cubic 52.4%, bcc 68%, fcc/hcp 74%."
      },
      {
        "q": "Which crystal shows BOTH Schottky and Frenkel defects?",
        "opts": [
          "NaCl",
          "KCl",
          "AgBr",
          "CsCl"
        ],
        "ans": 2,
        "exp": "Silver bromide (AgBr) exhibits both Schottky and Frenkel defects."
      },
      {
        "q": "The number of Bravais lattices possible in crystal systems is:",
        "opts": [
          "7",
          "14",
          "21",
          "32"
        ],
        "ans": 1,
        "exp": "There are 7 crystal systems and 14 Bravais lattices."
      },
      {
        "q": "Which concentration term is independent of temperature?",
        "opts": [
          "Molarity (M)",
          "Normality (N)",
          "Molality (m)",
          "Mass by volume %"
        ],
        "ans": 2,
        "exp": "Molality (mol/kg of solvent) involves only masses, so it is independent of temperature."
      },
      {
        "q": "According to Raoult's law, the relative lowering of vapour pressure of a dilute solution of a non-volatile solute equals:",
        "opts": [
          "Molarity of solute",
          "Mole fraction of solute",
          "Mole fraction of solvent",
          "Molality of solute"
        ],
        "ans": 1,
        "exp": "(p° − p)/p° = χ_solute."
      },
      {
        "q": "Which of the following is NOT a colligative property?",
        "opts": [
          "Osmotic pressure",
          "Elevation of boiling point",
          "Depression of freezing point",
          "Optical activity"
        ],
        "ans": 3,
        "exp": "Colligative properties depend only on the number of solute particles; optical activity depends on molecular chirality."
      },
      {
        "q": "The van't Hoff factor (i) for complete dissociation of K₂SO₄ in aqueous solution is:",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 2,
        "exp": "K₂SO₄ → 2 K⁺ + SO₄²⁻ gives 3 ions per formula unit, so i = 3."
      },
      {
        "q": "Isotonic solutions have the same:",
        "opts": [
          "Density",
          "Osmotic pressure",
          "Viscosity",
          "Boiling point always"
        ],
        "ans": 1,
        "exp": "Isotonic solutions exert the same osmotic pressure at a given temperature."
      },
      {
        "q": "The charge carried by 1 mole of electrons (1 Faraday) is approximately:",
        "opts": [
          "9650 C",
          "96500 C",
          "1.6 × 10⁻¹⁹ C",
          "6.022 × 10²³ C"
        ],
        "ans": 1,
        "exp": "1 F = N_A · e ≈ 96487 C mol⁻¹ ≈ 96500 C mol⁻¹."
      },
      {
        "q": "According to Faraday's first law of electrolysis, the mass w deposited at an electrode is:",
        "opts": [
          "w = Z I t",
          "w = Z / (I t)",
          "w = I t / Z",
          "w = Z I / t"
        ],
        "ans": 0,
        "exp": "w = Z Q = Z I t."
      },
      {
        "q": "The SI unit of molar conductivity (Λ_m) is:",
        "opts": [
          "S m⁻¹",
          "S m² mol⁻¹",
          "Ω m",
          "S mol⁻¹"
        ],
        "ans": 1,
        "exp": "Λ_m = κ / c has SI unit S m² mol⁻¹ (commonly S cm² mol⁻¹)."
      },
      {
        "q": "The standard electrode potential of the Standard Hydrogen Electrode (SHE) at all temperatures is taken as:",
        "opts": [
          "+1.00 V",
          "−1.00 V",
          "0.00 V",
          "+0.76 V"
        ],
        "ans": 2,
        "exp": "By convention, E°(H⁺/H₂) = 0.00 V."
      },
      {
        "q": "In a Daniel cell (Zn | Zn²⁺ || Cu²⁺ | Cu), oxidation takes place at:",
        "opts": [
          "Zinc anode",
          "Copper cathode",
          "Salt bridge",
          "Both electrodes"
        ],
        "ans": 0,
        "exp": "Zn → Zn²⁺ + 2e⁻ occurs at the zinc anode."
      },
      {
        "q": "The unit of the rate constant k for a first-order reaction is:",
        "opts": [
          "mol L⁻¹ s⁻¹",
          "s⁻¹",
          "L mol⁻¹ s⁻¹",
          "L² mol⁻² s⁻¹"
        ],
        "ans": 1,
        "exp": "For order n, unit of k is (mol L⁻¹)^(1−n) s⁻¹; for n = 1, unit is s⁻¹."
      },
      {
        "q": "The half-life (t₁/₂) of a first-order reaction is:",
        "opts": [
          "Directly proportional to [R]₀",
          "Inversely proportional to [R]₀",
          "Independent of initial concentration [R]₀",
          "Proportional to [R]₀²"
        ],
        "ans": 2,
        "exp": "t₁/₂ = 0.693 / k, independent of initial concentration [R]₀."
      },
      {
        "q": "For a first-order reaction with rate constant k = 0.693 min⁻¹, the half-life is:",
        "opts": [
          "0.5 min",
          "1 min",
          "2 min",
          "10 min"
        ],
        "ans": 1,
        "exp": "t₁/₂ = 0.693 / 0.693 = 1 min."
      },
      {
        "q": "A catalyst increases the rate of a chemical reaction by:",
        "opts": [
          "Increasing activation energy",
          "Lowering activation energy",
          "Changing ΔG of the reaction",
          "Increasing equilibrium constant"
        ],
        "ans": 1,
        "exp": "A catalyst provides an alternative pathway with lower activation energy E_a."
      },
      {
        "q": "The Arrhenius equation relating rate constant k and temperature T is:",
        "opts": [
          "k = A e^(−E_a / RT)",
          "k = A e^(+E_a / RT)",
          "k = E_a / RT",
          "k = A R T / E_a"
        ],
        "ans": 0,
        "exp": "k = A exp(−E_a / RT)."
      },
      {
        "q": "Physical adsorption (physisorption) involves which type of forces?",
        "opts": [
          "Covalent bonds",
          "Ionic bonds",
          "Weak van der Waals forces",
          "Metallic bonds"
        ],
        "ans": 2,
        "exp": "Physisorption arises due to weak van der Waals forces and is reversible."
      },
      {
        "q": "Scattering of light by colloidal particles is known as:",
        "opts": [
          "Brownian movement",
          "Tyndall effect",
          "Electrophoresis",
          "Dialysis"
        ],
        "ans": 1,
        "exp": "Tyndall effect is the scattering of a beam of light by colloidal particles."
      },
      {
        "q": "Milk is an example of which type of colloid?",
        "opts": [
          "Aerosol",
          "Emulsion (oil in water)",
          "Gel",
          "Solid sol"
        ],
        "ans": 1,
        "exp": "Milk is an oil-in-water (liquid fat dispersed in liquid water) emulsion."
      },
      {
        "q": "According to the Hardy-Schulze rule, which ion is most effective in coagulating a negatively charged As₂S₃ sol?",
        "opts": [
          "Na⁺",
          "Ba²⁺",
          "Al³⁺",
          "Cl⁻"
        ],
        "ans": 2,
        "exp": "Coagulating power increases with valency of the oppositely charged ion: Al³⁺ > Ba²⁺ > Na⁺."
      },
      {
        "q": "Which method is used for concentrating sulphide ores like galena (PbS) and zinc blende (ZnS)?",
        "opts": [
          "Magnetic separation",
          "Froth floatation",
          "Hydraulic washing",
          "Leaching"
        ],
        "ans": 1,
        "exp": "Froth floatation is based on preferential wetting of sulphide ore particles by pine oil."
      },
      {
        "q": "Bauxite (Al₂O₃·xH₂O) is the chief ore of:",
        "opts": [
          "Iron",
          "Copper",
          "Aluminium",
          "Zinc"
        ],
        "ans": 2,
        "exp": "Aluminium is extracted from bauxite via Bayer's process and Hall-Héroult electrolysis."
      },
      {
        "q": "Heating a carbonate ore strongly in the absence or limited supply of air to convert it into oxide is called:",
        "opts": [
          "Roasting",
          "Calcination",
          "Smelting",
          "Zone refining"
        ],
        "ans": 1,
        "exp": "Calcination heats carbonate/hydrated ores in limited/absent air; roasting is for sulphide ores in excess air."
      },
      {
        "q": "Zone refining is based on the principle that:",
        "opts": [
          "Impurities are more soluble in the melt than in the solid state",
          "Metal is volatile",
          "Impurities are magnetic",
          "Metal forms a carbonyl"
        ],
        "ans": 0,
        "exp": "Zone refining produces ultra-pure Si, Ge, Ga because impurities prefer the molten zone."
      },
      {
        "q": "In Haber's process for manufacture of ammonia, the catalyst used is:",
        "opts": [
          "V₂O₅",
          "Finely divided iron with Mo/Al₂O₃ promoter",
          "Pt-Rh gauze",
          "Nickel"
        ],
        "ans": 1,
        "exp": "N₂ + 3H₂ ⇌ 2NH₃ uses iron oxide/finely divided Fe with K₂O and Al₂O₃ (or Mo) as promoter."
      },
      {
        "q": "The catalyst used in the Contact process for the oxidation of SO₂ to SO₃ is:",
        "opts": [
          "Fe",
          "V₂O₅",
          "MnO₂",
          "CuCl₂"
        ],
        "ans": 1,
        "exp": "Vanadium pentoxide (V₂O₅) catalyses 2SO₂ + O₂ ⇌ 2SO₃."
      },
      {
        "q": "Among the hydrides of Group 16 (H₂O, H₂S, H₂Se, H₂Te), which has the highest boiling point?",
        "opts": [
          "H₂S",
          "H₂Se",
          "H₂Te",
          "H₂O"
        ],
        "ans": 3,
        "exp": "Strong intermolecular hydrogen bonding gives H₂O an unusually high boiling point (373 K)."
      },
      {
        "q": "Which noble gas is the most abundant in dry atmospheric air?",
        "opts": [
          "Helium",
          "Neon",
          "Argon",
          "Xenon"
        ],
        "ans": 2,
        "exp": "Argon makes up about 0.93% of dry air, the most abundant noble gas."
      },
      {
        "q": "The shape of XeF₄ molecule according to VSEPR theory is:",
        "opts": [
          "Tetrahedral",
          "Square planar",
          "Octahedral",
          "See-saw"
        ],
        "ans": 1,
        "exp": "XeF₄ has 4 bond pairs and 2 lone pairs (sp³d² hybridisation) → square planar."
      },
      {
        "q": "Which of the following is the strongest reducing agent among Group 15 hydrides?",
        "opts": [
          "NH₃",
          "PH₃",
          "AsH₃",
          "BiH₃"
        ],
        "ans": 3,
        "exp": "M–H bond strength decreases down the group, so BiH₃ is the strongest reducing agent."
      },
      {
        "q": "Which of the following d-block elements is NOT considered a transition element (completely filled d¹⁰ in ground and common oxidation state)?",
        "opts": [
          "Fe",
          "Cu",
          "Zn",
          "Cr"
        ],
        "ans": 2,
        "exp": "Zn (3d¹⁰ 4s²) and Zn²⁺ (3d¹⁰) have completely filled d-orbitals, so Zn, Cd, Hg are not regarded as transition elements."
      },
      {
        "q": "The spin-only magnetic moment of Fe²⁺ ion (Z = 26, 3d⁶ with 4 unpaired electrons) is:",
        "opts": [
          "√15 BM",
          "√24 BM",
          "√35 BM",
          "√8 BM"
        ],
        "ans": 1,
        "exp": "μ = √(n(n+2)) = √(4 × 6) = √24 ≈ 4.90 BM."
      },
      {
        "q": "The steady decrease in atomic and ionic radii from La to Lu is known as:",
        "opts": [
          "Inert pair effect",
          "Lanthanoid contraction",
          "Shielding effect",
          "Jahn-Teller effect"
        ],
        "ans": 1,
        "exp": "Poor shielding of nuclear charge by 4f electrons causes lanthanoid contraction."
      },
      {
        "q": "The oxidation state of iron in K₄[Fe(CN)₆] is:",
        "opts": [
          "+2",
          "+3",
          "+4",
          "0"
        ],
        "ans": 0,
        "exp": "4(+1) + x + 6(−1) = 0 ⇒ x = +2."
      },
      {
        "q": "The coordination number of Co in [Co(en)₃]³⁺ (where en = ethane-1,2-diamine, bidentate) is:",
        "opts": [
          "3",
          "4",
          "6",
          "2"
        ],
        "ans": 2,
        "exp": "Each bidentate 'en' ligand donates 2 lone pairs: 3 × 2 = 6."
      },
      {
        "q": "The IUPAC name of [Pt(NH₃)₂Cl₂] is:",
        "opts": [
          "Dichloridodiammineplatinum(II)",
          "Diamminedichloridoplatinum(II)",
          "Diamminedichloridoplatinate(II)",
          "Platinum(II) diamminedichloride"
        ],
        "ans": 1,
        "exp": "Ligands in alphabetical order: ammine before chlorido; neutral complex → diamminedichloridoplatinum(II)."
      }
    ],
    "short": [
      {
        "q": "Differentiate between crystalline solids and amorphous solids (any two points).",
        "marks": 2,
        "ans": "(1) Crystalline solids have long-range order and sharp melting points; amorphous solids have short-range order and soften over a range of temperatures. (2) Crystalline solids are anisotropic; amorphous solids are isotropic."
      },
      {
        "q": "Define Henry's law and state one application.",
        "marks": 2,
        "ans": "At constant temperature, the partial pressure of a gas in vapour phase is proportional to its mole fraction in solution: p = K_H χ. Application: sealing soft-drink bottles under high CO₂ pressure / scuba-diving gas mixtures."
      },
      {
        "q": "Calculate the osmotic pressure of a 0.1 M aqueous urea solution at 300 K (R = 0.0821 L atm K⁻¹ mol⁻¹).",
        "marks": 2,
        "ans": "Urea is a non-electrolyte (i = 1). π = C R T = 0.1 × 0.0821 × 300 = 2.463 atm."
      },
      {
        "q": "State Kohlrausch's law of independent migration of ions.",
        "marks": 2,
        "ans": "Limiting molar conductivity of an electrolyte is the sum of the individual contributions of its cation and anion: Λ°_m(A_x B_y) = x λ°(A^{y+}) + y λ°(B^{x−})."
      },
      {
        "q": "Distinguish between order and molecularity of a reaction (two points).",
        "marks": 2,
        "ans": "(1) Order is an experimental quantity (can be 0, fractional or integer); molecularity is theoretical (number of colliding species in an elementary step, always a positive integer 1, 2 or 3). (2) Order applies to elementary and complex reactions; molecularity applies only to elementary reactions."
      },
      {
        "q": "Differentiate between lyophilic and lyophobic colloids (two points).",
        "marks": 2,
        "ans": "(1) Lyophilic (solvent-loving) sols are easily prepared by direct mixing and are reversible; lyophobic (solvent-hating) sols require special methods and are irreversible. (2) Lyophilic sols are quite stable; lyophobic sols easily coagulate on adding small amounts of electrolyte."
      },
      {
        "q": "Distinguish between roasting and calcination with one chemical equation each.",
        "marks": 2,
        "ans": "Roasting: heating sulphide ore in excess air (2ZnS + 3O₂ → 2ZnO + 2SO₂). Calcination: heating carbonate ore in limited/absent air (ZnCO₃ → ZnO + CO₂)."
      },
      {
        "q": "Why is H₂O a liquid whereas H₂S is a gas at room temperature?",
        "marks": 2,
        "ans": "Oxygen has high electronegativity and small atomic size, enabling strong intermolecular hydrogen bonding between H₂O molecules. Sulphur is less electronegative and larger, so H₂S has only weak dipole-dipole forces."
      },
      {
        "q": "Why do transition elements form coloured ions and act as good catalysts?",
        "marks": 2,
        "ans": "Coloured ions: presence of unpaired d-electrons allows d–d electronic transitions absorbing visible light. Catalytic activity: ability to adopt variable oxidation states and provide a large surface area for adsorption."
      },
      {
        "q": "Write the IUPAC names of: (a) K₃[Fe(CN)₆] and (b) [Co(NH₃)₅Cl]Cl₂.",
        "marks": 2,
        "ans": "(a) Potassium hexacyanidoferrate(III). (b) Pentaamminechloridocobalt(III) chloride."
      }
    ],
    "long": [
      {
        "q": "Derive the integrated rate equation and half-life expression for a first-order reaction. A first-order reaction is 75% complete in 60 minutes. Calculate its half-life.",
        "marks": 5,
        "ans": "For R → P: −d[R]/dt = k[R] ⇒ ∫ d[R]/[R] = −k∫ dt ⇒ ln([R]₀/[R]) = kt ⇒ k = (2.303/t) log([R]₀/[R]). At t = t₁/₂, [R] = [R]₀/2 ⇒ t₁/₂ = 0.693/k. Numerical: 75% complete means [R] = 0.25 [R]₀ = [R]₀/4 = (1/2)² [R]₀, which takes 2 half-lives. Thus 2 t₁/₂ = 60 min ⇒ t₁/₂ = 30 minutes."
      },
      {
        "q": "State Faraday's laws of electrolysis. What mass of copper will be deposited at the cathode when a current of 2 A is passed through CuSO₄ solution for 965 seconds? (Atomic mass of Cu = 63.5 g mol⁻¹, F = 96500 C mol⁻¹)",
        "marks": 5,
        "ans": "First law: w ∝ Q ⇒ w = ZIt. Second law: When the same quantity of electricity passes through different electrolytes, masses deposited are proportional to their chemical equivalent weights (w₁/w₂ = E₁/E₂). Numerical: Cu²⁺ + 2e⁻ → Cu (n = 2). Q = I × t = 2 × 965 = 1930 C. w = (M × Q) / (n × F) = (63.5 × 1930) / (2 × 96500) = 63.5 / 100 = 0.635 g."
      },
      {
        "q": "Describe the manufacture of sulphuric acid (H₂SO₄) by the Contact process with balanced chemical equations and favourable conditions.",
        "marks": 5,
        "ans": "Three main steps: (1) Burning sulphur/pyrites: S + O₂ → SO₂. (2) Catalytic oxidation: 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH = −196.6 kJ mol⁻¹. Favourable conditions (Le Chatelier): V₂O₅ catalyst, ~720 K temperature, ~2 bar pressure. (3) Absorption of SO₃ in conc. H₂SO₄ to form oleum: SO₃ + H₂SO₄ → H₂S₂O₇, followed by controlled dilution with water: H₂S₂O₇ + H₂O → 2H₂SO₄ (direct absorption in water is avoided as it forms acid mist)."
      },
      {
        "q": "Explain Werner's coordination theory. Using Valence Bond Theory (VBT), predict the hybridisation, geometry and magnetic behaviour of [Fe(CN)₆]⁴⁻ and [FeF₆]³⁻.",
        "marks": 5,
        "ans": "Werner's theory: Metal exhibits primary valency (ionisable, oxidation state) and secondary valency (non-ionisable, coordination number, directional giving geometry). VBT: (a) [Fe(CN)₆]⁴⁻: Fe²⁺ is 3d⁶; CN⁻ is strong-field ligand causing pairing → 0 unpaired electrons, d²sp³ (inner orbital) hybridisation, octahedral, diamagnetic. (b) [FeF₆]³⁻: Fe³⁺ is 3d⁵; F⁻ is weak-field ligand (no pairing) → 5 unpaired electrons, sp³d² (outer orbital) hybridisation, octahedral, strongly paramagnetic (μ = √35 ≈ 5.92 BM)."
      }
    ]
  },
  "B12-05": {
    "objGiven": 40,
    "objAttempt": 20,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 4,
    "longAttempt": 2,
    "objective": [
      {
        "q": "Typhoid fever in humans is caused by the bacterium:",
        "opts": [
          "Streptococcus pneumoniae",
          "Salmonella typhi",
          "Plasmodium vivax",
          "Wuchereria bancrofti"
        ],
        "ans": 1,
        "exp": "Salmonella typhi causes typhoid and is confirmed by the Widal test."
      },
      {
        "q": "Which diagnostic test is commonly used to confirm typhoid fever?",
        "opts": [
          "ELISA",
          "Widal test",
          "Mantoux test",
          "Biopsy"
        ],
        "ans": 1,
        "exp": "The Widal test detects antibodies against Salmonella typhi."
      },
      {
        "q": "The infectious stage of Plasmodium (malarial parasite) that enters the human body via female Anopheles mosquito bite is:",
        "opts": [
          "Gametocyte",
          "Sporozoite",
          "Merozoite",
          "Trophozoite"
        ],
        "ans": 1,
        "exp": "Sporozoites stored in the salivary glands of infected female Anopheles mosquitoes are injected into humans."
      },
      {
        "q": "HIV (Human Immunodeficiency Virus) primarily attacks and destroys which type of immune cells?",
        "opts": [
          "Red blood cells",
          "Helper T-lymphocytes (T_H)",
          "Platelets",
          "Eosinophils"
        ],
        "ans": 1,
        "exp": "HIV infects macrophages and helper T-cells (CD4+), causing progressive immunodeficiency."
      },
      {
        "q": "Which type of antibody is primarily involved in allergic reactions?",
        "opts": [
          "IgG",
          "IgA",
          "IgM",
          "IgE"
        ],
        "ans": 3,
        "exp": "IgE antibodies trigger mast cells to release histamine and serotonin during allergies."
      },
      {
        "q": "The property shown by normal cells by which contact with other cells inhibits their uncontrolled growth is:",
        "opts": [
          "Metastasis",
          "Contact inhibition",
          "Transformation",
          "Opioid action"
        ],
        "ans": 1,
        "exp": "Cancer cells lose the property of contact inhibition and divide uncontrollably."
      },
      {
        "q": "Morphine and heroin (smack) are obtained from the latex of which plant?",
        "opts": [
          "Cannabis sativa",
          "Erythroxylum coca",
          "Papaver somniferum",
          "Atropa belladonna"
        ],
        "ans": 2,
        "exp": "Opioids like morphine and diacetylmorphine (heroin) are extracted from the opium poppy, Papaver somniferum."
      },
      {
        "q": "Which microorganism is used for the commercial production of citric acid?",
        "opts": [
          "Acetobacter aceti",
          "Aspergillus niger",
          "Clostridium butylicum",
          "Lactobacillus"
        ],
        "ans": 1,
        "exp": "The fungus Aspergillus niger produces citric acid commercially."
      },
      {
        "q": "Cyclosporin A, used as an immunosuppressive agent in organ-transplant patients, is produced by the fungus:",
        "opts": [
          "Penicillium notatum",
          "Trichoderma polysporum",
          "Monascus purpureus",
          "Saccharomyces cerevisiae"
        ],
        "ans": 1,
        "exp": "Trichoderma polysporum produces Cyclosporin A; Monascus purpureus produces blood-cholesterol-lowering statins."
      },
      {
        "q": "The microbe used as a 'clot buster' (producing streptokinase) for removing clots from blood vessels is:",
        "opts": [
          "Streptococcus",
          "Staphylococcus",
          "Rhizobium",
          "Methanobacterium"
        ],
        "ans": 0,
        "exp": "Genetically modified Streptococcus produces streptokinase."
      },
      {
        "q": "The major constituent gas of biogas produced by methanogens is:",
        "opts": [
          "Carbon dioxide",
          "Methane (CH₄)",
          "Hydrogen sulphide",
          "Nitrogen"
        ],
        "ans": 1,
        "exp": "Methanogens like Methanobacterium produce biogas rich in methane (~50–70%) along with CO₂ and H₂."
      },
      {
        "q": "BOD stands for:",
        "opts": [
          "Biochemical Oxygen Demand",
          "Basic Oxygen Diffusion",
          "Biotic Ozone Depletion",
          "Bacterial Oxidation Density"
        ],
        "ans": 0,
        "exp": "Biochemical Oxygen Demand (BOD) measures the oxygen consumed by bacteria to oxidise organic matter in 1 litre of water."
      },
      {
        "q": "Which bacterium is used as a biocontrol agent against butterfly caterpillars?",
        "opts": [
          "Rhizobium",
          "Bacillus thuringiensis",
          "Azospirillum",
          "Nitrosomonas"
        ],
        "ans": 1,
        "exp": "Bacillus thuringiensis (Bt) produces insecticidal crystal proteins (Cry toxins) that kill lepidopteran larvae."
      },
      {
        "q": "Mycorrhiza is a symbiotic association between plant roots and fungi of which genus?",
        "opts": [
          "Glomus",
          "Nostoc",
          "Anabaena",
          "Azotobacter"
        ],
        "ans": 0,
        "exp": "Many members of genus Glomus form mycorrhiza, helping host plants absorb phosphorus from soil."
      },
      {
        "q": "Restriction endonucleases are popularly known as:",
        "opts": [
          "Molecular glue",
          "Molecular scissors",
          "Cloning vectors",
          "Bioreactors"
        ],
        "ans": 1,
        "exp": "Restriction enzymes cut DNA at specific palindromic recognition sequences; DNA ligase is molecular glue."
      },
      {
        "q": "The palindromic recognition sequence for the restriction enzyme EcoRI is:",
        "opts": [
          "5'-GAATTC-3'",
          "5'-GGATCC-3'",
          "5'-AAGCTT-3'",
          "5'-CTGCAG-3'"
        ],
        "ans": 0,
        "exp": "EcoRI recognises 5'-GAATTC-3' / 3'-CTTAAG-5' and cuts between G and A."
      },
      {
        "q": "In agarose gel electrophoresis, DNA fragments separate according to their size and move towards the:",
        "opts": [
          "Cathode (negative electrode)",
          "Anode (positive electrode)",
          "Centre of the gel",
          "Remain in the wells"
        ],
        "ans": 1,
        "exp": "DNA is negatively charged due to phosphate groups, so it migrates towards the positively charged anode."
      },
      {
        "q": "In PCR (Polymerase Chain Reaction), the thermostable DNA polymerase (Taq polymerase) is isolated from:",
        "opts": [
          "Escherichia coli",
          "Thermus aquaticus",
          "Agrobacterium tumefaciens",
          "Bacillus subtilis"
        ],
        "ans": 1,
        "exp": "Thermus aquaticus is a thermophilic bacterium whose DNA polymerase remains active at high denaturation temperatures (~94 °C)."
      },
      {
        "q": "The Ti plasmid used as a natural cloning vector for dicot plants is found in:",
        "opts": [
          "Escherichia coli",
          "Agrobacterium tumefaciens",
          "Salmonella typhi",
          "Pseudomonas putida"
        ],
        "ans": 1,
        "exp": "Disarmed Ti plasmid of Agrobacterium tumefaciens delivers desired genes into dicot plant cells."
      },
      {
        "q": "The enzyme used to join two cut DNA fragments by forming phosphodiester bonds is:",
        "opts": [
          "DNA polymerase",
          "DNA ligase",
          "Helicase",
          "Chitinase"
        ],
        "ans": 1,
        "exp": "DNA ligase seals nicks by joining sugar-phosphate backbones."
      },
      {
        "q": "In Bt cotton, the cryIAc and cryIIAb genes control which pest?",
        "opts": [
          "Corn borer",
          "Cotton bollworms",
          "Aphids",
          "Nematodes"
        ],
        "ans": 1,
        "exp": "cryIAc and cryIIAb control cotton bollworms; cryIAb controls corn borer."
      },
      {
        "q": "The first clinical gene therapy (1990) was given to a 4-year-old girl suffering from deficiency of which enzyme?",
        "opts": [
          "Insulin",
          "Adenosine deaminase (ADA)",
          "Alpha-1-antitrypsin",
          "Phenylalanine hydroxylase"
        ],
        "ans": 1,
        "exp": "ADA deficiency impairs the immune system; gene therapy introduced functional ADA cDNA into lymphocytes."
      },
      {
        "q": "Golden Rice is genetically engineered to be rich in:",
        "opts": [
          "Vitamin C",
          "Vitamin D",
          "Beta-carotene (precursor of Vitamin A)",
          "Iron only"
        ],
        "ans": 2,
        "exp": "Golden Rice synthesises β-carotene (provitamin A) in the endosperm to combat night blindness."
      },
      {
        "q": "RNA interference (RNAi) has been used to protect tobacco plants from which nematode?",
        "opts": [
          "Ascaris lumbricoides",
          "Meloidogyne incognita",
          "Wuchereria bancrofti",
          "Ancylostoma"
        ],
        "ans": 1,
        "exp": "Meloidogyne incognita infects tobacco roots; RNAi silences specific nematode mRNA."
      },
      {
        "q": "In recombinant human insulin (Humulin) produced by Eli Lilly, which peptide chain is absent in mature functional insulin?",
        "opts": [
          "A-peptide",
          "B-peptide",
          "C-peptide",
          "Disulphide bridge"
        ],
        "ans": 2,
        "exp": "Pro-insulin has A, B and C peptides; C-peptide is removed during maturation, leaving A and B joined by disulphide bonds."
      },
      {
        "q": "A population interaction in which one species benefits and the other is neither harmed nor benefited (+, 0) is:",
        "opts": [
          "Mutualism",
          "Commensalism",
          "Parasitism",
          "Amensalism"
        ],
        "ans": 1,
        "exp": "Commensalism (+, 0), e.g., an orchid growing as an epiphyte on a mango branch."
      },
      {
        "q": "An interaction in which one species is harmed and the other is unaffected (−, 0) is called:",
        "opts": [
          "Mutualism",
          "Competition",
          "Amensalism",
          "Predation"
        ],
        "ans": 2,
        "exp": "Amensalism (−, 0), e.g., Penicillium secreting penicillin that inhibits nearby bacteria."
      },
      {
        "q": "In the logistic growth equation dN/dt = rN((K − N)/K), the letter K represents:",
        "opts": [
          "Intrinsic rate of natural increase",
          "Carrying capacity",
          "Population density",
          "Mortality rate"
        ],
        "ans": 1,
        "exp": "K is the carrying capacity of the habitat — the maximum population size it can sustain."
      },
      {
        "q": "Lichens represent an obligatory mutualistic association between:",
        "opts": [
          "Algae and bacteria",
          "Algae and fungi",
          "Fungi and roots of higher plants",
          "Bacteria and legume roots"
        ],
        "ans": 1,
        "exp": "Algae (phycobiont) prepare food and fungi (mycobiont) provide shelter and absorb water/minerals."
      },
      {
        "q": "According to Allen's rule, mammals from colder climates generally have:",
        "opts": [
          "Longer ears and limbs",
          "Shorter ears and limbs",
          "No fur",
          "Larger surface-area-to-volume ratio"
        ],
        "ans": 1,
        "exp": "Shorter extremities reduce heat loss in cold climates."
      },
      {
        "q": "The pyramid of energy in any ecosystem is ALWAYS:",
        "opts": [
          "Inverted",
          "Spindle-shaped",
          "Upright",
          "Horizontal"
        ],
        "ans": 2,
        "exp": "Energy flows unidirectionally and decreases at each trophic level (10% law), so the pyramid of energy is always upright."
      },
      {
        "q": "According to Lindeman's 10% law, if producers fix 10,000 J of energy, how much energy is available to secondary consumers?",
        "opts": [
          "1000 J",
          "100 J",
          "10 J",
          "1 J"
        ],
        "ans": 1,
        "exp": "Producers: 10,000 J → Primary consumers: 1,000 J → Secondary consumers: 100 J."
      },
      {
        "q": "The rate of formation of new organic matter by consumers is called:",
        "opts": [
          "Gross primary productivity",
          "Net primary productivity",
          "Secondary productivity",
          "Decomposition"
        ],
        "ans": 2,
        "exp": "Secondary productivity is the rate of biomass synthesis by heterotrophic consumers."
      },
      {
        "q": "The relation between Net Primary Productivity (NPP), Gross Primary Productivity (GPP) and respiration loss (R) is:",
        "opts": [
          "NPP = GPP + R",
          "NPP = GPP − R",
          "GPP = NPP − R",
          "NPP = GPP × R"
        ],
        "ans": 1,
        "exp": "NPP = GPP − R (available biomass for heterotrophs)."
      },
      {
        "q": "The pioneer species in primary succession on bare rock (xerarch succession) are usually:",
        "opts": [
          "Grasses",
          "Lichens",
          "Shrubs",
          "Trees"
        ],
        "ans": 1,
        "exp": "Lichens secrete acids to dissolve rock and initiate soil formation."
      },
      {
        "q": "Which of the following is an example of ex-situ conservation of biodiversity?",
        "opts": [
          "National Park",
          "Biosphere Reserve",
          "Wildlife Sanctuary",
          "Cryopreservation / Seed Bank"
        ],
        "ans": 3,
        "exp": "Ex-situ conservation protects threatened species outside their natural habitat (zoos, botanical gardens, seed banks, cryopreservation)."
      },
      {
        "q": "The 'Evil Quartet' of biodiversity loss does NOT include:",
        "opts": [
          "Habitat loss and fragmentation",
          "Over-exploitation",
          "Alien species invasions",
          "Afforestation"
        ],
        "ans": 3,
        "exp": "The Evil Quartet comprises habitat loss/fragmentation, over-exploitation, alien species invasions, and co-extinctions."
      },
      {
        "q": "The species-area relationship equation on a logarithmic scale (Alexander von Humboldt) is:",
        "opts": [
          "log S = log C + Z log A",
          "S = C + Z A",
          "log S = log C − Z log A",
          "log A = log C + Z log S"
        ],
        "ans": 0,
        "exp": "S = C A^Z ⇒ log S = log C + Z log A."
      },
      {
        "q": "Which Indian region is recognised as one of the world's major biodiversity hotspots?",
        "opts": [
          "Thar Desert",
          "Western Ghats",
          "Gangetic Plains",
          "Deccan Plateau"
        ],
        "ans": 1,
        "exp": "India's biodiversity hotspots include Western Ghats & Sri Lanka, Indo-Burma, and Himalaya."
      },
      {
        "q": "The Earth Summit held in 1992 to promote conservation of biodiversity took place in:",
        "opts": [
          "Johannesburg",
          "Rio de Janeiro",
          "Kyoto",
          "Montreal"
        ],
        "ans": 1,
        "exp": "The historic Earth Summit (CBD — Biodiversity Convention) was held in Rio de Janeiro in 1992."
      }
    ],
    "short": [
      {
        "q": "Differentiate between active immunity and passive immunity with one example each.",
        "marks": 2,
        "ans": "Active immunity: host produces its own antibodies on exposure to antigen (slow, long-lasting; e.g., vaccination or natural infection). Passive immunity: ready-made antibodies are directly given (fast, short-lived; e.g., IgA in colostrum or anti-tetanus serum)."
      },
      {
        "q": "Distinguish between benign tumours and malignant tumours.",
        "marks": 2,
        "ans": "Benign tumours remain confined to their original location, do not spread, and cause little damage. Malignant tumours grow rapidly, invade surrounding tissues, and show metastasis (spreading to distant sites via blood)."
      },
      {
        "q": "What is the role of microbes in secondary (activated sludge) sewage treatment?",
        "marks": 2,
        "ans": "Aerobic microbes grow as flocs (bacteria + fungal filaments) in aeration tanks, consuming organic matter and drastically reducing BOD. Anaerobic sludge digesters later digest the sludge producing biogas (CH₄, H₂S, CO₂)."
      },
      {
        "q": "What are biofertilisers? Name two nitrogen-fixing bacteria used as biofertilisers.",
        "marks": 2,
        "ans": "Biofertilisers are living organisms that enrich soil nutrient quality. Examples: Rhizobium (symbiotic in legume root nodules) and Azotobacter / Azospirillum (free-living in soil)."
      },
      {
        "q": "List the three main steps of Polymerase Chain Reaction (PCR) in sequence.",
        "marks": 2,
        "ans": "(1) Denaturation (~94 °C): separates double-stranded DNA into single strands. (2) Annealing (~50–60 °C): primers bind to complementary sequences. (3) Extension (~72 °C): Taq polymerase synthesises new DNA strands."
      },
      {
        "q": "What is a palindrome in DNA? Give one example.",
        "marks": 2,
        "ans": "A palindromic DNA sequence reads the same on both strands when orientation of reading is kept the same (5'→3' on both strands). Example: 5'-GAATTC-3' / 3'-CTTAAG-5' (EcoRI site)."
      },
      {
        "q": "Explain how Bt toxin kills insects without harming the bacterium Bacillus thuringiensis itself.",
        "marks": 2,
        "ans": "In the bacterium, Bt toxin exists as an inactive protoxin crystal. When ingested by the insect, the alkaline pH of the insect gut solubilises the crystal and converts protoxin into active toxin, which creates pores in midgut epithelial cells causing cell lysis and death."
      },
      {
        "q": "What is biopiracy? Give one example.",
        "marks": 2,
        "ans": "Biopiracy is the unauthorised use of bio-resources by multinational companies and organisations without proper authorisation or compensatory payment to the countries and people concerned. Example: attempts to patent Indian Basmati rice or turmeric/neem traditional uses."
      },
      {
        "q": "Differentiate between food chain and food web.",
        "marks": 2,
        "ans": "A food chain is a single linear pathway of energy transfer from producers through consumers. A food web is a network of interconnected food chains in an ecosystem, providing alternative feeding pathways and greater stability."
      },
      {
        "q": "Distinguish between in-situ and ex-situ conservation with two examples each.",
        "marks": 2,
        "ans": "In-situ conservation protects species in their natural habitats (e.g., National Parks, Biosphere Reserves, Sacred Groves). Ex-situ conservation protects threatened species outside natural habitats (e.g., Zoological Parks, Seed Banks, Cryopreservation)."
      }
    ],
    "long": [
      {
        "q": "Describe the life cycle of Plasmodium (malarial parasite) in humans and female Anopheles mosquito with a neat schematic diagram.",
        "marks": 5,
        "ans": "In humans: (1) Infected female Anopheles injects sporozoites → reach liver via blood and multiply asexually. (2) Parasites attack RBCs, multiply asexually, rupture RBCs releasing haemozoin (causes chill and high fever every 3–4 days). (3) Sexual stages (gametocytes) develop in RBCs. In mosquito: (4) Mosquito takes up gametocytes during blood meal → fertilisation and development in mosquito gut → mature sporozoites migrate to salivary glands."
      },
      {
        "q": "Explain the essential features of a cloning vector (such as pBR322) and describe the steps of recombinant DNA technology.",
        "marks": 5,
        "ans": "Cloning vector features: (1) Origin of replication (ori), (2) Selectable markers (e.g., amp^R, tet^R in pBR322), (3) Unique cloning (restriction) sites. Steps of rDNA technology: isolation of DNA → cutting with restriction endonuclease → amplification by PCR → ligation into vector → insertion into host cell (transformation) → culturing in bioreactor and downstream processing."
      },
      {
        "q": "What is ecological pyramid? Describe the pyramids of number, biomass and energy with suitable examples and explain why the pyramid of biomass in the sea is generally inverted.",
        "marks": 5,
        "ans": "Graphical representation of trophic structure: (1) Pyramid of number (upright in grassland; inverted in tree ecosystem). (2) Pyramid of biomass (upright on land; inverted in sea because standing crop of fast-reproducing phytoplankton is smaller than that of fishes/zooplankton). (3) Pyramid of energy (always upright due to 10% energy transfer law and heat loss at every step)."
      },
      {
        "q": "Explain the four major causes of biodiversity loss ('The Evil Quartet') and discuss why conserving biodiversity is important (narrowly utilitarian, broadly utilitarian and ethical arguments).",
        "marks": 5,
        "ans": "Evil Quartet: (1) Habitat loss & fragmentation (e.g., Amazon rainforest), (2) Over-exploitation (e.g., Steller's sea cow, passenger pigeon), (3) Alien species invasions (e.g., Nile perch in Lake Victoria, Parthenium, Eichhornia), (4) Co-extinctions. Reasons to conserve: narrowly utilitarian (food, medicine, timber), broadly utilitarian (O₂, pollination, climate regulation), ethical (intrinsic value of every species)."
      }
    ]
  },
  "B12-06": {
    "objGiven": 40,
    "objAttempt": 20,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 4,
    "longAttempt": 2,
    "objective": [
      {
        "q": "∫ x⁵ dx equals:",
        "opts": [
          "5x⁴ + C",
          "x⁶/6 + C",
          "x⁶ + C",
          "x⁵/5 + C"
        ],
        "ans": 1,
        "exp": "By power rule, ∫ xⁿ dx = x^(n+1)/(n+1) + C = x⁶/6 + C."
      },
      {
        "q": "∫ (1/x) dx (for x ≠ 0) equals:",
        "opts": [
          "−1/x² + C",
          "log|x| + C",
          "x + C",
          "eˣ + C"
        ],
        "ans": 1,
        "exp": "Standard integral: ∫ (1/x) dx = log|x| + C."
      },
      {
        "q": "∫ sec² x dx equals:",
        "opts": [
          "tan x + C",
          "sec x + C",
          "−cot x + C",
          "sec x tan x + C"
        ],
        "ans": 0,
        "exp": "Since d/dx(tan x) = sec² x, ∫ sec² x dx = tan x + C."
      },
      {
        "q": "∫ e^(3x) dx equals:",
        "opts": [
          "3e^(3x) + C",
          "e^(3x)/3 + C",
          "e^(3x) + C",
          "e^(3x+1)/(3x+1) + C"
        ],
        "ans": 1,
        "exp": "∫ e^(ax) dx = e^(ax)/a + C = e^(3x)/3 + C."
      },
      {
        "q": "∫ dx / (1 + x²) equals:",
        "opts": [
          "sin⁻¹ x + C",
          "tan⁻¹ x + C",
          "sec⁻¹ x + C",
          "log(1 + x²) + C"
        ],
        "ans": 1,
        "exp": "Standard integral: ∫ dx/(1 + x²) = tan⁻¹ x + C."
      },
      {
        "q": "∫ eˣ [sin x + cos x] dx equals:",
        "opts": [
          "eˣ cos x + C",
          "eˣ sin x + C",
          "−eˣ sin x + C",
          "eˣ (sin x − cos x) + C"
        ],
        "ans": 1,
        "exp": "Using ∫ eˣ[f(x) + f'(x)] dx = eˣ f(x) + C with f(x) = sin x, f'(x) = cos x."
      },
      {
        "q": "The value of ∫₀¹ (2x) dx is:",
        "opts": [
          "0",
          "1",
          "2",
          "1/2"
        ],
        "ans": 1,
        "exp": "[x²]₀¹ = 1² − 0² = 1."
      },
      {
        "q": "The value of ∫₋₁¹ x³ dx is:",
        "opts": [
          "2",
          "1/2",
          "0",
          "−1/2"
        ],
        "ans": 2,
        "exp": "f(x) = x³ is an odd function on symmetric interval [−1, 1], so the integral is 0."
      },
      {
        "q": "The value of ∫₀^(π/2) cos x dx is:",
        "opts": [
          "0",
          "1",
          "−1",
          "π/2"
        ],
        "ans": 1,
        "exp": "[sin x]₀^(π/2) = sin(π/2) − sin 0 = 1 − 0 = 1."
      },
      {
        "q": "The value of ∫₀^(π/2) [sin x / (sin x + cos x)] dx is:",
        "opts": [
          "π/2",
          "π/4",
          "π/8",
          "1"
        ],
        "ans": 1,
        "exp": "Using ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx: 2I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4."
      },
      {
        "q": "The area bounded by the curve y = x², the x-axis and the lines x = 0 and x = 3 is:",
        "opts": [
          "3 sq. units",
          "6 sq. units",
          "9 sq. units",
          "27 sq. units"
        ],
        "ans": 2,
        "exp": "Area = ∫₀³ x² dx = [x³/3]₀³ = 27/3 = 9 sq. units."
      },
      {
        "q": "The area enclosed by the circle x² + y² = a² is:",
        "opts": [
          "2πa",
          "πa²",
          "πa²/2",
          "4πa²"
        ],
        "ans": 1,
        "exp": "4 ∫₀ᵃ √(a² − x²) dx = 4 · (πa²/4) = πa²."
      },
      {
        "q": "The area bounded by y = sin x and the x-axis from x = 0 to x = π is:",
        "opts": [
          "0",
          "1",
          "2",
          "π"
        ],
        "ans": 2,
        "exp": "∫₀^π sin x dx = [−cos x]₀^π = −(−1) − (−1) = 2 sq. units."
      },
      {
        "q": "The order of the differential equation (d²y/dx²) + 3(dy/dx)³ + y = 0 is:",
        "opts": [
          "1",
          "2",
          "3",
          "0"
        ],
        "ans": 1,
        "exp": "Highest order derivative present is d²y/dx², so order = 2."
      },
      {
        "q": "The degree of the differential equation (d²y/dx²)³ + (dy/dx)² + y = 0 is:",
        "opts": [
          "1",
          "2",
          "3",
          "Not defined"
        ],
        "ans": 2,
        "exp": "Highest order derivative d²y/dx² has power 3, so degree = 3."
      },
      {
        "q": "The degree of the differential equation d²y/dx² + sin(dy/dx) = 0 is:",
        "opts": [
          "1",
          "2",
          "0",
          "Not defined"
        ],
        "ans": 3,
        "exp": "The equation is not a polynomial in derivatives because of sin(dy/dx), so degree is not defined."
      },
      {
        "q": "The integrating factor (I.F.) of the linear differential equation dy/dx + y tan x = sec x is:",
        "opts": [
          "cos x",
          "sec x",
          "tan x",
          "sin x"
        ],
        "ans": 1,
        "exp": "I.F. = e^(∫ tan x dx) = e^(log|sec x|) = sec x."
      },
      {
        "q": "The number of arbitrary constants in the general solution of a differential equation of order 3 is:",
        "opts": [
          "0",
          "1",
          "2",
          "3"
        ],
        "ans": 3,
        "exp": "The general solution of an n-th order differential equation contains n arbitrary constants."
      },
      {
        "q": "The general solution of dy/dx = e^(x + y) is:",
        "opts": [
          "eˣ + e⁻ʸ = C",
          "eˣ + eʸ = C",
          "e⁻ˣ + eʸ = C",
          "eˣ − eʸ = C"
        ],
        "ans": 0,
        "exp": "e⁻ʸ dy = eˣ dx ⇒ −e⁻ʸ = eˣ + C₁ ⇒ eˣ + e⁻ʸ = C."
      },
      {
        "q": "The magnitude of the vector a = 2î + 3ĵ + 6k̂ is:",
        "opts": [
          "5",
          "7",
          "11",
          "49"
        ],
        "ans": 1,
        "exp": "|a| = √(2² + 3² + 6²) = √(4 + 9 + 36) = √49 = 7."
      },
      {
        "q": "If a = î + 2ĵ + 3k̂ and b = 2î − ĵ + k̂, then a · b equals:",
        "opts": [
          "3",
          "5",
          "7",
          "1"
        ],
        "ans": 0,
        "exp": "a · b = (1)(2) + (2)(−1) + (3)(1) = 2 − 2 + 3 = 3."
      },
      {
        "q": "Two non-zero vectors a and b are perpendicular if and only if:",
        "opts": [
          "a × b = 0",
          "a · b = 0",
          "a + b = 0",
          "|a| = |b|"
        ],
        "ans": 1,
        "exp": "a · b = |a||b|cos 90° = 0."
      },
      {
        "q": "The value of î · (ĵ × k̂) + ĵ · (k̂ × î) + k̂ · (î × ĵ) is:",
        "opts": [
          "0",
          "1",
          "3",
          "−3"
        ],
        "ans": 2,
        "exp": "î·î + ĵ·ĵ + k̂·k̂ = 1 + 1 + 1 = 3."
      },
      {
        "q": "The projection of vector a = î + 3ĵ + 7k̂ on b = 7î − ĵ + 8k̂ has numerator a · b equal to:",
        "opts": [
          "50",
          "60",
          "66",
          "56"
        ],
        "ans": 1,
        "exp": "a · b = 1(7) + 3(−1) + 7(8) = 7 − 3 + 56 = 60."
      },
      {
        "q": "If |a| = 3, |b| = 4 and the angle between them is 30°, then |a × b| equals:",
        "opts": [
          "6",
          "12",
          "6√3",
          "3"
        ],
        "ans": 0,
        "exp": "|a × b| = |a||b|sin 30° = 3 × 4 × (1/2) = 6."
      },
      {
        "q": "The unit vector in the direction of a = 3î + 4ĵ is:",
        "opts": [
          "(3î + 4ĵ)/7",
          "(3î + 4ĵ)/5",
          "(3î + 4ĵ)/25",
          "3î + 4ĵ"
        ],
        "ans": 1,
        "exp": "|a| = √(9+16) = 5, so â = (3î + 4ĵ)/5."
      },
      {
        "q": "If l, m, n are the direction cosines of a line, then l² + m² + n² equals:",
        "opts": [
          "0",
          "1",
          "2",
          "3"
        ],
        "ans": 1,
        "exp": "Standard identity for direction cosines: l² + m² + n² = 1."
      },
      {
        "q": "The direction cosines of the x-axis are:",
        "opts": [
          "(1, 0, 0)",
          "(0, 1, 0)",
          "(0, 0, 1)",
          "(1, 1, 1)"
        ],
        "ans": 0,
        "exp": "x-axis makes angles 0°, 90°, 90° with the axes ⇒ (cos 0°, cos 90°, cos 90°) = (1, 0, 0)."
      },
      {
        "q": "The distance between the points (1, 2, 3) and (4, 6, 3) is:",
        "opts": [
          "3",
          "4",
          "5",
          "7"
        ],
        "ans": 2,
        "exp": "√((4−1)² + (6−2)² + (3−3)²) = √(9 + 16 + 0) = 5."
      },
      {
        "q": "The Cartesian equation of a line passing through (1, 2, 3) with direction ratios (2, −1, 4) is:",
        "opts": [
          "(x−1)/2 = (y−2)/(−1) = (z−3)/4",
          "(x+1)/2 = (y+2)/(−1) = (z+3)/4",
          "(x−2)/1 = (y+1)/2 = (z−4)/3",
          "2x − y + 4z = 0"
        ],
        "ans": 0,
        "exp": "Standard form: (x − x₁)/a = (y − y₁)/b = (z − z₁)/c."
      },
      {
        "q": "Two lines with direction ratios (a₁, b₁, c₁) and (a₂, b₂, c₂) are perpendicular if:",
        "opts": [
          "a₁/a₂ = b₁/b₂ = c₁/c₂",
          "a₁a₂ + b₁b₂ + c₁c₂ = 0",
          "a₁a₂ + b₁b₂ + c₁c₂ = 1",
          "a₁ + a₂ = 0"
        ],
        "ans": 1,
        "exp": "Dot product of direction vectors is zero: a₁a₂ + b₁b₂ + c₁c₂ = 0."
      },
      {
        "q": "In a Linear Programming Problem (LPP), the optimal value of the objective function Z = ax + by over a bounded feasible region always occurs at:",
        "opts": [
          "The origin only",
          "Interior points only",
          "Corner points (vertices) of the feasible region",
          "Outside the feasible region"
        ],
        "ans": 2,
        "exp": "By the Corner Point Theorem, maximum and minimum of a linear objective function over a bounded feasible region occur at vertices."
      },
      {
        "q": "For the LPP: Maximise Z = 3x + 4y subject to x + y ≤ 4, x ≥ 0, y ≥ 0, the maximum value of Z is:",
        "opts": [
          "12",
          "16",
          "20",
          "0"
        ],
        "ans": 1,
        "exp": "Vertices are (0,0)→0, (4,0)→12, (0,4)→16. Maximum Z = 16 at (0,4)."
      },
      {
        "q": "The feasible region for the constraints x ≥ 0, y ≥ 0 lies in which quadrant?",
        "opts": [
          "First quadrant",
          "Second quadrant",
          "Third quadrant",
          "Fourth quadrant"
        ],
        "ans": 0,
        "exp": "x ≥ 0 and y ≥ 0 define the first quadrant (including non-negative axes)."
      },
      {
        "q": "If P(A) = 0.6, P(B) = 0.3 and P(A ∩ B) = 0.2, then P(A | B) equals:",
        "opts": [
          "1/3",
          "2/3",
          "1/2",
          "3/5"
        ],
        "ans": 1,
        "exp": "P(A | B) = P(A ∩ B) / P(B) = 0.2 / 0.3 = 2/3."
      },
      {
        "q": "If A and B are independent events with P(A) = 0.3 and P(B) = 0.4, then P(A ∩ B) is:",
        "opts": [
          "0.7",
          "0.12",
          "0.1",
          "0.75"
        ],
        "ans": 1,
        "exp": "For independent events, P(A ∩ B) = P(A) · P(B) = 0.3 × 0.4 = 0.12."
      },
      {
        "q": "A fair die is thrown once. The probability of getting an even number given that the number is greater than 2 is:",
        "opts": [
          "1/2",
          "2/3",
          "1/3",
          "3/4"
        ],
        "ans": 0,
        "exp": "Numbers > 2: {3, 4, 5, 6} (4 outcomes); even among them: {4, 6} (2 outcomes) ⇒ 2/4 = 1/2."
      },
      {
        "q": "If P(A) = 1/2 and P(B) = 0, then P(A | B) is:",
        "opts": [
          "0",
          "1/2",
          "1",
          "Not defined"
        ],
        "ans": 3,
        "exp": "P(A | B) = P(A ∩ B) / P(B) involves division by zero when P(B) = 0, hence not defined."
      },
      {
        "q": "Two coins are tossed simultaneously. The probability of getting at least one head is:",
        "opts": [
          "1/4",
          "1/2",
          "3/4",
          "1"
        ],
        "ans": 2,
        "exp": "Sample space {HH, HT, TH, TT}: 3 outcomes have at least one head ⇒ 3/4."
      },
      {
        "q": "If E and F are independent events, then P(E ∪ F) equals:",
        "opts": [
          "1 − P(E')P(F')",
          "P(E)P(F)",
          "P(E) + P(F)",
          "P(E') + P(F')"
        ],
        "ans": 0,
        "exp": "P(E ∪ F) = 1 − P(E' ∩ F') = 1 − P(E')P(F') for independent events."
      }
    ],
    "short": [
      {
        "q": "Evaluate: ∫ (x² / (1 + x³)) dx.",
        "marks": 2,
        "ans": "Let u = 1 + x³ ⇒ du = 3x² dx ⇒ x² dx = du/3. Integral = (1/3) ∫ (1/u) du = (1/3) log|1 + x³| + C."
      },
      {
        "q": "Evaluate: ∫ x eˣ dx.",
        "marks": 2,
        "ans": "Integrating by parts (u = x, dv = eˣ dx): x eˣ − ∫ eˣ dx = eˣ(x − 1) + C."
      },
      {
        "q": "Evaluate the definite integral: ∫₀¹ [tan⁻¹ x / (1 + x²)] dx.",
        "marks": 2,
        "ans": "Put t = tan⁻¹ x ⇒ dt = dx/(1 + x²). Limits: x = 0 → t = 0, x = 1 → t = π/4. Integral = ∫₀^(π/4) t dt = [t²/2]₀^(π/4) = π²/32."
      },
      {
        "q": "Find the area bounded by the parabola y² = 4x, the x-axis and the line x = 4 in the first quadrant.",
        "marks": 2,
        "ans": "y = 2√x for y ≥ 0. Area = ∫₀⁴ 2√x dx = 2 · [(2/3) x^(3/2)]₀⁴ = (4/3)(8) = 32/3 sq. units."
      },
      {
        "q": "Solve the differential equation: dy/dx = (1 + y²) / (1 + x²).",
        "marks": 2,
        "ans": "Separating variables: dy/(1 + y²) = dx/(1 + x²). Integrating both sides: tan⁻¹ y = tan⁻¹ x + C."
      },
      {
        "q": "Find the angle between the vectors a = î − 2ĵ + 3k̂ and b = 3î − 2ĵ + k̂.",
        "marks": 2,
        "ans": "a · b = 3 + 4 + 3 = 10. |a| = √(1+4+9) = √14, |b| = √(9+4+1) = √14. cos θ = 10 / 14 = 5/7 ⇒ θ = cos⁻¹(5/7)."
      },
      {
        "q": "Find the area of the parallelogram whose adjacent sides are given by a = 3î + ĵ + 4k̂ and b = î − ĵ + k̂.",
        "marks": 2,
        "ans": "a × b = |î ĵ k̂; 3 1 4; 1 −1 1| = (1+4)î − (3−4)ĵ + (−3−1)k̂ = 5î + ĵ − 4k̂. Area = |a × b| = √(25 + 1 + 16) = √42 sq. units."
      },
      {
        "q": "Find the vector and Cartesian equations of the line passing through (5, 2, −4) and parallel to the vector 3î + 2ĵ − 8k̂.",
        "marks": 2,
        "ans": "Vector form: r = (5î + 2ĵ − 4k̂) + λ(3î + 2ĵ − 8k̂). Cartesian form: (x − 5)/3 = (y − 2)/2 = (z + 4)/(−8)."
      },
      {
        "q": "A bag contains 4 red and 4 black balls; another bag contains 2 red and 6 black balls. One bag is chosen at random and a ball is drawn, which is found to be red. Find the probability that it came from the first bag.",
        "marks": 2,
        "ans": "P(B₁) = P(B₂) = 1/2. P(R|B₁) = 4/8 = 1/2, P(R|B₂) = 2/8 = 1/4. By Bayes' theorem: P(B₁|R) = [(1/2)(1/2)] / [(1/2)(1/2) + (1/2)(1/4)] = (1/4)/(3/8) = 2/3."
      },
      {
        "q": "Maximise Z = 5x + 3y subject to 3x + 5y ≤ 15, x ≥ 0, y ≥ 0.",
        "marks": 2,
        "ans": "Corner points of feasible region: (0,0) → Z = 0; (5,0) → Z = 25; (0,3) → Z = 9. Maximum Z = 25 at (5, 0)."
      }
    ],
    "long": [
      {
        "q": "Prove that ∫₀^(π/2) log(sin x) dx = −(π/2) log 2.",
        "marks": 5,
        "ans": "Let I = ∫₀^(π/2) log(sin x) dx. Using x → π/2 − x, I = ∫₀^(π/2) log(cos x) dx. Adding: 2I = ∫₀^(π/2) log(sin x cos x) dx = ∫₀^(π/2) log(sin 2x) dx − (π/2) log 2. Put 2x = t in first integral: (1/2) ∫₀^π log(sin t) dt = ∫₀^(π/2) log(sin t) dt = I. Thus 2I = I − (π/2) log 2 ⇒ I = −(π/2) log 2."
      },
      {
        "q": "Find the general solution of the linear differential equation: (1 + x²) dy/dx + 2xy = 4x².",
        "marks": 5,
        "ans": "Standard form: dy/dx + [2x/(1 + x²)] y = 4x²/(1 + x²). I.F. = exp(∫ 2x/(1+x²) dx) = exp(log(1 + x²)) = 1 + x². Solution: y(1 + x²) = ∫ 4x² dx = (4/3)x³ + C ⇒ y = [4x³/(3(1 + x²))] + C/(1 + x²)."
      },
      {
        "q": "Find the shortest distance between the skew lines r = (î + 2ĵ + k̂) + λ(î − ĵ + k̂) and r = (2î − ĵ − k̂) + μ(2î + ĵ + 2k̂).",
        "marks": 5,
        "ans": "a₂ − a₁ = î − 3ĵ − 2k̂. b₁ × b₂ = |î ĵ k̂; 1 −1 1; 2 1 2| = (−2−1)î − (2−2)ĵ + (1+2)k̂ = −3î + 3k̂. |b₁ × b₂| = √(9+9) = 3√2. (a₂ − a₁)·(b₁ × b₂) = 1(−3) + (−3)(0) + (−2)(3) = −9. Shortest distance d = |−9| / (3√2) = 3/√2 = (3√2)/2 units."
      },
      {
        "q": "Solve the following Linear Programming Problem graphically: Minimise and Maximise Z = 3x + 9y subject to constraints x + 3y ≤ 60, x + y ≥ 10, x ≤ y, x ≥ 0, y ≥ 0.",
        "marks": 5,
        "ans": "Plot lines x+3y=60, x+y=10, y=x in first quadrant. Corner points of bounded feasible region: A(0, 10) → Z = 90; B(5, 5) → Z = 15 + 45 = 60; C(15, 15) → Z = 45 + 135 = 180; D(0, 20) → Z = 180. Minimum Z = 60 at (5, 5). Maximum Z = 180 at every point on the line segment joining (0, 20) and (15, 15)."
      }
    ]
  },
  "B12-07": {
    "objGiven": 40,
    "objAttempt": 20,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 4,
    "longAttempt": 2,
    "objective": [
      {
        "q": "The speed of electromagnetic waves in vacuum is given by:",
        "opts": [
          "√(μ₀ε₀)",
          "1 / √(μ₀ε₀)",
          "μ₀ / ε₀",
          "ε₀ / μ₀"
        ],
        "ans": 1,
        "exp": "c = 1 / √(μ₀ε₀) ≈ 3 × 10⁸ m/s."
      },
      {
        "q": "In an electromagnetic wave, the direction of propagation is parallel to:",
        "opts": [
          "E",
          "B",
          "E × B",
          "E · B"
        ],
        "ans": 2,
        "exp": "Electromagnetic waves are transverse: E ⊥ B, and propagation is along E × B."
      },
      {
        "q": "Which electromagnetic wave has the shortest wavelength?",
        "opts": [
          "Radio waves",
          "Infrared rays",
          "X-rays",
          "Gamma rays"
        ],
        "ans": 3,
        "exp": "Gamma rays have the highest frequency and shortest wavelength in the EM spectrum."
      },
      {
        "q": "The concept of displacement current was introduced by:",
        "opts": [
          "Michael Faraday",
          "James Clerk Maxwell",
          "Heinrich Hertz",
          "André-Marie Ampère"
        ],
        "ans": 1,
        "exp": "Maxwell added displacement current I_d = ε₀ (dΦ_E / dt) to Ampère's law."
      },
      {
        "q": "The critical angle for total internal reflection from glass (μ = √2) to air is:",
        "opts": [
          "30°",
          "45°",
          "60°",
          "90°"
        ],
        "ans": 1,
        "exp": "sin i_c = 1/μ = 1/√2 ⇒ i_c = 45°."
      },
      {
        "q": "Optical fibres work on the principle of:",
        "opts": [
          "Diffraction",
          "Polarisation",
          "Total Internal Reflection (TIR)",
          "Scattering"
        ],
        "ans": 2,
        "exp": "Light signals travel through optical fibres via repeated total internal reflection."
      },
      {
        "q": "The power of a convex lens of focal length 25 cm in air is:",
        "opts": [
          "+2 D",
          "+4 D",
          "−4 D",
          "+0.25 D"
        ],
        "ans": 1,
        "exp": "P = 1/f(m) = 1/0.25 = +4 D."
      },
      {
        "q": "Two thin lenses of powers +5 D and −3 D are placed in contact. The focal length of the combination is:",
        "opts": [
          "+50 cm",
          "+20 cm",
          "−50 cm",
          "+12.5 cm"
        ],
        "ans": 0,
        "exp": "P = +5 − 3 = +2 D ⇒ f = 1/2 m = +50 cm."
      },
      {
        "q": "The magnifying power of an astronomical telescope in normal adjustment (final image at infinity) is:",
        "opts": [
          "f_o + f_e",
          "f_o / f_e",
          "f_e / f_o",
          "f_o × f_e"
        ],
        "ans": 1,
        "exp": "In normal adjustment, M = f_o / f_e and tube length L = f_o + f_e."
      },
      {
        "q": "For a thin prism of prism angle A and refractive index μ, the angle of minimum deviation is:",
        "opts": [
          "(μ − 1)A",
          "(μ + 1)A",
          "A / (μ − 1)",
          "μA"
        ],
        "ans": 0,
        "exp": "δ_m = (μ − 1)A for a thin prism."
      },
      {
        "q": "In Young's double-slit experiment, the fringe width β is given by:",
        "opts": [
          "λd / D",
          "λD / d",
          "dD / λ",
          "λ / (dD)"
        ],
        "ans": 1,
        "exp": "β = λD / d, where D is screen distance and d is slit separation."
      },
      {
        "q": "Constructive interference occurs between two coherent waves when the path difference Δx is:",
        "opts": [
          "nλ (n = 0, 1, 2, ...)",
          "(2n + 1)λ/2",
          "(2n + 1)λ/4",
          "λ/4"
        ],
        "ans": 0,
        "exp": "Path difference Δx = nλ (phase difference 2nπ) gives constructive interference."
      },
      {
        "q": "Which phenomenon confirms the TRANSVERSE nature of light waves?",
        "opts": [
          "Interference",
          "Diffraction",
          "Polarisation",
          "Refraction"
        ],
        "ans": 2,
        "exp": "Only transverse waves can be polarised; longitudinal waves cannot."
      },
      {
        "q": "According to Brewster's law, the polarising angle i_p and refractive index μ are related by:",
        "opts": [
          "μ = sin i_p",
          "μ = cos i_p",
          "μ = tan i_p",
          "μ = cot i_p"
        ],
        "ans": 2,
        "exp": "Brewster's law: μ = tan i_p."
      },
      {
        "q": "In Young's double-slit experiment, if the slit separation d is halved and screen distance D is doubled, the fringe width β becomes:",
        "opts": [
          "Unchanged",
          "2 times",
          "4 times",
          "1/4 times"
        ],
        "ans": 2,
        "exp": "β' = λ(2D)/(d/2) = 4(λD/d) = 4β."
      },
      {
        "q": "The energy of a photon of frequency ν is:",
        "opts": [
          "h / ν",
          "h ν",
          "h c ν",
          "ν / h"
        ],
        "ans": 1,
        "exp": "E = hν = hc/λ."
      },
      {
        "q": "The de Broglie wavelength λ associated with a particle of mass m moving with velocity v is:",
        "opts": [
          "h m v",
          "h / (m v)",
          "m v / h",
          "h / (m v²)"
        ],
        "ans": 1,
        "exp": "λ = h / p = h / (mv)."
      },
      {
        "q": "Einstein's photoelectric equation is:",
        "opts": [
          "K_max = hν + φ₀",
          "K_max = hν − φ₀",
          "K_max = φ₀ − hν",
          "K_max = hν / φ₀"
        ],
        "ans": 1,
        "exp": "Maximum kinetic energy of photoelectrons K_max = hν − φ₀."
      },
      {
        "q": "The work function of a metal is 2.5 eV. If light of photon energy 4.0 eV falls on it, the maximum kinetic energy of emitted photoelectrons is:",
        "opts": [
          "6.5 eV",
          "1.5 eV",
          "2.5 eV",
          "4.0 eV"
        ],
        "ans": 1,
        "exp": "K_max = hν − φ₀ = 4.0 − 2.5 = 1.5 eV."
      },
      {
        "q": "Photoelectric current is directly proportional to the:",
        "opts": [
          "Frequency of incident light",
          "Intensity of incident light (above threshold)",
          "Work function of metal",
          "Wavelength of light"
        ],
        "ans": 1,
        "exp": "Above threshold frequency, higher intensity means more photons per second, hence proportionally more photoelectrons."
      },
      {
        "q": "According to Bohr's model, the angular momentum L of an electron in the n-th stationary orbit of hydrogen is:",
        "opts": [
          "n h",
          "n h / (2π)",
          "2π n / h",
          "h / (2π n)"
        ],
        "ans": 1,
        "exp": "Bohr's quantisation condition: L = mvr = n(h / 2π)."
      },
      {
        "q": "The energy of an electron in the ground state (n = 1) of the hydrogen atom is:",
        "opts": [
          "−13.6 eV",
          "−3.4 eV",
          "+13.6 eV",
          "−1.51 eV"
        ],
        "ans": 0,
        "exp": "E_n = −13.6 / n² eV; for n = 1, E₁ = −13.6 eV."
      },
      {
        "q": "Which spectral series of the hydrogen atom lies in the VISIBLE region?",
        "opts": [
          "Lyman series",
          "Balmer series",
          "Paschen series",
          "Brackett series"
        ],
        "ans": 1,
        "exp": "Lyman is UV, Balmer is visible, Paschen/Brackett/Pfund are infrared."
      },
      {
        "q": "The radius of the n-th Bohr orbit of the hydrogen atom is proportional to:",
        "opts": [
          "n",
          "n²",
          "1/n",
          "1/n²"
        ],
        "ans": 1,
        "exp": "r_n = n² a₀, where a₀ = 0.529 Å."
      },
      {
        "q": "The relation between nuclear radius R and mass number A is (R₀ ≈ 1.2 fm):",
        "opts": [
          "R = R₀ A",
          "R = R₀ A^(1/3)",
          "R = R₀ A^(2/3)",
          "R = R₀ A³"
        ],
        "ans": 1,
        "exp": "Nuclear volume is proportional to A, so R = R₀ A^(1/3)."
      },
      {
        "q": "The energy equivalent of 1 atomic mass unit (1 u) is approximately:",
        "opts": [
          "9.315 MeV",
          "931.5 MeV",
          "93.15 MeV",
          "1.6 MeV"
        ],
        "ans": 1,
        "exp": "1 u × c² ≈ 931.5 MeV."
      },
      {
        "q": "The number of neutrons in the nucleus ₉₂U²³⁵ is:",
        "opts": [
          "92",
          "235",
          "143",
          "327"
        ],
        "ans": 2,
        "exp": "N = A − Z = 235 − 92 = 143."
      },
      {
        "q": "The source of enormous energy in the Sun and stars is:",
        "opts": [
          "Nuclear fission",
          "Nuclear fusion",
          "Chemical combustion",
          "Radioactive alpha decay"
        ],
        "ans": 1,
        "exp": "Thermonuclear fusion of hydrogen nuclei into helium powers the Sun."
      },
      {
        "q": "When a nucleus emits an α-particle (₂He⁴), its atomic number Z and mass number A change by:",
        "opts": [
          "Z − 2, A − 4",
          "Z + 1, A unchanged",
          "Z − 1, A unchanged",
          "Z − 4, A − 2"
        ],
        "ans": 0,
        "exp": "Alpha decay reduces Z by 2 and A by 4."
      },
      {
        "q": "In an n-type semiconductor, the majority charge carriers are:",
        "opts": [
          "Holes",
          "Electrons",
          "Protons",
          "Positrons"
        ],
        "ans": 1,
        "exp": "Doping with pentavalent donor atoms (P, As, Sb) produces excess free electrons as majority carriers."
      },
      {
        "q": "To obtain a p-type semiconductor from pure silicon, we dope it with a:",
        "opts": [
          "Pentavalent impurity (e.g., Phosphorus)",
          "Trivalent impurity (e.g., Boron / Aluminium)",
          "Tetravalent impurity",
          "Noble gas"
        ],
        "ans": 1,
        "exp": "Trivalent acceptor atoms create holes as majority carriers."
      },
      {
        "q": "A p-n junction diode is primarily used as a:",
        "opts": [
          "Amplifier",
          "Rectifier",
          "Oscillator",
          "Transformer"
        ],
        "ans": 1,
        "exp": "A p-n junction conducts in forward bias and blocks in reverse bias, converting AC to pulsating DC (rectification)."
      },
      {
        "q": "A Zener diode is designed to operate in which region for voltage regulation?",
        "opts": [
          "Forward bias",
          "Reverse breakdown region",
          "Zero bias",
          "Cut-off region only"
        ],
        "ans": 1,
        "exp": "In reverse breakdown, voltage across a Zener diode remains nearly constant despite current changes."
      },
      {
        "q": "The Boolean expression for a NAND gate with inputs A and B is:",
        "opts": [
          "Y = A + B",
          "Y = A · B",
          "Y = (A · B)'",
          "Y = (A + B)'"
        ],
        "ans": 2,
        "exp": "NAND is NOT-AND: Y = (A · B)'."
      },
      {
        "q": "For an OR gate with inputs A = 1 and B = 0, the output Y is:",
        "opts": [
          "0",
          "1",
          "2",
          "Undefined"
        ],
        "ans": 1,
        "exp": "OR gate gives 1 whenever at least one input is 1."
      },
      {
        "q": "Which logic gate gives output 1 ONLY when both inputs are 1?",
        "opts": [
          "OR gate",
          "AND gate",
          "NOR gate",
          "XOR gate"
        ],
        "ans": 1,
        "exp": "AND gate: Y = A · B = 1 iff A = 1 and B = 1."
      },
      {
        "q": "The process of superimposing a low-frequency message signal onto a high-frequency carrier wave is called:",
        "opts": [
          "Rectification",
          "Modulation",
          "Amplification",
          "Attenuation"
        ],
        "ans": 1,
        "exp": "Modulation enables practical antenna sizes and long-distance wireless transmission."
      },
      {
        "q": "The maximum line-of-sight range d_m of a TV transmitting antenna of height h (Earth radius R) is:",
        "opts": [
          "√(Rh)",
          "√(2Rh)",
          "2Rh",
          "R / h"
        ],
        "ans": 1,
        "exp": "d_m = √(2Rh)."
      },
      {
        "q": "Sky-wave propagation uses reflection of radio waves (3–30 MHz) from which atmospheric layer?",
        "opts": [
          "Troposphere",
          "Ionosphere",
          "Stratosphere",
          "Exosphere"
        ],
        "ans": 1,
        "exp": "The ionosphere reflects HF radio waves back to Earth."
      },
      {
        "q": "For an amplitude-modulated (AM) wave without distortion, the modulation index μ should lie in the range:",
        "opts": [
          "0 ≤ μ ≤ 1",
          "μ > 1",
          "μ < 0",
          "μ = ∞"
        ],
        "ans": 0,
        "exp": "Over-modulation (μ > 1) causes signal distortion; hence 0 ≤ μ ≤ 1."
      }
    ],
    "short": [
      {
        "q": "Write any two properties of electromagnetic waves.",
        "marks": 2,
        "ans": "(1) EM waves are transverse in nature (E ⊥ B ⊥ direction of propagation). (2) They do not require a material medium and travel in vacuum at c = 1/√(μ₀ε₀) = 3 × 10⁸ m/s."
      },
      {
        "q": "State the two conditions required for Total Internal Reflection (TIR).",
        "marks": 2,
        "ans": "(1) Light must travel from an optically denser medium to a rarer medium. (2) Angle of incidence in the denser medium must be greater than the critical angle (i > i_c)."
      },
      {
        "q": "What are coherent sources of light? Why can two independent light bulbs not produce a sustained interference pattern?",
        "marks": 2,
        "ans": "Coherent sources emit light waves of the same frequency with a constant phase difference. Two independent bulbs undergo random phase changes (~10⁸ times/sec), so the interference pattern shifts too rapidly to be seen."
      },
      {
        "q": "Define threshold frequency and stopping potential in photoelectric effect.",
        "marks": 2,
        "ans": "Threshold frequency (ν₀): minimum frequency of incident radiation below which no photoelectrons are emitted regardless of intensity. Stopping potential (V₀): minimum negative anode potential that reduces photoelectric current to zero (eV₀ = K_max)."
      },
      {
        "q": "Calculate the de Broglie wavelength of an electron accelerated through a potential difference of 100 V.",
        "marks": 2,
        "ans": "λ = 12.27 / √V Å = 12.27 / √100 Å = 12.27 / 10 = 1.227 Å (0.1227 nm)."
      },
      {
        "q": "State any two postulates of Bohr's atomic model for the hydrogen atom.",
        "marks": 2,
        "ans": "(1) Electrons revolve in certain stable orbits without radiating energy where L = nh/(2π). (2) Radiation is emitted or absorbed only when an electron jumps between orbits: hν = E_i − E_f."
      },
      {
        "q": "Define mass defect and nuclear binding energy.",
        "marks": 2,
        "ans": "Mass defect (Δm) is the difference between the total mass of constituent nucleons and the actual mass of the nucleus: Δm = [Z m_p + (A − Z) m_n] − M. Binding energy E_b = Δm c² is the energy required to break the nucleus into free nucleons."
      },
      {
        "q": "Differentiate between intrinsic and extrinsic semiconductors (two points).",
        "marks": 2,
        "ans": "(1) Intrinsic semiconductors are pure (Si, Ge) with n_e = n_h; extrinsic semiconductors are doped with impurities (n_e ≠ n_h). (2) Extrinsic semiconductors have much higher electrical conductivity at room temperature."
      },
      {
        "q": "Draw the logic symbol and write the truth table of a NAND gate.",
        "marks": 2,
        "ans": "Symbol: AND gate followed by an inversion bubble at output Y = (A·B)'. Truth table: (0,0)→1; (0,1)→1; (1,0)→1; (1,1)→0."
      },
      {
        "q": "Why is modulation necessary for transmitting low-frequency signals over long distances? (Give two reasons.)",
        "marks": 2,
        "ans": "(1) Practical antenna height (l ≈ λ/4): a 15 kHz audio wave would need a 5 km tall antenna, whereas a 1 MHz carrier needs only ~75 m. (2) Effective power radiated by an antenna is proportional to (l/λ)², so higher frequency radiates much more efficiently (and avoids mixing of signals from different stations)."
      }
    ],
    "long": [
      {
        "q": "Derive the Lens Maker's Formula: 1/f = (μ − 1)(1/R₁ − 1/R₂) for a thin convex lens placed in air.",
        "marks": 5,
        "ans": "Use refraction at a single spherical surface (μ₂/v − μ₁/u = (μ₂ − μ₁)/R) twice. At first surface (air → glass): μ/v' − 1/u = (μ − 1)/R₁. At second surface (glass → air, virtual object at v'): 1/v − μ/v' = (1 − μ)/R₂ = −(μ − 1)/R₂. Adding the two equations: 1/v − 1/u = (μ − 1)(1/R₁ − 1/R₂). Setting u = ∞ ⇒ v = f gives 1/f = (μ − 1)(1/R₁ − 1/R₂)."
      },
      {
        "q": "Describe Young's double-slit experiment and derive the expression for fringe width β = λD/d.",
        "marks": 5,
        "ans": "Two coherent slits S₁, S₂ separated by d illuminate a screen at distance D (D ≫ d). For point P at distance y from central maxima O, path difference Δx = S₂P − S₁P ≈ yd/D. Bright fringes: yd/D = nλ ⇒ y_n = nλD/d. Fringe width β = y_(n+1) − y_n = λD/d (same for dark fringes)."
      },
      {
        "q": "State the laws of photoelectric emission and explain them using Einstein's photoelectric equation (hν = φ₀ + ½ mv_max²).",
        "marks": 5,
        "ans": "Laws: (1) Emission is instantaneous; (2) Exists a threshold frequency ν₀ below which no emission occurs; (3) K_max increases linearly with frequency and is independent of intensity; (4) Photoelectric current ∝ intensity. Einstein's equation K_max = hν − hν₀ = h(ν − ν₀) explains all four laws via one-photon–one-electron interaction."
      },
      {
        "q": "What is rectification? Explain the working of a p-n junction diode as a FULL-WAVE rectifier with a neat circuit diagram and input/output waveforms.",
        "marks": 5,
        "ans": "Rectification converts AC to pulsating DC. Full-wave rectifier uses a centre-tap transformer and two diodes D₁, D₂ with load R_L. During positive half-cycle, D₁ is forward biased (conducts) and D₂ is reverse biased. During negative half-cycle, D₂ is forward biased (conducts) and D₁ is reverse biased. Current flows through R_L in the SAME direction in both half-cycles. Diagram + waveforms carry 2 marks."
      }
    ]
  },
  "B12-08": {
    "objGiven": 40,
    "objAttempt": 20,
    "shortGiven": 10,
    "shortAttempt": 5,
    "longGiven": 4,
    "longAttempt": 2,
    "objective": [
      {
        "q": "The IUPAC name of CH₃–CH(Cl)–CH₂–CH₃ is:",
        "opts": [
          "1-Chlorobutane",
          "2-Chlorobutane",
          "3-Chlorobutane",
          "Isobutyl chloride"
        ],
        "ans": 1,
        "exp": "Numbering from the end nearer to Cl gives 2-chlorobutane."
      },
      {
        "q": "Which of the following alkyl halides undergoes S_N1 reaction MOST rapidly?",
        "opts": [
          "CH₃Cl",
          "CH₃CH₂Cl",
          "(CH₃)₂CHCl",
          "(CH₃)₃CCl"
        ],
        "ans": 3,
        "exp": "S_N1 proceeds via carbocation stability: 3° > 2° > 1° > methyl, so tert-butyl chloride reacts fastest."
      },
      {
        "q": "S_N2 reaction of an optically active alkyl halide proceeds with:",
        "opts": [
          "Retention of configuration",
          "Complete inversion of configuration (Walden inversion)",
          "Racemisation",
          "No stereochemical change"
        ],
        "ans": 1,
        "exp": "Backside nucleophilic attack in S_N2 causes complete inversion of configuration."
      },
      {
        "q": "Reaction of alkyl halide with sodium metal in dry ether to form a higher alkane is called:",
        "opts": [
          "Fittig reaction",
          "Wurtz reaction",
          "Sandmeyer reaction",
          "Friedel-Crafts reaction"
        ],
        "ans": 1,
        "exp": "2 R–X + 2 Na → R–R + 2 NaX (Wurtz reaction)."
      },
      {
        "q": "Chloroform (CHCl₃) is stored in dark-coloured bottles filled to the brim to prevent oxidation into the poisonous gas:",
        "opts": [
          "Chlorine",
          "Phosgene (COCl₂)",
          "Carbon monoxide",
          "Sulphur dioxide"
        ],
        "ans": 1,
        "exp": "2CHCl₃ + O₂ (light) → 2COCl₂ (phosgene) + 2HCl."
      },
      {
        "q": "Lucas reagent (conc. HCl + anhydrous ZnCl₂) is used to distinguish between:",
        "opts": [
          "Aldehydes and ketones",
          "Primary, secondary and tertiary alcohols",
          "Amines and amides",
          "Alkanes and alkenes"
        ],
        "ans": 1,
        "exp": "3° alcohols give immediate turbidity, 2° in ~5 min, and 1° do not give turbidity at room temperature."
      },
      {
        "q": "Heating ethanol with excess conc. H₂SO₄ at 443 K gives:",
        "opts": [
          "Diethyl ether",
          "Ethene (CH₂=CH₂)",
          "Ethanal",
          "Ethanoic acid"
        ],
        "ans": 1,
        "exp": "At 443 K dehydration gives ethene; at 413 K with excess ethanol it gives diethyl ether."
      },
      {
        "q": "Reaction of sodium phenoxide with CO₂ followed by acidification to yield salicylic acid is:",
        "opts": [
          "Reimer-Tiemann reaction",
          "Kolbe's reaction",
          "Williamson synthesis",
          "Cannizzaro reaction"
        ],
        "ans": 1,
        "exp": "Kolbe's reaction converts phenol → salicylic acid (2-hydroxybenzoic acid)."
      },
      {
        "q": "Treating phenol with CHCl₃ and aqueous NaOH followed by acidification gives salicylaldehyde. This is:",
        "opts": [
          "Kolbe's reaction",
          "Reimer-Tiemann reaction",
          "Gattermann reaction",
          "Perkin reaction"
        ],
        "ans": 1,
        "exp": "Reimer-Tiemann reaction introduces a –CHO group at the ortho position of phenol."
      },
      {
        "q": "Williamson synthesis is used for the preparation of:",
        "opts": [
          "Aldehydes",
          "Ethers",
          "Carboxylic acids",
          "Amines"
        ],
        "ans": 1,
        "exp": "R–O⁻Na⁺ + R'–X → R–O–R' + NaX (S_N2 synthesis of ethers)."
      },
      {
        "q": "Phenol is more acidic than ethanol mainly because:",
        "opts": [
          "Phenoxide ion is stabilised by resonance",
          "Ethoxide ion is stabilised by resonance",
          "Phenol has higher molar mass",
          "Ethanol forms stronger H-bonds"
        ],
        "ans": 0,
        "exp": "Delocalisation of negative charge over the benzene ring stabilises the phenoxide ion."
      },
      {
        "q": "Which reagent gives a silver mirror with aldehydes but NOT with ketones?",
        "opts": [
          "Lucas reagent",
          "Tollens' reagent (ammoniacal AgNO₃)",
          "Br₂ water",
          "NaHCO₃"
        ],
        "ans": 1,
        "exp": "Aldehydes reduce Tollens' reagent [Ag(NH₃)₂]⁺ to metallic silver (silver mirror test)."
      },
      {
        "q": "Which of the following compounds undergoes the Cannizzaro reaction?",
        "opts": [
          "Acetaldehyde (CH₃CHO)",
          "Formaldehyde (HCHO)",
          "Acetone (CH₃COCH₃)",
          "Propanal (CH₃CH₂CHO)"
        ],
        "ans": 1,
        "exp": "Aldehydes lacking an α-hydrogen (HCHO, C₆H₅CHO) undergo Cannizzaro disproportionation with conc. alkali."
      },
      {
        "q": "Aldol condensation takes place in aldehydes and ketones having at least one:",
        "opts": [
          "Benzene ring",
          "α-hydrogen atom",
          "β-hydrogen atom",
          "Carboxyl group"
        ],
        "ans": 1,
        "exp": "Dilute alkali abstracts an acidic α-hydrogen to form an enolate ion."
      },
      {
        "q": "Reduction of a carbonyl group (>C=O) to >CH₂ using Zn-Hg and conc. HCl is called:",
        "opts": [
          "Wolff-Kishner reduction",
          "Clemmensen reduction",
          "Rosenmund reduction",
          "Stephen reduction"
        ],
        "ans": 1,
        "exp": "Clemmensen reduction uses Zn-Hg / conc. HCl; Wolff-Kishner uses NH₂NH₂ / KOH."
      },
      {
        "q": "Acid chloride (RCOCl) is selectively reduced to aldehyde (RCHO) by H₂ over Pd-BaSO₄. This is:",
        "opts": [
          "Rosenmund reduction",
          "Etard reaction",
          "Hell-Volhard-Zelinsky reaction",
          "Cannizzaro reaction"
        ],
        "ans": 0,
        "exp": "Rosenmund reduction converts RCOCl → RCHO using H₂ / Pd-BaSO₄."
      },
      {
        "q": "Which of the following carboxylic acids is the STRONGEST acid?",
        "opts": [
          "CH₃COOH",
          "ClCH₂COOH",
          "Cl₂CHCOOH",
          "CCl₃COOH"
        ],
        "ans": 3,
        "exp": "Three electron-withdrawing –Cl atoms (−I effect) strongly stabilise the trichloroacetate anion."
      },
      {
        "q": "Carboxylic acids react with NaHCO₃ to evolve brisk effervescence of which gas?",
        "opts": [
          "H₂",
          "CO₂",
          "O₂",
          "NH₃"
        ],
        "ans": 1,
        "exp": "RCOOH + NaHCO₃ → RCOONa + H₂O + CO₂↑."
      },
      {
        "q": "The reaction of a primary amide (RCONH₂) with Br₂ and aqueous/ethanolic NaOH to give a primary amine with one carbon less is:",
        "opts": [
          "Gabriel phthalimide synthesis",
          "Hoffmann bromamide degradation",
          "Carbylamine reaction",
          "Diazotisation"
        ],
        "ans": 1,
        "exp": "RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O."
      },
      {
        "q": "Which test is given ONLY by primary amines (both aliphatic and aromatic) producing a foul-smelling isocyanide?",
        "opts": [
          "Hinsberg test",
          "Carbylamine test",
          "Iodoform test",
          "Fehling's test"
        ],
        "ans": 1,
        "exp": "RNH₂ + CHCl₃ + 3KOH (heat) → R–NC (foul-smelling isocyanide) + 3KCl + 3H₂O."
      },
      {
        "q": "Hinsberg's reagent used to distinguish 1°, 2° and 3° amines is:",
        "opts": [
          "Benzenesulphonyl chloride (C₆H₅SO₂Cl)",
          "Acetyl chloride",
          "Nitrous acid",
          "Chloroform + KOH"
        ],
        "ans": 0,
        "exp": "Benzenesulphonyl chloride gives alkali-soluble sulphonamide with 1°, insoluble with 2°, and no reaction with 3° amines."
      },
      {
        "q": "Aniline on treatment with NaNO₂ + HCl at 273–278 K (0–5 °C) forms:",
        "opts": [
          "Nitrobenzene",
          "Benzenediazonium chloride (C₆H₅N₂⁺Cl⁻)",
          "Phenol directly",
          "Benzene"
        ],
        "ans": 1,
        "exp": "Diazotisation at 0–5 °C yields benzenediazonium chloride."
      },
      {
        "q": "In aqueous solution, which methyl-substituted amine is the strongest base?",
        "opts": [
          "NH₃",
          "CH₃NH₂",
          "(CH₃)₂NH",
          "(CH₃)₃N"
        ],
        "ans": 2,
        "exp": "Combined inductive, solvation and steric effects in water make (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃."
      },
      {
        "q": "Aniline is a weaker base than methylamine because:",
        "opts": [
          "Lone pair on N is delocalised into the benzene ring by resonance",
          "Aniline is insoluble in acid",
          "Methyl group is electron-withdrawing",
          "Aniline has higher boiling point"
        ],
        "ans": 0,
        "exp": "Resonance reduces electron density on the nitrogen atom of aniline."
      },
      {
        "q": "Glucose is an:",
        "opts": [
          "Aldohexose",
          "Ketohexose",
          "Aldopentose",
          "Disaccharide"
        ],
        "ans": 0,
        "exp": "Glucose has 6 carbons and an aldehyde group (aldohexose); fructose is a ketohexose."
      },
      {
        "q": "Which of the following is a non-reducing sugar?",
        "opts": [
          "Glucose",
          "Maltose",
          "Lactose",
          "Sucrose"
        ],
        "ans": 3,
        "exp": "In sucrose, the reducing groups of both glucose (C1) and fructose (C2) are tied up in the glycosidic bond."
      },
      {
        "q": "The bond linking two amino acids in a protein is called a:",
        "opts": [
          "Glycosidic linkage",
          "Peptide linkage (–CONH–)",
          "Phosphodiester bond",
          "Ether linkage"
        ],
        "ans": 1,
        "exp": "Condensation between –COOH of one amino acid and –NH₂ of another forms a peptide bond."
      },
      {
        "q": "Which base is present in RNA but NOT in DNA?",
        "opts": [
          "Adenine",
          "Guanine",
          "Cytosine",
          "Uracil"
        ],
        "ans": 3,
        "exp": "DNA contains A, G, C, T; RNA contains A, G, C, U (uracil instead of thymine)."
      },
      {
        "q": "Deficiency of Vitamin C (ascorbic acid) causes:",
        "opts": [
          "Rickets",
          "Scurvy",
          "Beri-beri",
          "Night blindness"
        ],
        "ans": 1,
        "exp": "Vitamin C deficiency leads to scurvy (bleeding gums)."
      },
      {
        "q": "Which of the following is a water-soluble vitamin?",
        "opts": [
          "Vitamin A",
          "Vitamin D",
          "Vitamin E",
          "Vitamin B₁₂"
        ],
        "ans": 3,
        "exp": "B-complex and Vitamin C are water-soluble; A, D, E, K are fat-soluble."
      },
      {
        "q": "The monomer of natural rubber is:",
        "opts": [
          "Chloroprene",
          "Isoprene (2-methyl-1,3-butadiene)",
          "Styrene",
          "Tetrafluoroethene"
        ],
        "ans": 1,
        "exp": "Natural rubber is cis-1,4-polyisoprene."
      },
      {
        "q": "Nylon-6,6 is a condensation polymer formed from:",
        "opts": [
          "Caprolactam",
          "Hexamethylenediamine and adipic acid",
          "Ethylene glycol and terephthalic acid",
          "Phenol and formaldehyde"
        ],
        "ans": 1,
        "exp": "Both monomers have 6 carbon atoms each, forming a polyamide (Nylon-6,6)."
      },
      {
        "q": "Teflon (PTFE) is obtained by polymerisation of:",
        "opts": [
          "Vinyl chloride",
          "Tetrafluoroethene (CF₂=CF₂)",
          "Acrylonitrile",
          "Ethene"
        ],
        "ans": 1,
        "exp": "n CF₂=CF₂ → (–CF₂–CF₂–)_n (Polytetrafluoroethene / Teflon)."
      },
      {
        "q": "Bakelite is a thermosetting polymer obtained from:",
        "opts": [
          "Urea and formaldehyde",
          "Phenol and formaldehyde",
          "Melamine and formaldehyde",
          "Styrene and butadiene"
        ],
        "ans": 1,
        "exp": "Cross-linked phenol-formaldehyde resin is Bakelite."
      },
      {
        "q": "Which of the following is a biodegradable polymer?",
        "opts": [
          "Polythene",
          "PVC",
          "PHBV",
          "Polystyrene"
        ],
        "ans": 2,
        "exp": "PHBV (Poly β-hydroxybutyrate-co-β-hydroxyvalerate) and Nylon-2-nylon-6 are biodegradable polymers."
      },
      {
        "q": "Aspirin (acetylsalicylic acid) acts as both an:",
        "opts": [
          "Antibiotic and antiseptic",
          "Analgesic and antipyretic",
          "Antacid and tranquilliser",
          "Antihistamine and disinfectant"
        ],
        "ans": 1,
        "exp": "Aspirin relieves pain (analgesic) and reduces fever (antipyretic), and also prevents blood clotting."
      },
      {
        "q": "Dettol is a widely used antiseptic mixture of:",
        "opts": [
          "Chloroxylenol and terpineol",
          "Phenol and ethanol",
          "Bithionol and iodine",
          "Boric acid and glycerol"
        ],
        "ans": 0,
        "exp": "Dettol consists of chloroxylenol and terpineol."
      },
      {
        "q": "Which of the following is an artificial sweetening agent that is unstable at cooking temperatures?",
        "opts": [
          "Sucralose",
          "Aspartame",
          "Saccharin",
          "Alitame"
        ],
        "ans": 1,
        "exp": "Aspartame decomposes at cooking temperature, so it is limited to cold foods and soft drinks."
      },
      {
        "q": "Drugs used to treat stress and mild or severe mental diseases are called:",
        "opts": [
          "Analgesics",
          "Tranquillisers",
          "Antacids",
          "Antiseptics"
        ],
        "ans": 1,
        "exp": "Tranquillisers (e.g., Equanil, Valium) relieve anxiety, stress and tension."
      },
      {
        "q": "Sodium benzoate is commonly used as a:",
        "opts": [
          "Food preservative",
          "Artificial sweetener",
          "Antibiotic",
          "Detergent"
        ],
        "ans": 0,
        "exp": "Sodium benzoate prevents spoilage of jams, squashes and sauces."
      }
    ],
    "short": [
      {
        "q": "Why are haloarenes (like chlorobenzene) much less reactive than haloalkanes towards nucleophilic substitution reactions? (Give two reasons.)",
        "marks": 2,
        "ans": "(1) Resonance gives partial double-bond character to the C–Cl bond, making it harder to cleave. (2) Carbon in C–Cl is sp² hybridised (shorter, stronger bond than sp³ in haloalkanes), and phenyl cation is unstable."
      },
      {
        "q": "Write the chemical equation for: (a) Sandmeyer reaction and (b) Finkelstein reaction.",
        "marks": 2,
        "ans": "(a) C₆H₅N₂⁺Cl⁻ + CuCl/HCl → C₆H₅Cl + N₂. (b) R–X + NaI (dry acetone) → R–I + NaX (X = Cl, Br)."
      },
      {
        "q": "How will you convert phenol to: (a) picric acid and (b) benzene?",
        "marks": 2,
        "ans": "(a) Phenol + conc. HNO₃ → 2,4,6-trinitrophenol (picric acid). (b) Phenol + Zn dust (heat) → Benzene + ZnO."
      },
      {
        "q": "Distinguish chemically between propanal (CH₃CH₂CHO) and propanone (CH₃COCH₃).",
        "marks": 2,
        "ans": "Tollens' test: propanal gives a shiny silver mirror with ammoniacal AgNO₃; propanone does not. (Or Fehling's test: propanal gives reddish-brown Cu₂O precipitate; propanone does not.)"
      },
      {
        "q": "Write the chemical equation for Hell-Volhard-Zelinsky (HVZ) reaction.",
        "marks": 2,
        "ans": "R–CH₂–COOH + X₂ (red P, followed by H₂O) → R–CH(X)–COOH (X = Cl, Br; α-halocarboxylic acid)."
      },
      {
        "q": "Write Gabriel phthalimide synthesis for preparing a primary aliphatic amine. Why can aniline not be prepared by this method?",
        "marks": 2,
        "ans": "Phthalimide + KOH → potassium phthalimide + R–X → N-alkylphthalimide + aq. NaOH → R–NH₂. Aniline cannot be prepared because aryl halides do not undergo nucleophilic substitution with the phthalimide anion."
      },
      {
        "q": "What is denaturation of proteins? Give one everyday example.",
        "marks": 2,
        "ans": "Physical change (heating) or chemical change (pH change) disturbs hydrogen bonds, unfolding globules and destroying secondary and tertiary structures (primary structure stays intact), causing loss of activity. Example: coagulation of egg white on boiling / curdling of milk."
      },
      {
        "q": "Write two structural differences between DNA and RNA.",
        "marks": 2,
        "ans": "(1) DNA contains 2-deoxy-D-ribose sugar; RNA contains D-ribose. (2) DNA has thymine (T) and is double-stranded; RNA has uracil (U) and is usually single-stranded."
      },
      {
        "q": "Differentiate between addition polymers and condensation polymers with one example each.",
        "marks": 2,
        "ans": "Addition polymers form by repeated addition of unsaturated monomers without loss of any small molecule (e.g., polythene, PVC). Condensation polymers form by reaction between bifunctional monomers with elimination of small molecules like H₂O/NH₃ (e.g., Nylon-6,6, Terylene)."
      },
      {
        "q": "Differentiate between antiseptics and disinfectants with one example each.",
        "marks": 2,
        "ans": "Antiseptics are applied to living tissues (wounds, cuts) to kill/prevent microbes (e.g., Dettol, 0.2% phenol). Disinfectants are applied to inanimate objects like floors and drains (e.g., 1% phenol, bleaching powder)."
      }
    ],
    "long": [
      {
        "q": "Explain the mechanisms of S_N1 and S_N2 reactions of haloalkanes with suitable examples and compare their stereochemistry and reactivity order.",
        "marks": 5,
        "ans": "S_N1: two-step unimolecular mechanism (rate = k[RX]), forms planar carbocation intermediate, leads to racemisation; reactivity 3° > 2° > 1° > CH₃X (e.g., (CH₃)₃CBr + OH⁻). S_N2: single-step bimolecular concerted mechanism (rate = k[RX][Nu⁻]), backside attack via pentacoordinate transition state, leads to Walden inversion; reactivity CH₃X > 1° > 2° > 3° (e.g., CH₃Cl + OH⁻)."
      },
      {
        "q": "Write balanced chemical equations and brief explanations for any five of the following named reactions: (a) Aldol condensation, (b) Cannizzaro reaction, (c) Reimer-Tiemann reaction, (d) Kolbe's reaction, (e) Hoffmann bromamide degradation, (f) Carbylamine reaction.",
        "marks": 5,
        "ans": "(a) 2CH₃CHO (dil. NaOH) → CH₃CH(OH)CH₂CHO (heat → CH₃CH=CHCHO + H₂O). (b) 2HCHO + conc. KOH → CH₃OH + HCOOK. (c) Phenol + CHCl₃ + aq. NaOH → (H⁺) → o-hydroxybenzaldehyde. (d) Sodium phenoxide + CO₂ (400 K, 4–7 atm) → (H⁺) → salicylic acid. (e) RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O. (f) RNH₂ + CHCl₃ + 3KOH (heat) → RNC + 3KCl + 3H₂O. (1 mark each for any 5)."
      },
      {
        "q": "Give chemical reactions of D-glucose with: (a) HI (prolonged heating), (b) Br₂ water, (c) conc. HNO₃, (d) acetic anhydride, and (e) hydroxylamine (NH₂OH), stating what each reaction proves about the structure of glucose.",
        "marks": 5,
        "ans": "(a) Glucose + HI (heat) → n-hexane (proves all 6 carbons are in a straight chain). (b) Glucose + Br₂ water → gluconic acid (proves carbonyl group is an aldehyde). (c) Glucose + conc. HNO₃ → saccharic acid (proves presence of a primary –CH₂OH group). (d) Glucose + 5 (CH₃CO)₂O → glucose pentaacetate (proves 5 –OH groups on different carbons). (e) Glucose + NH₂OH → glucose oxime (confirms presence of a carbonyl group)."
      },
      {
        "q": "Write the monomers and chemical equations for the preparation of: (a) Nylon-6,6, (b) Buna-S, (c) Terylene (Dacron), (d) Teflon, and (e) PVC. Mention one use of each.",
        "marks": 5,
        "ans": "(a) Hexamethylenediamine + adipic acid → Nylon-6,6 (sheets, bristles, textiles). (b) 1,3-Butadiene + styrene → Buna-S (auto tyres, footwear). (c) Ethylene glycol + terephthalic acid → Terylene/Dacron (crease-resistant fabrics). (d) Tetrafluoroethene → Teflon (non-stick cookware, gaskets). (e) Vinyl chloride → PVC (pipes, raincoats, cable insulation)."
      }
    ]
  }
};

  function escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function formatTimer(sec) {
    const s = Math.max(0, sec);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    const pad = function (n) { return n < 10 ? "0" + n : "" + n; };
    return (h > 0 ? pad(h) + ":" : "") + pad(m) + ":" + pad(r);
  }

  /**
   * BSEB Official "Attempt any N of M" Scoring Rule:
   * Only the first N answered MCQs in question-number order (Q1 -> QM) are evaluated.
   * Extra answered questions beyond the first N are marked as "Not counted".
   * No negative marking.
   */
  function evaluateAttemptAny(answers, objective, limit) {
    const maxN = Math.min(Number(limit) || objective.length, objective.length);
    const countedSet = {};
    const extraSet = {};
    let countedAnswered = 0;
    let totalAnswered = 0;
    let score = 0;

    for (let i = 0; i < objective.length; i++) {
      const a = answers[i];
      if (a !== null && a !== undefined) {
        totalAnswered++;
        if (countedAnswered < maxN) {
          countedSet[i] = true;
          countedAnswered++;
          if (a === objective[i].ans) score++;
        } else {
          extraSet[i] = true;
        }
      }
    }
    return {
      score: score,
      maxScore: maxN,
      countedAnswered: countedAnswered,
      totalAnswered: totalAnswered,
      extraCount: Math.max(0, totalAnswered - maxN),
      countedSet: countedSet,
      extraSet: extraSet,
    };
  }
  window.__TMA_B12_SCORE__ = evaluateAttemptAny;

  // Local 1-attempt lock store
  function readAttempts() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch (e) { return {}; }
  }
  function writeAttempts(map) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(map)); } catch (e) {}
  }
  function attemptKey(passcode, testId) {
    return String(passcode || "").trim().toUpperCase() + "::" + testId;
  }
  function hasLocalAttempt(passcode, testId) {
    return Boolean(readAttempts()[attemptKey(passcode, testId)]);
  }
  function saveLocalAttempt(passcode, testId, data) {
    const m = readAttempts();
    m[attemptKey(passcode, testId)] = data;
    writeAttempts(m);
  }
  function getAnyLocalAttemptForTest(testId) {
    const m = readAttempts();
    const keys = Object.keys(m);
    for (let i = 0; i < keys.length; i++) {
      if (keys[i].endsWith("::" + testId)) return m[keys[i]];
    }
    return null;
  }
  function clearDemoAttempts(testId) {
    const m = readAttempts();
    DEMO_PASSCODES.forEach(function (code) {
      delete m[attemptKey(code, testId)];
    });
    writeAttempts(m);
  }

  let activePhase = "all";
  let activeSubject = "all";
  let pendingTest = null;
  let runnerState = null;

  function applyFeeLabels() {
    document.querySelectorAll("[data-series-fee]").forEach(function (el) {
      el.textContent = SERIES_FEE_LABEL;
    });
  }

  function renderTestCard(t) {
    const prev = getAnyLocalAttemptForTest(t.id);
    const hasPaper = Boolean(TEST_PAPERS[t.id]);
    const isLive = t.status === "LIVE" && hasPaper;
    const badgeCls = prev ? "done" : (isLive ? "live" : "soon");
    const badgeTxt = prev ? "Attempted ✓" : (isLive ? "LIVE • Ready" : "Coming Soon");
    const subjCls = "pts-subject-" + t.subject.toLowerCase();
    const sessionHtml = t.session ? '<span class="pts-session-badge">' + escapeHtml(t.session) + '</span>' : "";
    const patternNote = "MCQ: " + t.objGiven + " given, attempt any " + t.objAttempt + " (" + t.objMarks + "m) • Short: " + t.shortGiven + "→" + t.shortAttempt + " × 2 • Long: " + t.longGiven + "→" + t.longAttempt + " × 5";

    let actionHtml = "";
    if (prev) {
      actionHtml = '<button type="button" class="btn btn-ghost btn-sm" disabled>Submitted (' + prev.score + '/' + prev.maxScore + ' MCQ)</button>';
    } else if (isLive) {
      actionHtml = '<button type="button" class="btn btn-gold btn-sm" data-start-test="' + t.id + '">Start Test (Passcode) →</button>';
    } else {
      actionHtml = '<span class="pts-status soon" style="font-size:.78rem">Unlocks on ' + escapeHtml(t.date) + '</span>';
    }

    return ''
      + '<article class="pts-test-card ' + subjCls + '">'
      + '  <div class="pts-test-top">'
      + '    <span class="pts-test-id">' + escapeHtml(t.id) + ' • ' + escapeHtml(t.subject) + sessionHtml + '</span>'
      + '    <span class="pts-status ' + badgeCls + '">' + badgeTxt + '</span>'
      + '  </div>'
      + '  <div class="pts-test-date">📅 ' + escapeHtml(t.date) + ' (' + escapeHtml(t.day) + ') • ' + escapeHtml(t.marks + ' Marks') + ' • ' + escapeHtml(t.durationLabel) + '</div>'
      + '  <h3>' + escapeHtml(t.title) + '</h3>'
      + '  <p class="pts-test-syl">' + escapeHtml(t.syllabus) + '</p>'
      + '  <div class="pts-test-meta">'
      + '    <span>' + escapeHtml(patternNote) + '</span>'
      + '  </div>'
      + '  <div class="pts-test-actions">' + actionHtml + '</div>'
      + '</article>';
  }

  function renderDashboard() {
    const body = document.getElementById("pts-dashboard-body");
    if (!body) return;

    const filtered = TESTS.filter(function (t) {
      const phaseOk = activePhase === "all" || t.phase === activePhase;
      const subjOk = activeSubject === "all" || t.subject === activeSubject;
      return phaseOk && subjOk;
    });

    if (!filtered.length) {
      body.innerHTML = '<div class="panel"><p>No tests match this filter.</p></div>';
      return;
    }

    // Group by phase when showing all phases, and show Practical Gap (11–21 Jan) between 9 Jan and 22 Jan
    const beforeGap = filtered.filter(function (t) { return t.isoDate < "2027-01-11"; });
    const afterGap = filtered.filter(function (t) { return t.isoDate > "2027-01-21"; });

    let html = "";
    if (beforeGap.length) {
      html += '<div class="pts-test-grid">' + beforeGap.map(renderTestCard).join("") + '</div>';
    }
    if (beforeGap.length && afterGap.length) {
      html += ''
        + '<div class="pts-b12-gap" role="note">'
        + '  <div><strong>🧪 BSEB Practical Exams Gap: 11 Jan – 21 Jan 2027</strong><br>'
        + '  Physics, Chemistry &amp; Biology school practicals — no academy tests scheduled during these dates.</div>'
        + '  <span class="pts-session-badge">No Tests: 11–21 Jan</span>'
        + '</div>';
    }
    if (afterGap.length) {
      html += '<div class="pts-test-grid">' + afterGap.map(renderTestCard).join("") + '</div>';
    }

    body.innerHTML = html;

    body.querySelectorAll("[data-start-test]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-start-test");
        const t = TESTS.find(function (x) { return x.id === id; });
        if (t && TEST_PAPERS[t.id]) openPasscodeModal(t);
      });
    });
  }

  function initFilters() {
    document.querySelectorAll(".pts-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".pts-tab").forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        activePhase = btn.getAttribute("data-phase") || "all";
        renderDashboard();
      });
    });
    document.querySelectorAll(".pts-subj-chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".pts-subj-chip").forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        activeSubject = btn.getAttribute("data-subject") || "all";
        renderDashboard();
      });
    });
  }

  // Registration WhatsApp preview
  function initRegistrationForm() {
    const nameEl = document.getElementById("reg-name");
    const streamEl = document.getElementById("reg-stream");
    const schoolEl = document.getElementById("reg-school");
    const previewEl = document.getElementById("reg-wa-preview");
    const waBtn = document.getElementById("reg-wa-btn");
    if (!waBtn) return;

    function buildMsg() {
      const n = (nameEl && nameEl.value.trim()) || "[Your Name]";
      const st = (streamEl && streamEl.value) || "PCM (Physics, Chemistry, Maths)";
      const sc = (schoolEl && schoolEl.value.trim()) || "[Your College / School]";
      return "Hello Er. Shahbaz Nadeem Sir, I want to register for the Bihar Board Class 12 (Inter Science) Test Series 2027 (20 Tests — Physics, Chemistry, Maths, Biology).\n"
        + "Name: " + n + "\n"
        + "Stream: " + st + "\n"
        + "College/School: " + sc + "\n"
        + "Please share the fee details and my unique TMA-XXXX passcode.";
    }
    function refresh() {
      const msg = buildMsg();
      if (previewEl) previewEl.textContent = msg;
      waBtn.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
    }
    [nameEl, streamEl, schoolEl].forEach(function (el) {
      if (el) el.addEventListener("input", refresh);
      if (el) el.addEventListener("change", refresh);
    });
    refresh();
  }

  function initUpiCopy() {
    const btn = document.getElementById("upi-copy-btn");
    const val = document.getElementById("upi-id-value");
    if (!btn || !val) return;
    btn.addEventListener("click", function () {
      const text = val.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = "Copied ✓";
          setTimeout(function () { btn.textContent = "Copy UPI ID"; }, 1800);
        });
      }
    });
  }

  // Passcode Modal
  function openPasscodeModal(t) {
    pendingTest = t;
    const bd = document.getElementById("pts-modal-backdrop");
    const title = document.getElementById("pts-modal-title");
    const meta = document.getElementById("pts-modal-meta");
    const alertBox = document.getElementById("pts-modal-alert");
    const demoResetWrap = document.getElementById("pts-demo-reset-wrap");
    if (title) title.textContent = "Unlock " + t.id + ": " + t.title;
    if (meta) meta.textContent = t.date + (t.session ? " (" + t.session + ")" : "") + " • " + t.marks + " Marks (" + t.objMarks + " MCQ + " + t.subjMarks + " Subjective) • " + t.durationLabel;
    if (alertBox) { alertBox.className = "pts-alert hidden"; alertBox.textContent = ""; }
    if (demoResetWrap) demoResetWrap.classList.add("hidden");
    if (bd) bd.classList.remove("hidden");
    const codeIn = document.getElementById("gate-passcode");
    if (codeIn) codeIn.focus();
  }

  function closePasscodeModal() {
    const bd = document.getElementById("pts-modal-backdrop");
    if (bd) bd.classList.add("hidden");
    pendingTest = null;
  }

  function showModalAlert(msg, kind) {
    const alertBox = document.getElementById("pts-modal-alert");
    if (!alertBox) return;
    alertBox.className = "pts-alert " + (kind || "err");
    alertBox.textContent = msg;
  }

  function initPasscodeModal() {
    const closeBtn = document.getElementById("pts-modal-close");
    const bd = document.getElementById("pts-modal-backdrop");
    const form = document.getElementById("pts-gate-form");
    const demoResetBtn = document.getElementById("pts-demo-reset-btn");

    if (closeBtn) closeBtn.addEventListener("click", closePasscodeModal);
    if (bd) bd.addEventListener("click", function (e) { if (e.target === bd) closePasscodeModal(); });
    if (demoResetBtn) {
      demoResetBtn.addEventListener("click", function () {
        if (!pendingTest) return;
        clearDemoAttempts(pendingTest.id);
        const wrap = document.getElementById("pts-demo-reset-wrap");
        if (wrap) wrap.classList.add("hidden");
        showModalAlert("Demo attempt reset on this device. You can try the demo passcode again.", "ok");
        renderDashboard();
      });
    }

    if (!form) return;
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      if (!pendingTest) return;
      const name = (document.getElementById("gate-name").value || "").trim();
      const phone = (document.getElementById("gate-phone").value || "").trim();
      const passcode = (document.getElementById("gate-passcode").value || "").trim().toUpperCase();
      const submitBtn = document.getElementById("gate-submit-btn");

      if (!name || !/^[6-9]\d{9}$/.test(phone.replace(/\D/g, "").slice(-10))) {
        showModalAlert("Please enter your full name and a valid 10-digit WhatsApp mobile number.", "err");
        return;
      }
      if (!passcode) {
        showModalAlert("Please enter your unique TMA-XXXX passcode.", "err");
        return;
      }

      const isDemo = DEMO_PASSCODES.indexOf(passcode) !== -1;

      if (hasLocalAttempt(passcode, pendingTest.id)) {
        showModalAlert("Passcode " + passcode + " has already attempted " + pendingTest.id + " on this device. Only 1 attempt is allowed.", "err");
        if (isDemo) {
          const wrap = document.getElementById("pts-demo-reset-wrap");
          if (wrap) wrap.classList.remove("hidden");
        }
        return;
      }

      if (isDemo) {
        const testToRun = pendingTest;
        closePasscodeModal();
        startTestRunner(testToRun, { name: name, phone: phone, passcode: passcode, mode: "demo" });
        return;
      }

      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Verifying passcode…"; }
      try {
        const res = await fetch(APPS_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            action: "verify",
            series: "BSEB12",
            passcode: passcode,
            testId: pendingTest.id,
            studentName: name,
            phone: phone,
          }),
        });
        const data = await res.json();
        if (!data || !data.ok) {
          showModalAlert((data && data.message) || "Invalid or locked passcode. Contact Sir on WhatsApp 96533 18038.", "err");
          return;
        }
        const testToRun = pendingTest;
        closePasscodeModal();
        startTestRunner(testToRun, {
          name: data.studentName || name,
          phone: phone,
          passcode: passcode,
          mode: "live",
        });
      } catch (err) {
        showModalAlert("Could not connect to server to verify passcode. Please check your internet or contact WhatsApp 96533 18038.", "err");
      } finally {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Verify & Start Test →"; }
      }
    });
  }

  // Test Runner
  function startTestRunner(t, student) {
    const paper = TEST_PAPERS[t.id];
    if (!paper) return;

    runnerState = {
      test: t,
      paper: paper,
      student: student,
      part: "A",
      currentIdx: 0,
      answers: paper.objective.map(function () { return null; }),
      startedAt: Date.now(),
      remainingSec: t.durationMin * 60,
      timerId: null,
      submitted: false,
      evalResult: null,
      syncNote: "",
      copyStatus: "",
      copyLink: "",
      copyUploading: false,
    };

    const wrap = document.getElementById("pts-runner-wrap");
    const titleEl = document.getElementById("pts-runner-title");
    const stuEl = document.getElementById("pts-runner-student");
    const timerEl = document.getElementById("pts-runner-timer");
    if (titleEl) titleEl.textContent = t.id + " — " + t.title + " (" + t.marks + " Marks)";
    if (stuEl) stuEl.textContent = student.name + " • " + student.passcode + (student.mode === "demo" ? " (Demo)" : "");
    if (timerEl) timerEl.textContent = formatTimer(runnerState.remainingSec);
    if (wrap) wrap.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    runnerState.timerId = setInterval(function () {
      if (!runnerState || runnerState.submitted) return;
      runnerState.remainingSec--;
      if (timerEl) timerEl.textContent = formatTimer(runnerState.remainingSec);
      if (runnerState.remainingSec <= 0) {
        submitActiveTest(true);
      }
    }, 1000);

    runnerState.qOrder = window.TMAAntiShare ? window.TMAAntiShare.order(student.passcode, t.id, paper.objective.length) : null;
    if (window.TMAAntiShare) window.TMAAntiShare.start(student);

    renderRunnerView();
  }

  function partSwitcherHtml() {
    const t = runnerState.test;
    const p = runnerState.paper;
    return ''
      + '<div class="pts-part-tabs">'
      + '  <button type="button" class="pts-part-tab' + (runnerState.part === "A" ? " active" : "") + '" data-part="A">Section A: Objective MCQs (' + p.objAttempt + ' of ' + p.objGiven + ' • ' + t.objMarks + ' Marks)</button>'
      + '  <button type="button" class="pts-part-tab' + (runnerState.part === "B" ? " active" : "") + '" data-part="B">Section B: Subjective &amp; Copy Upload (' + t.subjMarks + ' Marks)</button>'
      + '</div>';
  }

  function bindPartTabs(body) {
    body.querySelectorAll("[data-part]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        runnerState.part = btn.getAttribute("data-part");
        renderRunnerView();
      });
    });
  }

  function renderRunnerView() {
    const body = document.getElementById("pts-runner-content");
    if (!body || !runnerState) return;
    if (runnerState.submitted) {
      if (runnerState.part === "B") renderSubjectivePart(body);
      else renderResultPart(body);
    } else {
      if (runnerState.part === "B") renderSubjectivePart(body);
      else renderObjectivePart(body);
    }
  }

  function renderObjectivePart(body) {
    const p = runnerState.paper;
    const qs = p.objective;
    const idx = runnerState.currentIdx; // display position (per-student shuffled order)
    // qOrder[displayPos] = original question index; answers[] stays in ORIGINAL paper order,
    // so the BSEB "first N answered in Q1-QM order" rule and Answers_JSON are unchanged.
    const qOrder = runnerState.qOrder && runnerState.qOrder.length === qs.length
      ? runnerState.qOrder : qs.map(function (_, i) { return i; });
    const oi0 = qOrder[idx];
    const q = qs[oi0];
    const selected = runnerState.answers[oi0];
    const keys = ["A", "B", "C", "D"];
    const ev = evaluateAttemptAny(runnerState.answers, qs, p.objAttempt);
    const overLimit = ev.totalAnswered > p.objAttempt;

    let html = partSwitcherHtml();
    html += '<div class="pts-attempt-bar' + (overLimit ? " warn" : "") + '">'
      + '  <div><strong>BSEB Attempt Rule:</strong> Attempt any <strong>' + p.objAttempt + '</strong> of ' + p.objGiven + ' MCQs (1 Mark each • Max ' + p.objAttempt + ' Marks • No Negative Marking).</div>'
      + '  <div><strong>Answered: ' + ev.totalAnswered + ' / ' + p.objAttempt + ' required</strong>'
      + (overLimit ? ' — Only the first ' + p.objAttempt + ' answered in Q1–Q' + p.objGiven + ' order will be scored!' : '')
      + '  </div>'
      + '</div>';

    html += '<div class="pts-q-card">'
      + '  <div class="pts-q-head">'
      + '    <span class="pts-q-num">Question ' + (idx + 1) + ' of ' + qs.length + (ev.extraSet[oi0] ? ' • Extra (Not Counted)' : (ev.countedSet[oi0] ? ' • Counted' : '')) + '</span>'
      + '    <span class="pts-q-sec">Section A • Objective MCQ (1 Mark)</span>'
      + '  </div>'
      + '  <div class="pts-q-text">' + escapeHtml(q.q) + '</div>'
      + '  <div class="pts-opts">';
    q.opts.forEach(function (opt, oi) {
      const sel = selected === oi ? " selected" : "";
      html += '    <button type="button" class="pts-opt' + sel + '" data-opt="' + oi + '"><span class="pts-opt-key">' + keys[oi] + '</span><span>' + escapeHtml(opt) + '</span></button>';
    });
    html += '  </div>';
    if (selected !== null) {
      html += '  <button type="button" class="pts-opt-clear" id="pts-clear-opt">Clear Answer for Q' + (idx + 1) + '</button>';
    }
    html += '</div>';

    // Question Palette
    html += '<div style="display:flex;flex-wrap:wrap;gap:.35rem;margin:.85rem 0">';
    qOrder.forEach(function (origQi, qi) {
      const isCur = qi === idx;
      const isCounted = Boolean(ev.countedSet[origQi]);
      const isExtra = Boolean(ev.extraSet[origQi]);
      let bg = "#f1f5f9", fg = "#0B1D3A", bd = "#cbd5e1";
      if (isCur) { bg = "#0B1D3A"; fg = "#fff"; bd = "#0B1D3A"; }
      else if (isCounted) { bg = "#dcfce7"; fg = "#166534"; bd = "#86efac"; }
      else if (isExtra) { bg = "#fef3c7"; fg = "#92400e"; bd = "#f59e0b"; }
      html += '<button type="button" data-qjump="' + qi + '" style="width:34px;height:32px;border-radius:8px;border:1px solid ' + bd + ';background:' + bg + ';color:' + fg + ';font-weight:700;font-size:.8rem;cursor:pointer">' + (qi + 1) + '</button>';
    });
    html += '</div>';

    html += '<div class="pts-runner-nav">'
      + '  <div style="display:flex;gap:.5rem;flex-wrap:wrap">'
      + '    <button type="button" class="btn btn-ghost btn-sm" id="pts-prev-q"' + (idx === 0 ? " disabled" : "") + '>← Previous</button>'
      + '    <button type="button" class="btn btn-primary btn-sm" id="pts-next-q"' + (idx === qs.length - 1 ? " disabled" : "") + '>Next →</button>'
      + '    <button type="button" class="btn btn-outline btn-sm" id="pts-goto-b" style="color:#0B1D3A;border-color:#0B1D3A">View Section B (Subjective) →</button>'
      + '  </div>'
      + '  <div style="display:flex;gap:.5rem;flex-wrap:wrap">'
      + '    <button type="button" class="btn btn-gold btn-sm" id="pts-submit-test">Submit Test</button>'
      + '    <button type="button" class="btn btn-ghost btn-sm" id="pts-exit-runner">Exit</button>'
      + '  </div>'
      + '</div>';

    body.innerHTML = html;
    bindPartTabs(body);

    body.querySelectorAll("[data-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        runnerState.answers[oi0] = Number(btn.getAttribute("data-opt"));
        renderRunnerView();
      });
    });
    const clearBtn = body.querySelector("#pts-clear-opt");
    if (clearBtn) clearBtn.addEventListener("click", function () { runnerState.answers[oi0] = null; renderRunnerView(); });
    body.querySelectorAll("[data-qjump]").forEach(function (btn) {
      btn.addEventListener("click", function () { runnerState.currentIdx = Number(btn.getAttribute("data-qjump")); renderRunnerView(); });
    });
    const prevBtn = body.querySelector("#pts-prev-q");
    if (prevBtn) prevBtn.addEventListener("click", function () { if (runnerState.currentIdx > 0) { runnerState.currentIdx--; renderRunnerView(); } });
    const nextBtn = body.querySelector("#pts-next-q");
    if (nextBtn) nextBtn.addEventListener("click", function () { if (runnerState.currentIdx < qs.length - 1) { runnerState.currentIdx++; renderRunnerView(); } });
    const gotoB = body.querySelector("#pts-goto-b");
    if (gotoB) gotoB.addEventListener("click", function () { runnerState.part = "B"; renderRunnerView(); });
    const subBtn = body.querySelector("#pts-submit-test");
    if (subBtn) subBtn.addEventListener("click", function () { submitActiveTest(false); });
    const exitBtn = body.querySelector("#pts-exit-runner");
    if (exitBtn) exitBtn.addEventListener("click", exitRunner);
  }

  function renderSubjectivePart(body) {
    const t = runnerState.test;
    const p = runnerState.paper;
    const s = runnerState.student;
    const showAns = runnerState.submitted;

    let html = partSwitcherHtml();
    html += '<div class="pts-attempt-bar">'
      + '  <div><strong>Section B Instructions:</strong> Write neat handwritten answers on A4/notebook sheets. '
      + '  <strong>Short Answer:</strong> Attempt any ' + p.shortAttempt + ' of ' + p.shortGiven + ' (' + (p.shortAttempt * 2) + ' Marks). '
      + '  <strong>Long Answer:</strong> Attempt any ' + p.longAttempt + ' of ' + p.longGiven + ' (' + (p.longAttempt * 5) + ' Marks).</div>'
      + '</div>';

    html += '<div class="panel" style="margin-bottom:1rem">'
      + '  <h3>Short Answer Questions — Attempt any ' + p.shortAttempt + ' of ' + p.shortGiven + ' (' + p.shortAttempt + ' × 2 = ' + (p.shortAttempt * 2) + ' Marks)</h3>';
    p.short.forEach(function (sq, i) {
      html += '<div style="padding:.65rem 0;border-bottom:1px solid #e2e8f0">'
        + '  <div><strong>Q' + (i + 1) + '.</strong> ' + escapeHtml(sq.q) + ' <span style="color:#64748b;font-size:.82rem">[' + sq.marks + ' Marks]</span></div>'
        + (showAns ? '<div style="margin-top:.45rem;padding:.55rem .75rem;background:#f0fdf4;border-left:3px solid #16a34a;border-radius:6px;font-size:.88rem;color:#14532d"><strong>Model Answer / Marking Points:</strong> ' + escapeHtml(sq.ans) + '</div>' : '')
        + '</div>';
    });
    html += '</div>';

    html += '<div class="panel" style="margin-bottom:1rem">'
      + '  <h3>Long Answer Questions — Attempt any ' + p.longAttempt + ' of ' + p.longGiven + ' (' + p.longAttempt + ' × 5 = ' + (p.longAttempt * 5) + ' Marks)</h3>';
    p.long.forEach(function (lq, i) {
      html += '<div style="padding:.65rem 0;border-bottom:1px solid #e2e8f0">'
        + '  <div><strong>Q' + (i + 1) + '.</strong> ' + escapeHtml(lq.q) + ' <span style="color:#64748b;font-size:.82rem">[' + lq.marks + ' Marks]</span></div>'
        + (showAns ? '<div style="margin-top:.45rem;padding:.55rem .75rem;background:#f0fdf4;border-left:3px solid #16a34a;border-radius:6px;font-size:.88rem;color:#14532d"><strong>Model Answer / Marking Points:</strong> ' + escapeHtml(lq.ans) + '</div>' : '')
        + '</div>';
    });
    html += '</div>';

    const waCopyMsg = "Hello Sir, I am sending my handwritten answer copy for " + t.id + " (" + t.title + ").\nName: " + s.name + "\nPasscode: " + s.passcode;
    const waHref = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(waCopyMsg);

    html += '<div class="panel" style="margin-bottom:1rem">'
      + '  <h3>📤 Upload Handwritten Answer Copy (PDF / Photos)</h3>'
      + '  <p style="font-size:.9rem;color:#475569">Upload up to 8 clear photos (JPG/PNG/WEBP) or a PDF (max 5 MB each). '
      + (s.mode === "demo" ? "In Demo mode, Drive upload is simulated; paid passcodes save directly to Sir's Google Drive folder." : "Files upload directly to Sir's Google Drive folder for step-marking.")
      + '</p>'
      + '  <div style="display:flex;flex-wrap:wrap;gap:.65rem;align-items:center;margin-top:.65rem">'
      + '    <input type="file" id="pts-copy-files" accept=".pdf,image/jpeg,image/png,image/webp" multiple>'
      + '    <button type="button" class="btn btn-primary btn-sm" id="pts-upload-copy-btn"' + (runnerState.copyUploading ? " disabled" : "") + '>' + (runnerState.copyUploading ? "Uploading…" : "Upload to Drive") + '</button>'
      + '    <a class="btn btn-outline btn-sm" style="color:#0B1D3A;border-color:#0B1D3A" href="' + waHref + '" target="_blank" rel="noopener">WhatsApp Fallback (96533 18038)</a>'
      + '  </div>'
      + (runnerState.copyStatus ? '<p style="margin-top:.6rem;font-size:.88rem;font-weight:600;color:#0f5132">' + escapeHtml(runnerState.copyStatus) + '</p>' : '')
      + '</div>';

    html += '<div class="pts-runner-nav">'
      + '  <button type="button" class="btn btn-ghost btn-sm" id="pts-back-a">← Back to Section A' + (showAns ? " Result" : "") + '</button>'
      + '  <div style="display:flex;gap:.5rem">'
      + (!showAns ? '<button type="button" class="btn btn-gold btn-sm" id="pts-submit-test">Submit Test</button>' : '')
      + '    <button type="button" class="btn btn-ghost btn-sm" id="pts-exit-runner">Exit</button>'
      + '  </div>'
      + '</div>';

    body.innerHTML = html;
    bindPartTabs(body);
    bindCopyWidget(body);

    const backA = body.querySelector("#pts-back-a");
    if (backA) backA.addEventListener("click", function () { runnerState.part = "A"; renderRunnerView(); });
    const subBtn = body.querySelector("#pts-submit-test");
    if (subBtn) subBtn.addEventListener("click", function () { submitActiveTest(false); });
    const exitBtn = body.querySelector("#pts-exit-runner");
    if (exitBtn) exitBtn.addEventListener("click", exitRunner);
  }

  function fileToBase64(file) {
    return new Promise(function (resolve, reject) {
      const r = new FileReader();
      r.onload = function () { resolve(String(r.result || "")); };
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }

  function bindCopyWidget(body) {
    const upBtn = body.querySelector("#pts-upload-copy-btn");
    const fileIn = body.querySelector("#pts-copy-files");
    if (!upBtn || !fileIn) return;
    upBtn.addEventListener("click", async function () {
      const files = Array.from(fileIn.files || []);
      if (!files.length) {
        runnerState.copyStatus = "Please choose at least one PDF or photo first.";
        renderRunnerView();
        return;
      }
      if (files.length > 8) {
        runnerState.copyStatus = "Please select at most 8 files.";
        renderRunnerView();
        return;
      }
      if (runnerState.student.mode === "demo") {
        runnerState.copyStatus = "Demo check OK (" + files.length + " file(s) selected). Paid passcodes upload directly to Sir's Google Drive.";
        renderRunnerView();
        return;
      }
      runnerState.copyUploading = true;
      runnerState.copyStatus = "Uploading " + files.length + " file(s) to Google Drive…";
      renderRunnerView();
      try {
        const encoded = [];
        for (let i = 0; i < files.length; i++) {
          if (files[i].size > 5 * 1024 * 1024) throw new Error(files[i].name + " exceeds 5 MB limit.");
          encoded.push({ name: files[i].name, mimeType: files[i].type || "application/octet-stream", data: await fileToBase64(files[i]) });
        }
        const res = await fetch(APPS_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            action: "upload_copy",
            series: "BSEB12",
            passcode: runnerState.student.passcode,
            studentName: runnerState.student.name,
            phone: runnerState.student.phone,
            testId: runnerState.test.id,
            testTitle: runnerState.test.title,
            files: encoded,
          }),
        });
        const data = await res.json();
        runnerState.copyStatus = (data && data.ok) ? "Handwritten copy uploaded to Sir's Google Drive ✓" : ((data && data.message) || "Upload failed; please use WhatsApp fallback.");
      } catch (err) {
        runnerState.copyStatus = "Upload error: " + err.message + " — please send on WhatsApp 96533 18038.";
      } finally {
        runnerState.copyUploading = false;
        renderRunnerView();
      }
    });
  }

  function renderResultPart(body) {
    const t = runnerState.test;
    const p = runnerState.paper;
    const ev = runnerState.evalResult;
    const keys = ["A", "B", "C", "D"];

    let html = partSwitcherHtml();
    html += '<div class="panel" style="margin-bottom:1rem;background:linear-gradient(135deg,#0B1D3A,#163561);color:#fff">'
      + '  <h2 style="color:#F8D56B;margin:0 0 .35rem">Section A Score: ' + ev.score + ' / ' + ev.maxScore + ' Marks</h2>'
      + '  <p style="margin:.25rem 0;color:rgba(255,255,255,.9)">Counted MCQs: <strong>' + ev.countedAnswered + '</strong> of ' + p.objAttempt + ' allowed'
      + (ev.extraCount > 0 ? ' • <strong>' + ev.extraCount + ' extra answer(s) not counted</strong> (BSEB first-' + p.objAttempt + ' rule)' : '')
      + ' • Subjective (' + t.subjMarks + ' Marks): Open Section B to view Model Answers &amp; upload your handwritten copy.</p>'
      + '  <p style="margin:.35rem 0 0;font-size:.86rem;color:#FDE68A">' + escapeHtml(runnerState.syncNote) + '</p>'
      + '</div>';

    html += '<div class="pts-runner-nav" style="margin-bottom:1rem">'
      + '  <button type="button" class="btn btn-gold btn-sm" id="pts-open-b-ans">Open Section B Model Answers &amp; Copy Upload →</button>'
      + '  <button type="button" class="btn btn-ghost btn-sm" id="pts-exit-runner">Close &amp; Back to Schedule</button>'
      + '</div>';

    html += '<div class="panel"><h3>Section A Answer Key &amp; Review (Q1 – Q' + p.objective.length + ')</h3>';
    p.objective.forEach(function (q, i) {
      const a = runnerState.answers[i];
      const isCounted = Boolean(ev.countedSet[i]);
      const isExtra = Boolean(ev.extraSet[i]);
      let tag = '<span style="color:#64748b;font-weight:700">— Not Attempted</span>';
      if (isCounted && a === q.ans) tag = '<span style="color:#15803d;font-weight:700">✓ Counted • Correct (+1)</span>';
      else if (isCounted && a !== q.ans) tag = '<span style="color:#b91c1c;font-weight:700">✗ Counted • Wrong (0)</span>';
      else if (isExtra) tag = '<span style="color:#b45309;font-weight:700">⚠ Extra (Not Counted — beyond first ' + p.objAttempt + ')</span>';

      html += '<div style="padding:.65rem 0;border-bottom:1px solid #e2e8f0;font-size:.9rem">'
        + '  <div><strong>Q' + (i + 1) + '.</strong> ' + escapeHtml(q.q) + ' &nbsp; ' + tag + '</div>'
        + '  <div style="margin-top:.25rem;color:#334155">Your Answer: <strong>' + (a !== null ? keys[a] + ". " + escapeHtml(q.opts[a]) : "None") + '</strong> &nbsp;|&nbsp; Correct: <strong style="color:#15803d">' + keys[q.ans] + ". " + escapeHtml(q.opts[q.ans]) + '</strong></div>'
        + '  <div style="margin-top:.2rem;color:#475569;font-size:.84rem">' + escapeHtml(q.exp) + '</div>'
        + '</div>';
    });
    html += '</div>';

    body.innerHTML = html;
    bindPartTabs(body);
    const openB = body.querySelector("#pts-open-b-ans");
    if (openB) openB.addEventListener("click", function () { runnerState.part = "B"; renderRunnerView(); });
    const exitBtn = body.querySelector("#pts-exit-runner");
    if (exitBtn) exitBtn.addEventListener("click", exitRunner);
  }

  async function submitActiveTest(autoTimeout) {
    if (!runnerState || runnerState.submitted) return;
    const t = runnerState.test;
    const p = runnerState.paper;
    const s = runnerState.student;

    const ev = evaluateAttemptAny(runnerState.answers, p.objective, p.objAttempt);
    if (!autoTimeout && ev.totalAnswered < p.objAttempt) {
      const ok = window.confirm("You have answered " + ev.totalAnswered + " of " + p.objAttempt + " required MCQs. Submit test now?");
      if (!ok) return;
    }

    if (runnerState.timerId) clearInterval(runnerState.timerId);
    const timeTakenSec = Math.round((Date.now() - runnerState.startedAt) / 1000);
    runnerState.submitted = true;
    if (window.TMAAntiShare) window.TMAAntiShare.submitted();
    runnerState.evalResult = ev;

    saveLocalAttempt(s.passcode, t.id, {
      testId: t.id,
      score: ev.score,
      maxScore: ev.maxScore,
      at: new Date().toISOString(),
    });

    runnerState.syncNote = s.mode === "demo"
      ? "Demo submission recorded locally (1-attempt lock active for " + s.passcode + "). Review Section A answers below and open Section B for model answers."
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
            series: "BSEB12",
            passcode: s.passcode,
            studentName: s.name,
            phone: s.phone,
            testId: t.id,
            testTitle: t.title,
            score: ev.score,
            maxScore: ev.maxScore,
            timeTakenSec: timeTakenSec,
            answersJson: JSON.stringify(runnerState.answers),
            tabSwitches: window.TMAAntiShare ? window.TMAAntiShare.tabSwitches() : 0,
          }),
        });
        const data = await res.json();
        runnerState.syncNote = (data && data.ok)
          ? "Score & answers recorded in The Momentum Academy official sheet. This test is now locked for your passcode."
          : ((data && data.message) || "Recorded locally; please share screenshot on WhatsApp 96533 18038 if needed.");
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
    applyFeeLabels();
    initFilters();
    renderDashboard();
    initRegistrationForm();
    initUpiCopy();
    initPasscodeModal();
  });
})();
