/* Practice test question bank. a = index of the correct option (0-based). */
window.TMA_TESTS = [
  {
    id: "c10-science", title: "Class 10 Science – Mixed Practice", cls: "Class 10", subject: "Science",
    desc: "Chemical reactions, acids-bases, electricity, light aur life processes ke basic MCQs.",
    questions: [
      { q: "Vidyut dhara (electric current) ka SI matrak kya hai?", o: ["Volt", "Ampere", "Ohm", "Watt"], a: 1, e: "Vidyut dhara ka SI matrak ampere (A) hai. Volt vibhavantar ka, ohm pratirodh ka aur watt shakti ka matrak hai." },
      { q: "Dhone ka soda (washing soda) ka sahi rasayanik sutra kaun sa hai?", o: ["Na₂CO₃·10H₂O", "NaHCO₃", "NaOH", "CaOCl₂"], a: 0, e: "Dhone ka soda sodium carbonate decahydrate, Na₂CO₃·10H₂O hai. NaHCO₃ baking soda hai." },
      { q: "Neeche diye gaye mein se kaun si abhikriya apghatan abhikriya (decomposition reaction) hai?", o: ["CaO + H₂O → Ca(OH)₂", "Zn + CuSO₄ → ZnSO₄ + Cu", "2FeSO₄ → Fe₂O₃ + SO₂ + SO₃", "NaOH + HCl → NaCl + H₂O"], a: 2, e: "Apghatan abhikriya mein ek abhikarak tootkar do ya adhik utpaad deta hai. 2FeSO₄ garam karne par Fe₂O₃, SO₂ aur SO₃ deta hai." },
      { q: "pH paimane par udaaseen (neutral) vilayan ka pH kitna hota hai?", o: ["0", "5", "7", "14"], a: 2, e: "25 °C par udaaseen vilayan ka pH 7 hota hai. 7 se kam pH amleey aur 7 se adhik pH kshaareey vilayan darshata hai." },
      { q: "Zinc (Zn) ki tanu sulphuric acid ke saath abhikriya mein kaun si gas nikalti hai?", o: ["Oxygen", "Hydrogen", "Carbon dioxide", "Nitrogen"], a: 1, e: "Zn + H₂SO₄ → ZnSO₄ + H₂. Dhaatu tanu aml ke saath hydrogen gas deti hai." },
      { q: "Samtal darpan (plane mirror) ki focus doori kitni hoti hai?", o: ["Shunya", "25 cm", "1 m", "Anant (infinity)"], a: 3, e: "Samtal darpan ki vakrata trijya aur focus doori dono anant hoti hain." },
      { q: "Lens ki kshamta (power) ka SI matrak kya hai?", o: ["Dioptre", "Metre", "Candela", "Lumen"], a: 0, e: "Lens ki kshamta P = 1/f (f metre mein) hoti hai aur iska matrak dioptre (D) hai." },
      { q: "Thos padarth ka seedhe vaashp mein badalna kya kehlata hai?", o: ["Sanghanan (condensation)", "Urdhvapatan (sublimation)", "Vaashpan (evaporation)", "Galan (melting)"], a: 1, e: "Thos ka seedhe gas mein badalna urdhvapatan (sublimation) kehlata hai, jaise kapoor aur naphthalene." },
      { q: "Ohm ke niyam ke anusaar, niyat taap par kisi chaalak ke liye kaun sa sambandh sahi hai?", o: ["V = I/R", "V = IR", "I = VR", "R = VI"], a: 1, e: "Ohm ke niyam ke anusaar V ∝ I, yaani V = IR." },
      { q: "Manav mein rakt ka thakka banane (blood clotting) mein kaun sa vitamin sahayak hai?", o: ["Vitamin A", "Vitamin C", "Vitamin K", "Vitamin D"], a: 2, e: "Vitamin K rakt ka thakka banane ke liye zaroori hai." }
    ]
  },
  {
    id: "c11-physics", title: "Class 11 Physics – Mechanics Basics", cls: "Class 11", subject: "Physics",
    desc: "Units, dimensions, laws of motion, work-energy aur gravitation ke MCQs.",
    questions: [
      { q: "Bal (force) ka vimeey sutra (dimensional formula) kya hai?", o: ["[M L T⁻¹]", "[M L T⁻²]", "[M L² T⁻²]", "[M L² T⁻¹]"], a: 1, e: "F = ma, isliye [F] = [M][L T⁻²] = [M L T⁻²]." },
      { q: "Karya (work) ka SI matrak kya hai?", o: ["Newton", "Joule", "Watt", "Pascal"], a: 1, e: "Karya aur urja ka SI matrak joule (J) hai. 1 J = 1 N·m." },
      { q: "Prithvi ki satah par gurutveey tvaran g ka lagbhag maan kitna hai?", o: ["9.8 m/s²", "98 m/s²", "6.67 m/s²", "1.6 m/s²"], a: 0, e: "Prithvi ki satah par g ka maan lagbhag 9.8 m/s² hota hai." },
      { q: "Newton ka pehla niyam kis naam se bhi jaana jaata hai?", o: ["Jadatva ka niyam (law of inertia)", "Sanveg sanrakshan ka niyam", "Gurutvakarshan ka niyam", "Urja sanrakshan ka niyam"], a: 0, e: "Newton ka pehla niyam jadatva ka niyam kehlata hai." },
      { q: "m dravyamaan aur v veg se chal rahe pind ki gatij urja (kinetic energy) kitni hoti hai?", o: ["mv", "mv²", "½mv²", "2mv²"], a: 2, e: "Gatij urja = ½mv²." },
      { q: "Kisi vastu ko urdhvadhar upar phenka jaata hai. Sabse oonche bindu par uska veg kitna hota hai?", o: ["Adhiktam", "Shunya", "g ke barabar", "Anant"], a: 1, e: "Sabse oonche bindu par veg shunya ho jaata hai, lekin tvaran neeche ki taraf g ke barabar bana rehta hai." },
      { q: "Prithvi ki satah se palaayan veg (escape velocity) ka lagbhag maan kitna hai?", o: ["7.9 km/s", "11.2 km/s", "3 × 10⁸ m/s", "1.6 km/s"], a: 1, e: "Prithvi ke liye palaayan veg v = √(2gR) ≈ 11.2 km/s hai." },
      { q: "Saarvtrik gurutvakarshan niyatank G ka maan kitna hai?", o: ["6.67 × 10⁻¹¹ N m²/kg²", "9.8 × 10⁻¹¹ N m²/kg²", "6.67 × 10¹¹ N m²/kg²", "1.6 × 10⁻¹⁹ N m²/kg²"], a: 0, e: "G = 6.67 × 10⁻¹¹ N m²/kg²." },
      { q: "Sanveg (momentum) ka SI matrak kya hai?", o: ["kg m/s", "kg m/s²", "N/m", "J/s"], a: 0, e: "Sanveg p = mv, isliye matrak kg m/s (ya N·s) hai." },
      { q: "Ek vritt mein ek chakkar poora karne par visthapan (displacement) kitna hota hai?", o: ["2πr", "πr", "Shunya", "r"], a: 2, e: "Poora chakkar lagane par vastu wapas prarambhik bindu par aa jaati hai, isliye visthapan shunya hota hai. Tay ki gayi doori 2πr hoti hai." }
    ]
  },
  {
    id: "c12-chemistry", title: "Class 12 Chemistry – Mixed Practice", cls: "Class 12", subject: "Chemistry",
    desc: "Solutions, electrochemistry, organic chemistry aur coordination compounds ke MCQs.",
    questions: [
      { q: "Methane (CH₄) mein carbon ka sankaran (hybridisation) kya hota hai?", o: ["sp", "sp²", "sp³", "dsp²"], a: 2, e: "Methane mein carbon ke chaaron taraf chaar sigma bandh hain, isliye sankaran sp³ hai aur aakriti chatuhphalakeey (tetrahedral) hai." },
      { q: "Neeche diye gaye mein se kaun sa Lewis aml (Lewis acid) hai?", o: ["NH₃", "BF₃", "H₂O", "OH⁻"], a: 1, e: "BF₃ mein boron ke paas electron ka ashtak poora nahi hai, isliye yeh electron yugm grahan karta hai aur Lewis aml hai." },
      { q: "0.001 M HCl vilayan ka pH kitna hoga? (HCl ko poori tarah viyojit maanein)", o: ["1", "2", "3", "4"], a: 2, e: "[H⁺] = 10⁻³ M, isliye pH = −log(10⁻³) = 3." },
      { q: "CH₃CHO ka IUPAC naam kya hai?", o: ["Methanal", "Ethanal", "Propanal", "Ethanol"], a: 1, e: "CH₃CHO mein do carbon aur –CHO samooh hai, isliye IUPAC naam ethanal hai." },
      { q: "Benzene (C₆H₆) mein kul kitne π (pi) bandh hote hain?", o: ["1", "2", "3", "6"], a: 2, e: "Benzene ki valay mein teen ekantar (alternate) dvi-bandh hote hain, yaani 3 π bandh." },
      { q: "SN1 abhikriya mein alkyl halide ki kriyasheelta (reactivity) ka sahi kram kaun sa hai?", o: ["1° > 2° > 3°", "3° > 2° > 1°", "2° > 3° > 1°", "Sab barabar"], a: 1, e: "SN1 abhikriya carbocation ke banne par nirbhar hai. 3° carbocation sabse adhik sthayi hota hai, isliye kram 3° > 2° > 1° hai." },
      { q: "Ethene (C₂H₄) ke ek anu mein kul kitne sigma (σ) bandh hote hain?", o: ["4", "5", "6", "3"], a: 1, e: "Ethene mein 4 C–H sigma bandh aur 1 C–C sigma bandh hote hain, kul 5 sigma bandh. C=C ka doosra bandh π bandh hai." },
      { q: "Faraday ka niyatank (Faraday constant) lagbhag kitna hota hai?", o: ["96500 C mol⁻¹", "6.022 × 10²³ C mol⁻¹", "1.6 × 10⁻¹⁹ C mol⁻¹", "8.314 C mol⁻¹"], a: 0, e: "1 Faraday = 96485 C mol⁻¹ ≈ 96500 C mol⁻¹." },
      { q: "[Co(NH₃)₆]³⁺ mein cobalt ki upasahasanyojan sankhya (coordination number) kitni hai?", o: ["3", "4", "6", "9"], a: 2, e: "Chhah NH₃ ligand cobalt se jude hain, isliye coordination number 6 hai." },
      { q: "Glucose ke ek anu mein kul kitne carbon paramanu hote hain?", o: ["5", "6", "12", "3"], a: 1, e: "Glucose ka sutra C₆H₁₂O₆ hai, isliye ismein 6 carbon paramanu hote hain." }
    ]
  },
  {
    id: "neet-biology", title: "NEET Biology – Basics", cls: "Class 11–12", subject: "Biology",
    desc: "Cell, human physiology aur genetics ke NCERT-aadharit MCQs.",
    questions: [
      { q: "Koshika ka 'powerhouse' (oorja ghar) kise kaha jaata hai?", o: ["Ribosome", "Mitochondria", "Golgi apparatus", "Lysosome"], a: 1, e: "Mitochondria mein koshikeey shwasan se ATP banta hai, isliye ise koshika ka powerhouse kehte hain." },
      { q: "Prakash sanshleshan (photosynthesis) koshika ke kis ang mein hota hai?", o: ["Chloroplast", "Mitochondria", "Kendrak (nucleus)", "Riktika (vacuole)"], a: 0, e: "Chloroplast mein chlorophyll hota hai, jahan prakash sanshleshan hota hai." },
      { q: "Manav vrikka (kidney) ki sanrachnatmak aur kriyatmak ikai kya hai?", o: ["Neuron", "Nephron", "Alveoli", "Villi"], a: 1, e: "Nephron vrikka ki sanrachnatmak aur kriyatmak ikai hai." },
      { q: "Insulin hormone kahan se sraavit hota hai?", o: ["Yakrit (liver)", "Agnashay (pancreas)", "Avatu grandhi (thyroid)", "Vrikka (kidney)"], a: 1, e: "Insulin agnashay (pancreas) ki Langerhans ke dwipikaon (islets) ki beta koshikaon se sraavit hota hai." },
      { q: "Manav sharir ki sabse badi grandhi (gland) kaun si hai?", o: ["Agnashay", "Yakrit (liver)", "Avatu grandhi", "Peeyush grandhi (pituitary)"], a: 1, e: "Yakrit (liver) manav sharir ki sabse badi grandhi hai." },
      { q: "DNA ka poora naam kya hai?", o: ["Deoxyribonucleic acid", "Diribonucleic acid", "Deoxyribose nitric acid", "Dinucleic acid"], a: 0, e: "DNA = Deoxyribonucleic acid." },
      { q: "Jeewan ki sanrachnatmak aur kriyatmak ikai kya hai?", o: ["Utak (tissue)", "Koshika (cell)", "Ang (organ)", "Anu (molecule)"], a: 1, e: "Koshika (cell) jeewan ki sanrachnatmak aur kriyatmak ikai hai." },
      { q: "Manav mein saamaanya rang-andhta (colour blindness) kis prakar ka aanuvanshik vikaar hai?", o: ["X-sambaddh aprabhavi (X-linked recessive)", "X-sambaddh prabhavi", "Alingasutri (autosomal) prabhavi", "Y-sambaddh"], a: 0, e: "Rang-andhta (colour blindness) X-gunasutra se sambaddh aprabhavi vikaar hai, isliye yeh purushon mein adhik dikhta hai." },
      { q: "Ek saamaanya manav daihik koshika mein gunasutron (chromosomes) ki kul sankhya kitni hoti hai?", o: ["23", "44", "46", "48"], a: 2, e: "Manav ki daihik koshika mein 46 gunasutra (23 jode) hote hain." },
      { q: "Paadap koshika mein koshika bhitti (cell wall) mukhya roop se kis ki bani hoti hai?", o: ["Cellulose", "Chitin", "Starch", "Protein"], a: 0, e: "Paadap koshika bhitti mukhya roop se cellulose ki bani hoti hai." }
    ]
  }
];
