/* Practice test question bank. a = index of the correct option (0-based). */
window.TMA_TESTS = [
  {
    id: "c10-science", title: "Class 10 Science – Mixed Practice", cls: "Class 10", subject: "Science",
    desc: "Basic MCQs on chemical reactions, acids and bases, electricity, light and life processes.",
    questions: [
      { q: "What is the SI unit of electric current?", o: ["Volt", "Ampere", "Ohm", "Watt"], a: 1, e: "The SI unit of electric current is the ampere (A). Volt is the unit of potential difference, ohm of resistance and watt of power." },
      { q: "Which is the correct chemical formula of washing soda?", o: ["Na₂CO₃·10H₂O", "NaHCO₃", "NaOH", "CaOCl₂"], a: 0, e: "Washing soda is sodium carbonate decahydrate, Na₂CO₃·10H₂O. NaHCO₃ is baking soda." },
      { q: "Which of the following is a decomposition reaction?", o: ["CaO + H₂O → Ca(OH)₂", "Zn + CuSO₄ → ZnSO₄ + Cu", "2FeSO₄ → Fe₂O₃ + SO₂ + SO₃", "NaOH + HCl → NaCl + H₂O"], a: 2, e: "In a decomposition reaction, a single reactant breaks down into two or more products. On heating, 2FeSO₄ gives Fe₂O₃, SO₂ and SO₃." },
      { q: "On the pH scale, what is the pH of a neutral solution?", o: ["0", "5", "7", "14"], a: 2, e: "At 25 °C, a neutral solution has a pH of 7. A pH below 7 indicates an acidic solution and a pH above 7 indicates a basic solution." },
      { q: "Which gas is evolved when zinc (Zn) reacts with dilute sulphuric acid?", o: ["Oxygen", "Hydrogen", "Carbon dioxide", "Nitrogen"], a: 1, e: "Zn + H₂SO₄ → ZnSO₄ + H₂. Metals react with dilute acids to produce hydrogen gas." },
      { q: "What is the focal length of a plane mirror?", o: ["Zero", "25 cm", "1 m", "Infinity"], a: 3, e: "Both the radius of curvature and the focal length of a plane mirror are infinite." },
      { q: "What is the SI unit of the power of a lens?", o: ["Dioptre", "Metre", "Candela", "Lumen"], a: 0, e: "The power of a lens is P = 1/f (with f in metres), and its unit is the dioptre (D)." },
      { q: "What is the change of a solid directly into vapour called?", o: ["Condensation", "Sublimation", "Evaporation", "Melting"], a: 1, e: "The change of a solid directly into gas is called sublimation, as in camphor and naphthalene." },
      { q: "According to Ohm's law, which relation is correct for a conductor at constant temperature?", o: ["V = I/R", "V = IR", "I = VR", "R = VI"], a: 1, e: "According to Ohm's law, V ∝ I, that is, V = IR." },
      { q: "Which vitamin helps in blood clotting in humans?", o: ["Vitamin A", "Vitamin C", "Vitamin K", "Vitamin D"], a: 2, e: "Vitamin K is essential for blood clotting." }
    ]
  },
  {
    id: "c11-physics", title: "Class 11 Physics – Mechanics Basics", cls: "Class 11", subject: "Physics",
    desc: "MCQs on units, dimensions, laws of motion, work and energy, and gravitation.",
    questions: [
      { q: "What is the dimensional formula of force?", o: ["[M L T⁻¹]", "[M L T⁻²]", "[M L² T⁻²]", "[M L² T⁻¹]"], a: 1, e: "F = ma, therefore [F] = [M][L T⁻²] = [M L T⁻²]." },
      { q: "What is the SI unit of work?", o: ["Newton", "Joule", "Watt", "Pascal"], a: 1, e: "The SI unit of work and energy is the joule (J). 1 J = 1 N·m." },
      { q: "What is the approximate value of the acceleration due to gravity, g, on the surface of the Earth?", o: ["9.8 m/s²", "98 m/s²", "6.67 m/s²", "1.6 m/s²"], a: 0, e: "The value of g on the surface of the Earth is approximately 9.8 m/s²." },
      { q: "Newton's first law is also known by which name?", o: ["Law of inertia", "Law of conservation of momentum", "Law of gravitation", "Law of conservation of energy"], a: 0, e: "Newton's first law is called the law of inertia." },
      { q: "What is the kinetic energy of a body of mass m moving with velocity v?", o: ["mv", "mv²", "½mv²", "2mv²"], a: 2, e: "Kinetic energy = ½mv²." },
      { q: "An object is thrown vertically upwards. What is its velocity at the highest point?", o: ["Maximum", "Zero", "Equal to g", "Infinite"], a: 1, e: "At the highest point the velocity becomes zero, but the acceleration remains g, directed downwards." },
      { q: "What is the approximate escape velocity from the surface of the Earth?", o: ["7.9 km/s", "11.2 km/s", "3 × 10⁸ m/s", "1.6 km/s"], a: 1, e: "The escape velocity for the Earth is v = √(2gR) ≈ 11.2 km/s." },
      { q: "What is the value of the universal gravitational constant, G?", o: ["6.67 × 10⁻¹¹ N m²/kg²", "9.8 × 10⁻¹¹ N m²/kg²", "6.67 × 10¹¹ N m²/kg²", "1.6 × 10⁻¹⁹ N m²/kg²"], a: 0, e: "G = 6.67 × 10⁻¹¹ N m²/kg²." },
      { q: "What is the SI unit of momentum?", o: ["kg m/s", "kg m/s²", "N/m", "J/s"], a: 0, e: "Momentum p = mv, so its unit is kg m/s (or N·s)." },
      { q: "What is the displacement after completing one full revolution in a circle?", o: ["2πr", "πr", "Zero", "r"], a: 2, e: "After one full revolution the object returns to its starting point, so the displacement is zero. The distance travelled is 2πr." }
    ]
  },
  {
    id: "c12-chemistry", title: "Class 12 Chemistry – Mixed Practice", cls: "Class 12", subject: "Chemistry",
    desc: "MCQs on solutions, electrochemistry, organic chemistry and coordination compounds.",
    questions: [
      { q: "What is the hybridisation of carbon in methane (CH₄)?", o: ["sp", "sp²", "sp³", "dsp²"], a: 2, e: "In methane, carbon forms four sigma bonds, so the hybridisation is sp³ and the shape is tetrahedral." },
      { q: "Which of the following is a Lewis acid?", o: ["NH₃", "BF₃", "H₂O", "OH⁻"], a: 1, e: "In BF₃, boron does not have a complete octet of electrons, so it accepts an electron pair and acts as a Lewis acid." },
      { q: "What is the pH of a 0.001 M HCl solution? (Assume HCl is completely dissociated.)", o: ["1", "2", "3", "4"], a: 2, e: "[H⁺] = 10⁻³ M, therefore pH = −log(10⁻³) = 3." },
      { q: "What is the IUPAC name of CH₃CHO?", o: ["Methanal", "Ethanal", "Propanal", "Ethanol"], a: 1, e: "CH₃CHO has two carbon atoms and a –CHO group, so its IUPAC name is ethanal." },
      { q: "How many π (pi) bonds are there in total in benzene (C₆H₆)?", o: ["1", "2", "3", "6"], a: 2, e: "The benzene ring has three alternate double bonds, that is, 3 π bonds." },
      { q: "What is the correct order of reactivity of alkyl halides in an SN1 reaction?", o: ["1° > 2° > 3°", "3° > 2° > 1°", "2° > 3° > 1°", "All equal"], a: 1, e: "An SN1 reaction depends on the formation of a carbocation. The 3° carbocation is the most stable, so the order is 3° > 2° > 1°." },
      { q: "How many sigma (σ) bonds are there in total in one molecule of ethene (C₂H₄)?", o: ["4", "5", "6", "3"], a: 1, e: "Ethene has 4 C–H sigma bonds and 1 C–C sigma bond, making 5 sigma bonds in total. The second bond of C=C is a π bond." },
      { q: "What is the approximate value of the Faraday constant?", o: ["96500 C mol⁻¹", "6.022 × 10²³ C mol⁻¹", "1.6 × 10⁻¹⁹ C mol⁻¹", "8.314 C mol⁻¹"], a: 0, e: "1 Faraday = 96485 C mol⁻¹ ≈ 96500 C mol⁻¹." },
      { q: "What is the coordination number of cobalt in [Co(NH₃)₆]³⁺?", o: ["3", "4", "6", "9"], a: 2, e: "Six NH₃ ligands are attached to cobalt, so the coordination number is 6." },
      { q: "How many carbon atoms are there in total in one molecule of glucose?", o: ["5", "6", "12", "3"], a: 1, e: "The formula of glucose is C₆H₁₂O₆, so it contains 6 carbon atoms." }
    ]
  },
  {
    id: "neet-biology", title: "NEET Biology – Basics", cls: "Class 11–12", subject: "Biology",
    desc: "NCERT-based MCQs on the cell, human physiology and genetics.",
    questions: [
      { q: "Which organelle is called the 'powerhouse' of the cell?", o: ["Ribosome", "Mitochondria", "Golgi apparatus", "Lysosome"], a: 1, e: "ATP is produced in the mitochondria through cellular respiration, which is why they are called the powerhouse of the cell." },
      { q: "In which part of the cell does photosynthesis take place?", o: ["Chloroplast", "Mitochondria", "Nucleus", "Vacuole"], a: 0, e: "Chloroplasts contain chlorophyll, where photosynthesis takes place." },
      { q: "What is the structural and functional unit of the human kidney?", o: ["Neuron", "Nephron", "Alveoli", "Villi"], a: 1, e: "The nephron is the structural and functional unit of the kidney." },
      { q: "Where is the hormone insulin secreted from?", o: ["Liver", "Pancreas", "Thyroid", "Kidney"], a: 1, e: "Insulin is secreted by the beta cells of the islets of Langerhans in the pancreas." },
      { q: "Which is the largest gland in the human body?", o: ["Pancreas", "Liver", "Thyroid", "Pituitary"], a: 1, e: "The liver is the largest gland in the human body." },
      { q: "What is the full form of DNA?", o: ["Deoxyribonucleic acid", "Diribonucleic acid", "Deoxyribose nitric acid", "Dinucleic acid"], a: 0, e: "DNA = Deoxyribonucleic acid." },
      { q: "What is the structural and functional unit of life?", o: ["Tissue", "Cell", "Organ", "Molecule"], a: 1, e: "The cell is the structural and functional unit of life." },
      { q: "What type of genetic disorder is common colour blindness in humans?", o: ["X-linked recessive", "X-linked dominant", "Autosomal dominant", "Y-linked"], a: 0, e: "Colour blindness is an X-linked recessive disorder, which is why it is seen more often in males." },
      { q: "How many chromosomes are there in total in a normal human somatic cell?", o: ["23", "44", "46", "48"], a: 2, e: "A human somatic cell has 46 chromosomes (23 pairs)." },
      { q: "The cell wall of a plant cell is mainly made up of which substance?", o: ["Cellulose", "Chitin", "Starch", "Protein"], a: 0, e: "The plant cell wall is mainly made up of cellulose." }
    ]
  }
];
