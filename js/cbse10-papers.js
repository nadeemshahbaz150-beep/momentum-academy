/* The Momentum Academy — CBSE Class 10 (Board 2027) Test Papers (Part A + Part B) */
/* Strictly CBSE 2026–27 Rationalised NCERT Syllabus • Separate data module for easy backend migration */
(function (global) {
  "use strict";

  global.CBSE10_PAPERS = {
  "T1": {
    "partA": [
      {
        "q": "If HCF(65, 117) is expressible in the form 65m − 117, then the value of m is:",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 1,
        "exp": "HCF(65, 117) = 13. So 65m − 117 = 13 ⇒ 65m = 130 ⇒ m = 2."
      },
      {
        "q": "The HCF of 96 and 404 is:",
        "opts": [
          "4",
          "8",
          "12",
          "16"
        ],
        "ans": 0,
        "exp": "By the Fundamental Theorem of Arithmetic, 96 = 2⁵ × 3 and 404 = 2² × 101, so HCF = 2² = 4."
      },
      {
        "q": "If α and β are the zeroes of the quadratic polynomial p(x) = x² − 5x + 6, then the value of α + β − αβ is:",
        "opts": [
          "1",
          "−1",
          "11",
          "−11"
        ],
        "ans": 1,
        "exp": "α + β = 5 and αβ = 6. Therefore α + β − αβ = 5 − 6 = −1."
      },
      {
        "q": "A quadratic polynomial whose zeroes are −3 and 4 is:",
        "opts": [
          "x² − x − 12",
          "x² + x + 12",
          "x² − x + 12",
          "2x² + 2x − 24"
        ],
        "ans": 0,
        "exp": "Sum of zeroes = 1, Product = −12 ⇒ p(x) = x² − (1)x + (−12) = x² − x − 12."
      },
      {
        "q": "For what value of k will the pair of linear equations 3x + y = 1 and (2k − 1)x + (k − 1)y = 2k + 1 have no solution?",
        "opts": [
          "k = 1",
          "k = 2",
          "k = −2",
          "k = 0"
        ],
        "ans": 1,
        "exp": "For no solution: 3/(2k − 1) = 1/(k − 1) ≠ 1/(2k + 1) ⇒ 3k − 3 = 2k − 1 ⇒ k = 2."
      },
      {
        "q": "The pair of equations x + 2y = 5 and −3x − 6y + 15 = 0 has:",
        "opts": [
          "A unique solution",
          "Exactly two solutions",
          "Infinitely many solutions",
          "No solution"
        ],
        "ans": 2,
        "exp": "Here a₁/a₂ = 1/(−3), b₁/b₂ = 2/(−6) = −1/3, c₁/c₂ = (−5)/15 = −1/3. All ratios are equal ⇒ infinitely many solutions."
      },
      {
        "q": "The roots of the quadratic equation 2x² − 7x + 3 = 0 are:",
        "opts": [
          "3 and 1/2",
          "−3 and 1/2",
          "3 and −1/2",
          "−3 and −1/2"
        ],
        "ans": 0,
        "exp": "2x² − 6x − x + 3 = 0 ⇒ (2x − 1)(x − 3) = 0 ⇒ x = 1/2 or x = 3."
      },
      {
        "q": "The 30th term of the AP: 10, 7, 4, … is:",
        "opts": [
          "97",
          "77",
          "−77",
          "−87"
        ],
        "ans": 2,
        "exp": "a = 10, d = −3. a₃₀ = 10 + (30 − 1)(−3) = 10 − 87 = −77."
      },
      {
        "q": "Assertion (A): The discriminant of the quadratic equation x² − 4x + 4 = 0 is 0.\nReason (R): A quadratic equation ax² + bx + c = 0 has two equal real roots if b² − 4ac = 0.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 0,
        "exp": "D = (−4)² − 4(1)(4) = 16 − 16 = 0, and R is the exact CBSE condition for equal real roots."
      },
      {
        "q": "Assertion (A): The sum of the first 20 positive integers is 210.\nReason (R): The sum of the first n positive integers is n(n + 1)/2.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 0,
        "exp": "S₂₀ = 20 × 21 / 2 = 210. Both A and R are true and R explains A."
      }
    ],
    "partB": [
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "Find the HCF and LCM of 12 and 18 using the Fundamental Theorem of Arithmetic, and verify that HCF × LCM = 12 × 18.",
        "orQ": "Show that 3 + 2√5 is irrational, given that √5 is irrational.",
        "markingPoints": "12 = 2² × 3, 18 = 2 × 3² (½m); HCF = 6, LCM = 36 (1m); HCF × LCM = 216 = 12 × 18 (½m). OR: Assume 3 + 2√5 = p/q rational ⇒ √5 = (p − 3q)/(2q) rational, contradiction (2m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "If one zero of the quadratic polynomial x² − 3x + k is 2, find the value of k.",
        "markingPoints": "Substitute x = 2: (2)² − 3(2) + k = 0 (1m); 4 − 6 + k = 0 ⇒ k = 2 (1m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "Find the 10th term of the AP: 2, 7, 12, …",
        "markingPoints": "a = 2, d = 5 (½m); aₙ = a + (n − 1)d (½m); a₁₀ = 2 + 9(5) = 47 (1m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "Prove that √3 is irrational.",
        "orQ": "Find the zeroes of the quadratic polynomial x² + 7x + 10, and verify the relationship between the zeroes and its coefficients.",
        "markingPoints": "Assume √3 = a/b (coprime) ⇒ a² = 3b² ⇒ 3|a ⇒ a = 3c ⇒ 3|b, contradiction (3m). OR: (x + 2)(x + 5) = 0 ⇒ zeroes −2, −5 (1½m); Sum = −7 = −b/a, Product = 10 = c/a (1½m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "Solve the pair of linear equations 2x + 3y = 11 and 2x − 4y = −24 by the substitution method, and hence find the value of m for which y = mx + 3.",
        "markingPoints": "From eq (1), 2x = 11 − 3y; substitute in (2): 11 − 7y = −24 ⇒ y = 5 (1m); x = −2 (1m); 5 = m(−2) + 3 ⇒ m = −1 (1m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer",
        "marks": 5,
        "q": "A train travels 360 km at a uniform speed. If the speed had been 5 km/h more, it would have taken 1 hour less for the same journey. Find the speed of the train.",
        "orQ": "Solve the quadratic equation 2x² − 7x + 3 = 0 by the quadratic formula, and state the nature of its roots using the discriminant.",
        "markingPoints": "Let speed = x km/h; 360/x − 360/(x + 5) = 1 (1½m); x² + 5x − 1800 = 0 (1½m); (x + 45)(x − 40) = 0 ⇒ x = 40 km/h (rejecting −45) (2m). OR: D = 49 − 24 = 25 > 0 (two distinct real roots, 2m); x = (7 ± 5)/4 ⇒ x = 3, 1/2 (3m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer",
        "marks": 5,
        "q": "The sum of the 4th and 8th terms of an AP is 24, and the sum of the 6th and 10th terms is 44. Find the first three terms of the AP.",
        "orQ": "Find the sum of the first 22 terms of an AP in which d = 7 and the 22nd term is 149.",
        "markingPoints": "(a + 3d) + (a + 7d) = 24 ⇒ 2a + 10d = 24 (1½m); (a + 5d) + (a + 9d) = 44 ⇒ 2a + 14d = 44 (1½m); d = 5, a = −13 ⇒ first three terms: −13, −8, −3 (2m). OR: a + 21(7) = 149 ⇒ a = 2 (2m); S₂₂ = 11(2 + 149) = 1661 (3m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 1: A school library has two shelves. Shelf A has books arranged so that the number of books in the nth position follows an AP. The first term is 6 and the common difference is 4. Shelf B follows the AP 3, 8, 13, …",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "Write the first three terms of the AP on Shelf A."
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "Find the common difference of the AP on Shelf B."
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "Find the 15th term of the AP on Shelf A.",
            "orQ": "Find the sum of the first 10 terms of the AP on Shelf B."
          }
        ],
        "markingPoints": "(i) 6, 10, 14 (1m). (ii) d = 8 − 3 = 5 (1m). (iii) a₁₅ = 6 + 14(4) = 62 (2m) OR S₁₀ = 5[2(3) + 9(5)] = 5 × 51 = 255 (2m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 2: In a class test, the marks of two students satisfy the pair of linear equations x + y = 14 and x − y = 4, where x and y are the marks of the two students.",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "Write the given pair of equations in the form a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0."
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "Check whether this pair of linear equations is consistent."
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "Solve the pair by the elimination method and find the marks of both students.",
            "orQ": "Solve the pair by the substitution method and find the marks of both students."
          }
        ],
        "markingPoints": "(i) x + y − 14 = 0 and x − y − 4 = 0 (1m). (ii) a₁/a₂ = 1 ≠ b₁/b₂ = −1 ⇒ unique solution, consistent (1m). (iii) Adding gives 2x = 18 ⇒ x = 9, y = 5 (2m)."
      }
    ]
  },
  "T2": {
    "partA": [
      {
        "q": "When lead nitrate powder is heated strongly in a boiling tube, brown fumes are evolved. These brown fumes are of:",
        "opts": [
          "Oxygen gas (O₂)",
          "Nitrogen dioxide (NO₂)",
          "Lead oxide (PbO)",
          "Nitrous oxide (N₂O)"
        ],
        "ans": 1,
        "exp": "2Pb(NO₃)₂(s) → 2PbO(s) + 4NO₂(g) + O₂(g). Nitrogen dioxide (NO₂) is a reddish-brown gas."
      },
      {
        "q": "In the balanced chemical equation: a Fe(s) + b H₂O(g) → c Fe₃O₄(s) + d H₂(g), the values of a, b, c and d respectively are:",
        "opts": [
          "3, 4, 1, 4",
          "2, 3, 1, 3",
          "3, 2, 1, 2",
          "1, 4, 1, 4"
        ],
        "ans": 0,
        "exp": "3Fe(s) + 4H₂O(g) → Fe₃O₄(s) + 4H₂(g). So a = 3, b = 4, c = 1, d = 4."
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
        "exp": "A basic solution turns red litmus blue and has pH greater than 7; here pH = 10."
      },
      {
        "q": "Which of the following salts does NOT contain water of crystallisation?",
        "opts": [
          "Blue vitriol (CuSO₄·5H₂O)",
          "Washing soda (Na₂CO₃·10H₂O)",
          "Baking soda (NaHCO₃)",
          "Gypsum (CaSO₄·2H₂O)"
        ],
        "ans": 2,
        "exp": "Baking soda is anhydrous sodium hydrogencarbonate (NaHCO₃) and has no water of crystallisation."
      },
      {
        "q": "Which of the following metals is an amphoteric oxide former?",
        "opts": [
          "Sodium",
          "Aluminium",
          "Copper",
          "Magnesium"
        ],
        "ans": 1,
        "exp": "Aluminium oxide (Al₂O₃) and zinc oxide (ZnO) react with both acids and bases, so they are amphoteric."
      },
      {
        "q": "An iron nail is dipped in blue copper sulphate solution for 30 minutes. Which observation is correct?",
        "opts": [
          "Solution turns pale green and a reddish-brown coating forms on the nail",
          "Solution remains blue and no change occurs",
          "Solution turns colourless and silver-white crystals form",
          "Hydrogen gas evolves vigorously with bubbles"
        ],
        "ans": 0,
        "exp": "Iron is more reactive than copper: Fe + CuSO₄ → FeSO₄ (pale green) + Cu (reddish-brown deposit)."
      },
      {
        "q": "The functional group present in propanone (CH₃COCH₃) is:",
        "opts": [
          "Aldehyde (–CHO)",
          "Carboxylic acid (–COOH)",
          "Ketone (>C=O)",
          "Alcohol (–OH)"
        ],
        "ans": 2,
        "exp": "Propanone has the suffix '-one', indicating the ketone functional group (>C=O)."
      },
      {
        "q": "How many covalent bonds are present in one molecule of ethane (C₂H₆)?",
        "opts": [
          "6",
          "7",
          "8",
          "9"
        ],
        "ans": 1,
        "exp": "Ethane has 1 C–C single bond and 6 C–H single bonds, making 1 + 6 = 7 covalent bonds."
      },
      {
        "q": "Assertion (A): Respiration is considered an exothermic reaction.\nReason (R): During respiration, glucose combines with oxygen in cells to release energy.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 0,
        "exp": "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy. Since energy is released, respiration is exothermic, and R explains A."
      },
      {
        "q": "Assertion (A): Soaps do not form lather easily with hard water.\nReason (R): Soaps react with calcium and magnesium ions in hard water to form an insoluble scum.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 0,
        "exp": "Ca²⁺ and Mg²⁺ ions in hard water precipitate sodium/potassium salts of fatty acids as insoluble scum, preventing lather."
      }
    ],
    "partB": [
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "What is a redox reaction? Identify the substance oxidised and the substance reduced in: CuO + H₂ → Cu + H₂O.",
        "orQ": "Why is silver chloride stored in dark coloured bottles? Write the balanced chemical equation for the reaction that occurs in sunlight.",
        "markingPoints": "Reaction involving simultaneous oxidation and reduction (1m); H₂ is oxidised to H₂O, CuO is reduced to Cu (1m). OR: Photolytic decomposition in sunlight (1m); 2AgCl(s) —sunlight→ 2Ag(s) + Cl₂(g) (1m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "Why should curd and sour substances not be kept in brass and copper vessels?",
        "markingPoints": "Curd and sour substances contain acids (½m); acids react with copper/brass (Cu + Zn) to form toxic/poisonous salts (1m) that spoil food and harm health (½m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "Write the electron-dot structure of carbon dioxide (CO₂) and state the type of bond present in it.",
        "markingPoints": "Correct electron-dot structure showing O::C::O with two shared pairs on each side and two lone pairs on each O (1½m); double covalent bond (½m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "Write the chemical name, formula, and one important use each of: (a) Bleaching powder, (b) Plaster of Paris.",
        "orQ": "A white powder is used by doctors for supporting fractured bones in the right position. (a) Identify the powder and write its chemical formula. (b) How is it prepared from gypsum? Write the balanced equation.",
        "markingPoints": "(a) Calcium oxychloride, CaOCl₂; disinfecting drinking water / bleaching cotton (1½m). (b) Calcium sulphate hemihydrate, CaSO₄·½H₂O; setting fractured bones / toys (1½m). OR: Plaster of Paris, CaSO₄·½H₂O (1m); heating gypsum at 373 K (1m); CaSO₄·2H₂O → CaSO₄·½H₂O + 1½H₂O (1m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "Differentiate between roasting and calcination with one balanced chemical equation for each.",
        "markingPoints": "Roasting: heating sulphide ore strongly in excess air; 2ZnS + 3O₂ → 2ZnO + 2SO₂ (1½m). Calcination: heating carbonate ore strongly in limited/no air; ZnCO₃ → ZnO + CO₂ (1½m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer",
        "marks": 5,
        "q": "(a) Show the formation of magnesium chloride (MgCl₂) by the transfer of electrons. (b) Give any three characteristic properties of ionic compounds with brief reasons.",
        "orQ": "(a) Explain electrolytic refining of impure copper with a labelled description of anode, cathode, and electrolyte. (b) Why are metals like sodium and potassium extracted by electrolysis of their molten chlorides rather than reduction with carbon?",
        "markingPoints": "(a) Mg (2,8,2) loses 2e⁻ to form Mg²⁺; two Cl (2,8,7) each gain 1e⁻ to form 2Cl⁻ ⇒ MgCl₂ (2m). (b) High m.p./b.p. (strong electrostatic forces), soluble in water, conduct electricity in molten/aqueous state (free ions) (3m). OR: (a) Anode = impure Cu, Cathode = pure thin Cu strip, Electrolyte = acidified CuSO₄; pure Cu deposits at cathode, anode mud settles (3m). (b) Na/K have higher affinity for oxygen than carbon (2m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer",
        "marks": 5,
        "q": "(a) What is a homologous series? State any two of its characteristics. (b) Write balanced chemical equations for: (i) Esterification of ethanoic acid with ethanol, (ii) Heating ethanol at 443 K with excess concentrated H₂SO₄, (iii) Reaction of ethanoic acid with sodium carbonate.",
        "orQ": "(a) Explain the cleansing action of soap with the help of micelle formation. (b) Differentiate between saturated and unsaturated hydrocarbons with one example and a simple chemical test to distinguish them.",
        "markingPoints": "(a) Series with same functional group differing by –CH₂– (1m); same general formula / gradation in physical properties (1m). (b)(i) CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (1m); (ii) C₂H₅OH → C₂H₄ + H₂O (1m); (iii) 2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂ (1m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 1: A student tested four aqueous solutions P, Q, R, and S using universal indicator paper. Their pH values were recorded as: P = 2, Q = 7, R = 9, and S = 13.",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "Which solution has the highest concentration of hydrogen ions (H⁺)?"
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "Which solution is neutral and can be distilled water?"
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "Arrange P, Q, R, and S in increasing order of basicity. What happens when solution P is mixed with solution S?",
            "orQ": "A farmer finds his field soil has pH 4.5. Name two substances he can add to neutralise the soil and explain why."
          }
        ],
        "markingPoints": "(i) P (pH 2) (1m). (ii) Q (pH 7) (1m). (iii) P < Q < R < S (1m); neutralisation reaction forming salt and water (1m). OR: Quick lime (CaO) or slaked lime (Ca(OH)₂) / chalk (CaCO₃) — basic in nature to neutralise excess acidity (2m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 2: An organic compound X of molecular formula C₂H₄O₂ is widely used as a 5–8% aqueous solution in pickles as a preservative. When X reacts with an alcohol Y (C₂H₆O) in the presence of concentrated H₂SO₄, a sweet-smelling compound Z is formed.",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "Identify compounds X and Y."
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "Name the sweet-smelling compound Z and the type of reaction."
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "Write the balanced chemical equation for the reaction of Z with NaOH. What is this reaction called?",
            "orQ": "What happens when compound X reacts with sodium hydrogencarbonate? Write the balanced chemical equation."
          }
        ],
        "markingPoints": "(i) X = Ethanoic acid (CH₃COOH), Y = Ethanol (C₂H₅OH) (1m). (ii) Z = Ethyl ethanoate (ester); esterification (1m). (iii) CH₃COOC₂H₅ + NaOH → C₂H₅OH + CH₃COONa; saponification (2m). OR: Brisk effervescence of CO₂; CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂ (2m)."
      }
    ]
  },
  "T3": {
    "partA": [
      {
        "q": "Who hosted the Congress of Vienna in 1815 to undo the changes brought about in Europe during the Napoleonic wars?",
        "opts": [
          "Giuseppe Mazzini",
          "Duke Metternich",
          "Otto von Bismarck",
          "Count Cavour"
        ],
        "ans": 1,
        "exp": "Austrian Chancellor Duke Metternich hosted the Congress of Vienna in 1815."
      },
      {
        "q": "Which customs union was formed in 1834 at the initiative of Prussia to abolish tariff barriers across German states?",
        "opts": [
          "Carbonari",
          "Young Europe",
          "Zollverein",
          "Frankfurt Parliament"
        ],
        "ans": 2,
        "exp": "Zollverein (1834) abolished tariff barriers and reduced the number of currencies from over thirty to two."
      },
      {
        "q": "In which session of the Indian National Congress was the Non-Cooperation programme formally adopted in December 1920?",
        "opts": [
          "Calcutta Session",
          "Nagpur Session",
          "Lahore Session",
          "Madras Session"
        ],
        "ans": 1,
        "exp": "The Non-Cooperation programme was formally adopted at the Nagpur Session of INC in December 1920."
      },
      {
        "q": "The Poona Pact of September 1932 was signed between Mahatma Gandhi and:",
        "opts": [
          "Jawaharlal Nehru",
          "Dr. B. R. Ambedkar",
          "Muhammad Ali Jinnah",
          "Subhas Chandra Bose"
        ],
        "ans": 1,
        "exp": "The Poona Pact (September 1932) was signed between Mahatma Gandhi and Dr. B. R. Ambedkar, giving reserved seats to Depressed Classes in provincial and central legislative councils."
      },
      {
        "q": "Which of the following crops was NOT originally known to our ancestors in India and Europe until about five centuries ago after Christopher Columbus reached the Americas?",
        "opts": [
          "Wheat",
          "Rice",
          "Potato",
          "Barley"
        ],
        "ans": 2,
        "exp": "Foods like potatoes, soya, groundnuts, maize, tomatoes, and chillies came from the Americas after Columbus's voyage."
      },
      {
        "q": "Which disease proved to be the most powerful weapon of the Spanish conquerors in colonising America in the mid-sixteenth century?",
        "opts": [
          "Plague",
          "Smallpox",
          "Malaria",
          "Cholera"
        ],
        "ans": 1,
        "exp": "America's original inhabitants had no immunity against European diseases; smallpox spread deep into the continent ahead of European armies."
      },
      {
        "q": "Who developed the first known printing press with movable metal type in Strasbourg, Germany, in the 1430s?",
        "opts": [
          "Marco Polo",
          "Johann Gutenberg",
          "Martin Luther",
          "Erasmus"
        ],
        "ans": 1,
        "exp": "Johann Gutenberg developed the movable-type printing press in Germany in the 1430s; the first book he printed was the Bible."
      },
      {
        "q": "The Vernacular Press Act of 1878 was passed by the British colonial government in India to:",
        "opts": [
          "Promote regional language newspapers",
          "Provide government funding to Indian printers",
          "Censor reports and editorials in the vernacular press",
          "Abolish English-language newspapers in India"
        ],
        "ans": 2,
        "exp": "Modelled on the Irish Press Laws, the Vernacular Press Act (1878) gave the government extensive rights to censor reports and editorials in Indian-language newspapers."
      },
      {
        "q": "Assertion (A): Mahatma Gandhi called off the Non-Cooperation Movement in February 1922.\nReason (R): A peaceful demonstration in a bazaar at Chauri Chaura in Gorakhpur turned into a violent clash with the police.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 0,
        "exp": "After the violent Chauri Chaura incident (Feb 1922), Gandhiji felt satyagrahis needed proper training in non-violence and withdrew the movement."
      },
      {
        "q": "Assertion (A): Martin Luther wrote Ninety-Five Theses in 1517 criticising many practices and rituals of the Roman Catholic Church.\nReason (R): Print helped Luther's ideas spread rapidly across Germany, leading to the Protestant Reformation.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 1,
        "exp": "Both A and R are true, but R describes the consequence of printing his Theses rather than explaining why Luther wrote them."
      }
    ],
    "partB": [
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "What was the Napoleonic Code (Civil Code of 1804)? Mention any two of its key provisions.",
        "orQ": "Who were Marianne and Germania? What was the importance of portraying them as female allegories?",
        "markingPoints": "Civil Code of 1804 abolished privileges based on birth, established equality before the law, and secured right to property (any two, 2m). OR: Female allegories of France and Germany (1m); gave an abstract idea of the nation a concrete form to inspire unity (1m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "Why did Gandhiji choose salt as a powerful symbol to unite the nation during the Civil Disobedience Movement?",
        "markingPoints": "Salt was consumed by rich and poor alike as an essential food item (1m); the British tax and government monopoly on salt revealed the most oppressive face of colonial rule (1m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "Mention any two ways in which the Silk Routes linked the pre-modern world.",
        "markingPoints": "Carried Chinese silk, Indian textiles/spices, and European precious metals across Asia, Europe, and northern Africa (1m); also carried cultural/religious exchanges such as Buddhism, Christianity, and Islam (1m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "How did the First World War create a new economic and political situation in India? Explain any three points.",
        "orQ": "Explain the idea of Satyagraha according to Mahatma Gandhi. Name the three early Satyagraha movements he organised in India (1917–1918).",
        "markingPoints": "Huge increase in defence expenditure financed by war loans and taxes/income tax (1m); prices doubled between 1913–18 causing extreme hardship (1m); forced recruitment in villages, crop failure, and influenza epidemic (1m). OR: Power of truth and non-violent appeal to oppressor's conscience (1½m); Champaran 1917, Kheda 1917, Ahmedabad 1918 (1½m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "Describe any three ways in which print culture assisted the growth of nationalism in India during the nineteenth century.",
        "markingPoints": "Nationalist newspapers reported colonial misrule and encouraged nationalist activities (1m); connected communities across regions via vernacular print (1m); social reformers and leaders debated caste, women's rights, and swaraj in print despite censorship (1m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer",
        "marks": 5,
        "q": "Trace the process of the unification of Germany (1866–1871). Highlight the role of Otto von Bismarck.",
        "orQ": "Explain how a sense of collective belonging developed among Indians during the freedom struggle, referring to figures, folklore, icons, and reinterpretation of history.",
        "markingPoints": "Failure of 1848 Frankfurt Parliament liberal attempt (1m); Prussia took leadership under Chief Minister Otto von Bismarck with Prussian army and bureaucracy (1m); three wars over 7 years against Austria, Denmark, and France ended in Prussian victory (2m); January 1871 William I proclaimed German Emperor at Versailles (1m). OR: Bharat Mata image (Bankim Chandra/Abanindranath Tagore), Vande Mataram, folk tales (Tagore/Natesa Sastri), Tricolour/Swaraj flag, reinterpretation of India's ancient achievements (5×1m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer (Includes History Map Work)",
        "marks": 5,
        "q": "Explain the limitations of the Civil Disobedience Movement with reference to Dalits and Muslim political organisations (3 Marks). History Map Work (2 Marks): Identify and state the historical significance of: (a) Champaran (Bihar), (b) Dandi (Gujarat).",
        "orQ": "How did the print revolution transform the lives of ordinary people in Europe? Explain any three impacts (3 Marks). History Map Work (2 Marks): Name the place where: (a) the Jallianwala Bagh massacre occurred in April 1919, (b) the Indian National Congress session of September 1920 was held.",
        "markingPoints": "Limitations: Dalit participation limited in Maharashtra/Nagpur; Dr. Ambedkar demanded separate electorates leading to Poona Pact (1½m); alienation of many Muslim organisations after decline of Non-Cooperation-Khilafat and failed negotiations over representation (1½m). Map: (a) Champaran — 1917 Indigo planters' Satyagraha (1m); (b) Dandi — April 1930 Salt Law broken, start of Civil Disobedience (1m). OR: Impacts — new reading public, religious debates/Reformation, dissent & fear of print (3m); Map: (a) Amritsar (Punjab) (1m), (b) Calcutta (West Bengal) (1m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 1: On 13 April 1919, a large crowd gathered in the enclosed ground of Jallianwala Bagh in Amritsar. Some came to protest against the government's new repressive measures, while others had come to attend the annual Baisakhi fair. General Dyer entered the area, blocked the exit points, and opened fire on the crowd.",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "Which repressive Act were the people protesting against in April 1919?"
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "What did General Dyer later declare his object was in ordering the firing?"
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "How did people in North Indian towns react to the news of the Jallianwala Bagh massacre?",
            "orQ": "What step did Rabindranath Tagore and Mahatma Gandhi take in response to this brutality?"
          }
        ],
        "markingPoints": "(i) The Rowlatt Act of 1919 (1m). (ii) To 'produce a moral effect' — to create a feeling of terror and awe in the minds of satyagrahis (1m). (iii) Strikes, clashes with police, attacks on government buildings; government responded with brutal repression (2m). OR: Tagore renounced his knighthood; Gandhiji called off the Rowlatt Satyagraha after violence spread (2m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 2: In the nineteenth century, women became important readers as well as writers in India. Liberal husbands and fathers began educating their womenfolk at home, while conservative families feared that literate girls would be corrupted by reading romantic books. Rashsundari Debi, a young married girl in a very orthodox household, learnt to read in the secrecy of her kitchen.",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "Name the autobiography written by Rashsundari Debi in 1876."
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "Why was this autobiography historically significant?"
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "Name two other nineteenth-century Indian women writers and mention one theme they wrote about.",
            "orQ": "How did print help spread debates on caste discrimination in nineteenth-century India? Give one example."
          }
        ],
        "markingPoints": "(i) Amar Jiban (1m). (ii) It was the first full-length autobiography published in the Bengali language (1m). (iii) Kailashbashini Debi, Tarabai Shinde, or Pandita Ramabai — wrote about miserable lives of upper-caste Hindu women and widows (2m). OR: Jyotiba Phule's Gulamgiri (1871) exposed injustices of the caste system (2m)."
      }
    ]
  },
  "T4": {
    "partA": [
      {
        "q": "In ΔABC, DE ∥ BC with D on AB and E on AC. If AD = 3 cm, DB = 6 cm, and AE = 4 cm, then the length of EC is:",
        "opts": [
          "6 cm",
          "8 cm",
          "9 cm",
          "12 cm"
        ],
        "ans": 1,
        "exp": "By BPT, AD/DB = AE/EC ⇒ 3/6 = 4/EC ⇒ 1/2 = 4/EC ⇒ EC = 8 cm."
      },
      {
        "q": "If ΔABC ~ ΔDEF such that AB = 4 cm, DE = 6 cm, and the perimeter of ΔABC is 18 cm, then the perimeter of ΔDEF is:",
        "opts": [
          "24 cm",
          "27 cm",
          "30 cm",
          "36 cm"
        ],
        "ans": 1,
        "exp": "Ratio of perimeters of similar triangles equals ratio of corresponding sides: P(DEF)/18 = 6/4 ⇒ P(DEF) = 27 cm."
      },
      {
        "q": "The distance of the point P(−6, 8) from the origin O(0, 0) is:",
        "opts": [
          "6 units",
          "8 units",
          "10 units",
          "14 units"
        ],
        "ans": 2,
        "exp": "OP = √((−6)² + 8²) = √(36 + 64) = √100 = 10 units."
      },
      {
        "q": "The midpoint of the line segment joining A(−2, 8) and B(6, −4) is:",
        "opts": [
          "(2, 2)",
          "(4, 2)",
          "(2, 6)",
          "(−4, 6)"
        ],
        "ans": 0,
        "exp": "Midpoint = ((−2 + 6)/2, (8 + (−4))/2) = (4/2, 4/2) = (2, 2)."
      },
      {
        "q": "If sin A = 3/5 (where A is an acute angle), then the value of cos A is:",
        "opts": [
          "3/4",
          "4/5",
          "5/4",
          "5/3"
        ],
        "ans": 1,
        "exp": "cos A = √(1 − sin²A) = √(1 − 9/25) = √(16/25) = 4/5."
      },
      {
        "q": "The value of (2 tan 30°) / (1 + tan² 30°) is equal to:",
        "opts": [
          "sin 60°",
          "cos 60°",
          "tan 60°",
          "sin 30°"
        ],
        "ans": 0,
        "exp": "tan 30° = 1/√3. Numerator = 2/√3, Denominator = 1 + 1/3 = 4/3. Ratio = (2/√3) × (3/4) = √3/2 = sin 60°."
      },
      {
        "q": "The shadow of a vertical tower of height 10√3 m is 10 m long on level ground. The angle of elevation of the Sun is:",
        "opts": [
          "30°",
          "45°",
          "60°",
          "90°"
        ],
        "ans": 2,
        "exp": "tan θ = height/shadow = (10√3)/10 = √3 ⇒ θ = 60°."
      },
      {
        "q": "From an external point Q, the length of the tangent to a circle is 24 cm and the distance of Q from the centre is 25 cm. The radius of the circle is:",
        "opts": [
          "7 cm",
          "12 cm",
          "15 cm",
          "24.5 cm"
        ],
        "ans": 0,
        "exp": "Radius ⊥ tangent at point of contact, so r = √(25² − 24²) = √(625 − 576) = √49 = 7 cm."
      },
      {
        "q": "Assertion (A): The value of sec² 45° − tan² 45° is 1.\nReason (R): For any angle θ where sec θ and tan θ are defined, sec² θ − tan² θ = 1.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 0,
        "exp": "sec² 45° − tan² 45° = (√2)² − 1² = 2 − 1 = 1, directly from the identity sec² θ − tan² θ = 1."
      },
      {
        "q": "Assertion (A): At most two parallel tangents can be drawn to a circle.\nReason (R): Two tangents at the endpoints of a diameter of a circle are perpendicular to the diameter and hence parallel to each other.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 0,
        "exp": "Both A and R are true, and R correctly explains why a circle can have at most two parallel tangents."
      }
    ],
    "partB": [
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "Find the coordinates of the point which divides the line segment joining (−1, 7) and (4, −3) internally in the ratio 2 : 3.",
        "orQ": "Find the value of y for which the distance between the points P(2, −3) and Q(10, y) is 10 units.",
        "markingPoints": "x = (2×4 + 3×(−1))/5 = 5/5 = 1 (1m); y = (2×(−3) + 3×7)/5 = 15/5 = 3 ⇒ (1, 3) (1m). OR: (10 − 2)² + (y + 3)² = 100 ⇒ (y + 3)² = 36 ⇒ y = 3 or y = −9 (2m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "Evaluate: 2 tan² 45° + cos² 30° − sin² 60°.",
        "markingPoints": "tan 45° = 1, cos 30° = √3/2, sin 60° = √3/2 (1m); 2(1)² + (3/4) − (3/4) = 2 (1m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "Two concentric circles are of radii 5 cm and 3 cm. Find the length of the chord of the larger circle which touches the smaller circle.",
        "markingPoints": "Radius to point of contact is perpendicular to chord and bisects it (½m); half-chord = √(5² − 3²) = 4 cm (1m); full chord = 2 × 4 = 8 cm (½m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "Prove that: (1 + sec A) / sec A = sin² A / (1 − cos A).",
        "orQ": "If tan(A + B) = √3 and tan(A − B) = 1/√3, where 0° < A + B ≤ 90° and A > B, find A and B.",
        "markingPoints": "LHS = (1 + 1/cos A)/(1/cos A) = 1 + cos A (1½m); RHS = (1 − cos²A)/(1 − cos A) = 1 + cos A ⇒ LHS = RHS (1½m). OR: A + B = 60°, A − B = 30° (1½m) ⇒ A = 45°, B = 15° (1½m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "Prove that the lengths of tangents drawn from an external point to a circle are equal.",
        "markingPoints": "Given circle with centre O, external point P, tangents PQ and PR (½m); join OP, OQ, OR; ∠OQP = ∠ORP = 90° (½m); ΔOQP ≅ ΔORP by RHS (OQ = OR, OP common) (1½m) ⇒ PQ = PR (½m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer",
        "marks": 5,
        "q": "State and prove the Basic Proportionality Theorem (Thales Theorem): If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.",
        "orQ": "A vertical pole of length 6 m casts a shadow 4 m long on the ground and at the same time a tower casts a shadow 28 m long. Find the height of the tower using similarity of triangles. Also prove that if a line divides any two sides of a triangle in the same ratio, the line is parallel to the third side.",
        "markingPoints": "Statement & figure (1m); construction of perpendiculars EN ⊥ AD and DM ⊥ AE, joining BE and CD (1m); ar(ΔADE)/ar(ΔBDE) = AD/DB and ar(ΔADE)/ar(ΔDEC) = AE/EC (2m); ar(ΔBDE) = ar(ΔDEC) (same base DE, same parallels) ⇒ AD/DB = AE/EC (1m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer",
        "marks": 5,
        "q": "From the top of a 7 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 45°. Determine the height of the tower. (Leave answer in terms of √3 or take √3 = 1.732).",
        "orQ": "Two poles of equal heights are standing opposite each other on either side of a road which is 80 m wide. From a point between them on the road, the angles of elevation of the top of the poles are 60° and 30° respectively. Find the height of the poles and the distances of the point from the poles.",
        "markingPoints": "Correct diagram (1m); horizontal distance d = 7 / tan 45° = 7 m (1½m); upper part of tower = 7 tan 60° = 7√3 m (1½m); total height = 7(√3 + 1) m ≈ 19.12 m (1m). OR: h = x√3 and h = (80 − x)/√3 ⇒ 3x = 80 − x ⇒ x = 20 m, other distance = 60 m (3m); h = 20√3 m (2m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 1: On a school sports ground, a coordinate grid is laid out. Flag A is placed at (2, −2), Flag B is at (−7, 4), and the water station is located on the line segment AB.",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "Find the distance between Flag A(2, −2) and the origin (0, 0)."
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "Find the midpoint of the segment joining A(2, −2) and B(−7, 4)."
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "Find the coordinates of the point of trisection of AB that is closer to A (dividing AB in the ratio 1 : 2).",
            "orQ": "Find the ratio in which the y-axis divides the line segment AB."
          }
        ],
        "markingPoints": "(i) √(4 + 4) = 2√2 units (1m). (ii) (−5/2, 1) (1m). (iii) ((1×(−7) + 2×2)/3, (1×4 + 2×(−2))/3) = (−1, 0) (2m). OR: (−7k + 2)/(k + 1) = 0 ⇒ k = 2/7 ⇒ ratio 2 : 7 (2m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 2: A circular park with centre O has a radius of 6 cm on a scale drawing. From an external gate P, two straight pathways PA and PB are drawn tangent to the circular boundary, touching it at A and B such that ∠APB = 60°.",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "What is the measure of ∠OAP?"
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "Find the measure of ∠AOB."
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "Find the length of tangent PA using trigonometry in right ΔOAP.",
            "orQ": "Find the distance OP from the centre to the gate P."
          }
        ],
        "markingPoints": "(i) 90° (radius ⊥ tangent) (1m). (ii) 180° − 60° = 120° (1m). (iii) ∠OPA = 30°; tan 30° = OA/PA ⇒ 1/√3 = 6/PA ⇒ PA = 6√3 cm (2m). OR: sin 30° = OA/OP ⇒ 1/2 = 6/OP ⇒ OP = 12 cm (2m)."
      }
    ]
  },
  "T5": {
    "partA": [
      {
        "q": "The breakdown of pyruvate to give carbon dioxide, water, and energy takes place in:",
        "opts": [
          "Cytoplasm",
          "Mitochondria",
          "Chloroplast",
          "Nucleus"
        ],
        "ans": 1,
        "exp": "Aerobic breakdown of pyruvate into CO₂, H₂O, and energy occurs in the mitochondria."
      },
      {
        "q": "In the human digestive system, bile juice is secreted by the liver and helps in:",
        "opts": [
          "Digesting starch into maltose",
          "Making food acidic in the stomach",
          "Emulsifying large fat globules into smaller droplets",
          "Breaking proteins directly into amino acids"
        ],
        "ans": 2,
        "exp": "Bile makes the acidic food from the stomach alkaline and emulsifies fats into small globules so lipase can act efficiently."
      },
      {
        "q": "The gap between two neurons across which a nerve impulse is transmitted chemically is called a:",
        "opts": [
          "Dendrite",
          "Synapse",
          "Axon",
          "Myelin sheath"
        ],
        "ans": 1,
        "exp": "A synapse is the microscopic junction between the axon terminal of one neuron and the dendrite of the next."
      },
      {
        "q": "Which plant hormone promotes cell division rapidly in areas like fruits and seeds?",
        "opts": [
          "Abscisic acid",
          "Cytokinin",
          "Adrenaline",
          "Thyroxine"
        ],
        "ans": 1,
        "exp": "Cytokinins promote cell division and are present in greater concentration in rapidly dividing tissues such as fruits and seeds."
      },
      {
        "q": "Which of the following organisms reproduces asexually by multiple fission?",
        "opts": [
          "Amoeba (under normal conditions)",
          "Plasmodium",
          "Yeast",
          "Spirogyra"
        ],
        "ans": 1,
        "exp": "Plasmodium (the malarial parasite) divides into many daughter cells simultaneously by multiple fission."
      },
      {
        "q": "In a flowering plant, the part that develops into a fruit after fertilisation is the:",
        "opts": [
          "Ovule",
          "Ovary",
          "Petal",
          "Anther"
        ],
        "ans": 1,
        "exp": "After fertilisation, the ovule develops into a seed and the ovary grows rapidly and ripens to form a fruit."
      },
      {
        "q": "A cross between a pure tall pea plant (TT) and a pure dwarf pea plant (tt) produces F₁ plants. On self-pollinating the F₁ plants, the phenotypic ratio of tall to dwarf plants in F₂ is:",
        "opts": [
          "1 : 1",
          "2 : 1",
          "3 : 1",
          "9 : 3 : 3 : 1"
        ],
        "ans": 2,
        "exp": "F₁ are all Tt (tall). Selfing Tt × Tt gives TT, Tt, Tt, tt ⇒ phenotypic ratio 3 tall : 1 dwarf."
      },
      {
        "q": "In a food chain: Grass → Deer → Lion, if 20,000 J of energy is available at the producer (grass) level, how much energy will be available to the lion according to the 10% law?",
        "opts": [
          "2,000 J",
          "200 J",
          "20 J",
          "2 J"
        ],
        "ans": 1,
        "exp": "Grass (20,000 J) → Deer (10% = 2,000 J) → Lion (10% = 200 J)."
      },
      {
        "q": "Assertion (A): In human beings, the sex of a newborn child is determined by the father.\nReason (R): All eggs carry an X chromosome, while half of the sperms carry an X chromosome and half carry a Y chromosome.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 0,
        "exp": "Mother contributes only X; father contributes either X (girl, XX) or Y (boy, XY). Thus R correctly explains A."
      },
      {
        "q": "Assertion (A): Decomposers play an essential role in an ecosystem.\nReason (R): Decomposers break down complex organic remains into simple inorganic substances that return to the soil for reuse by plants.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 0,
        "exp": "Bacteria and fungi act as decomposers, cleaning dead matter and replenishing soil nutrients. Both A and R are true and R explains A."
      }
    ],
    "partB": [
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "State two differences between arteries and veins.",
        "orQ": "Why is double circulation necessary in human beings and birds?",
        "markingPoints": "Arteries: thick elastic walls, carry blood away from heart under high pressure, no valves. Veins: thinner walls, carry blood towards heart, have valves (any two, 2m). OR: Separates oxygenated and deoxygenated blood cleanly (1m), ensuring high-efficiency oxygen supply needed to maintain constant body temperature (1m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "Why is the use of iodised salt advisable in our diet?",
        "markingPoints": "Iodine is necessary for the thyroid gland to synthesise thyroxine hormone (1m); thyroxine regulates carbohydrate, protein, and fat metabolism; deficiency causes goitre (1m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "What is biomagnification? Which trophic level in a food chain shows the maximum concentration of harmful non-biodegradable chemicals?",
        "markingPoints": "Progressive increase in concentration of non-biodegradable pesticides/chemicals at each successive trophic level (1m); top carnivore / highest trophic level (such as humans) shows maximum concentration (1m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "Name the three main parts of the human brain and state one primary function of each: (a) Cerebrum, (b) Cerebellum, (c) Medulla.",
        "orQ": "What is a reflex action? Trace the sequence of events in a reflex arc when you accidentally touch a hot object.",
        "markingPoints": "(a) Cerebrum (forebrain): thinking, memory, sensory interpretation (1m); (b) Cerebellum (hindbrain): posture and balance, precision of voluntary actions (1m); (c) Medulla (hindbrain): involuntary actions like blood pressure, salivation, vomiting (1m). OR: Sudden automatic response to stimulus (1m); Receptor → Sensory neuron → Spinal cord (relay neuron) → Motor neuron → Effector muscle (2m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "State three advantages of vegetative propagation in plants. Give two examples of plants grown by this method.",
        "markingPoints": "Plants bear flowers and fruits earlier than seed-grown plants; allows propagation of seedless plants (banana, rose, jasmine); offspring are genetically identical to the parent (3 × 1m, including examples)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer",
        "marks": 5,
        "q": "(a) Describe the structure and functioning of a nephron in the human kidney. (b) Mention two ways in which plants get rid of their waste products.",
        "orQ": "(a) Explain the process of photosynthesis and write its balanced chemical equation. (b) State the three main events that occur during photosynthesis.",
        "markingPoints": "(a) Bowman's capsule with glomerulus (ultrafiltration of blood), tubular part (selective reabsorption of glucose, amino acids, salts, and water), collecting duct (urine formation) (3m). (b) O₂/CO₂ via stomata, excess water via transpiration, resins/gums in old xylem, shedding leaves (any two, 2m). OR: (a) 6CO₂ + 12H₂O —chlorophyll, sunlight→ C₆H₁₂O₆ + 6O₂ + 6H₂O (2m); (b) Light absorption by chlorophyll, splitting of water & conversion to chemical energy, reduction of CO₂ to carbohydrates (3m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer",
        "marks": 5,
        "q": "(a) Explain the role of placenta in the development of a human embryo. (b) List three methods of contraception (one barrier, one chemical, one surgical) and state how each works.",
        "orQ": "(a) Explain Mendel's dihybrid cross between pea plants with round yellow seeds (RRYY) and wrinkled green seeds (rryy) up to the F₂ generation, stating the F₂ phenotypic ratio. (b) What conclusion did Mendel draw from this cross?",
        "markingPoints": "(a) Disc-like tissue embedded in uterine wall with villi; supplies glucose and oxygen from mother's blood to embryo and removes embryonic wastes (2m). (b) Barrier (condom — prevents sperm meeting egg), Chemical (oral pills — alter hormonal balance to prevent egg release), Surgical (vasectomy/tubectomy — blocks vas deferens/fallopian tube) (3m). OR: (a) F₁ all RrYy (round yellow); F₂ ratio 9 Round Yellow : 3 Round Green : 3 Wrinkled Yellow : 1 Wrinkled Green (3½m); (b) Traits are inherited independently (Law of Independent Assortment) (1½m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 1: During a 400 m sprint, an athlete's leg muscles suddenly experienced severe cramps after the race. A biology teacher explained that when oxygen supply is insufficient during vigorous exercise, muscle cells switch to an alternative pathway for releasing energy.",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "Name the substance whose build-up caused cramps in the athlete's muscles."
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "Where in the cell does this breakdown of pyruvate take place?"
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "Compare aerobic respiration and anaerobic respiration in yeast with respect to end products and energy released.",
            "orQ": "Why do terrestrial organisms have an advantage over aquatic organisms in obtaining oxygen for respiration?"
          }
        ],
        "markingPoints": "(i) Lactic acid (1m). (ii) Cytoplasm of muscle cells (1m). (iii) Aerobic: CO₂ + H₂O + large energy (38 ATP); Anaerobic in yeast: ethanol + CO₂ + small energy (2 ATP) (2m). OR: Air has much higher O₂ concentration than dissolved O₂ in water, so terrestrial animals breathe more slowly (2m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 2: In the 1980s, scientists noticed a sharp drop in the thickness of the ozone layer in the upper atmosphere over Antarctica. International action led to the 1987 UNEP agreement freezing the production of certain synthetic chemicals used in refrigerators and fire extinguishers.",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "Write the chemical formula of ozone and state how it is formed in the upper atmosphere."
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "Name the synthetic chemicals mainly responsible for ozone layer depletion."
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "Why is damage to the ozone layer a cause of serious concern for humans and ecosystems?",
            "orQ": "Suggest two practical steps a household can take to reduce non-biodegradable waste."
          }
        ],
        "markingPoints": "(i) O₃; UV radiation splits O₂ into free O atoms which combine with O₂ to form O₃ (1m). (ii) Chlorofluorocarbons (CFCs) (1m). (iii) Ozone shields Earth from harmful UV radiation; depletion increases risk of skin cancer, cataracts, and crop/marine damage (2m). OR: Carry cloth bags instead of single-use plastic; segregate recyclable plastics/glass/metals for recycling (2m)."
      }
    ]
  },
  "T6": {
    "partA": [
      {
        "q": "Which soil type in India is also known as 'Regur soil' and is ideal for growing cotton?",
        "opts": [
          "Alluvial soil",
          "Black soil",
          "Red and yellow soil",
          "Laterite soil"
        ],
        "ans": 1,
        "exp": "Black soil (Regur soil) is rich in clay, holds moisture well, and is ideal for cotton cultivation in the Deccan trap region."
      },
      {
        "q": "In which state of India is the traditional 'bamboo drip irrigation' system practised for tapping stream and spring water?",
        "opts": [
          "Rajasthan",
          "Meghalaya",
          "Punjab",
          "Gujarat"
        ],
        "ans": 1,
        "exp": "In Meghalaya, a 200-year-old system of tapping stream and spring water using bamboo pipes is widely used."
      },
      {
        "q": "Which of the following is a Rabi crop grown in India?",
        "opts": [
          "Paddy (Rice)",
          "Maize",
          "Wheat",
          "Cotton"
        ],
        "ans": 2,
        "exp": "Wheat, barley, peas, gram, and mustard are Rabi crops sown in winter (Oct–Dec) and harvested in summer (Apr–Jun)."
      },
      {
        "q": "Which mineral is the basic raw material for the cement industry and is essential for smelting iron ore in a blast furnace?",
        "opts": [
          "Bauxite",
          "Mica",
          "Limestone",
          "Copper"
        ],
        "ans": 2,
        "exp": "Limestone (calcium carbonate) is the basic raw material for the cement industry and acts as a flux in iron smelting."
      },
      {
        "q": "Which criterion is used by the World Bank in its World Development Report to classify countries as rich or low-income?",
        "opts": [
          "Literacy Rate",
          "Per Capita Income",
          "Infant Mortality Rate",
          "Life Expectancy"
        ],
        "ans": 1,
        "exp": "The World Bank uses Per Capita Income (average income) as the main criterion to compare and classify countries."
      },
      {
        "q": "Under MGNREGA 2005 (Mahatma Gandhi National Rural Employment Guarantee Act), all those able to and in need of work in rural areas are guaranteed how many days of employment in a year?",
        "opts": [
          "50 days",
          "100 days",
          "150 days",
          "200 days"
        ],
        "ans": 1,
        "exp": "MGNREGA 2005 guarantees 100 days of wage employment per year to rural households; if government fails, it pays unemployment allowance."
      },
      {
        "q": "In India, which institution issues currency notes on behalf of the Central Government and supervises the functioning of formal sources of loans?",
        "opts": [
          "State Bank of India",
          "Reserve Bank of India (RBI)",
          "Ministry of Finance",
          "NABARD"
        ],
        "ans": 1,
        "exp": "The Reserve Bank of India (RBI) issues currency notes and monitors banks' cash reserves and lending practices."
      },
      {
        "q": "Removing barriers or restrictions set by the government on foreign trade and foreign investment is known as:",
        "opts": [
          "Privatisation",
          "Liberalisation",
          "Nationalisation",
          "Urbanisation"
        ],
        "ans": 1,
        "exp": "Liberalisation refers to removing government trade barriers (such as import taxes and quotas) so goods can be imported and exported more freely."
      },
      {
        "q": "Assertion (A): The tertiary sector has emerged as the largest producing sector in India, replacing the primary sector in GDP share.\nReason (R): Basic services like hospitals, schools, transport, banking, and IT services have grown rapidly with rising incomes and development.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 0,
        "exp": "Demand for basic services, support services for agriculture/industry, and IT/communication services drove the tertiary sector's rise in GDP."
      },
      {
        "q": "Assertion (A): Formal sector loans are generally better for poor borrowers than informal sector loans.\nReason (R): Formal sector lenders such as banks and cooperatives charge much lower interest rates and are supervised by the RBI.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 0,
        "exp": "Informal lenders charge very high interest without supervision, often leading to debt traps; formal loans are regulated by RBI at reasonable rates."
      }
    ],
    "partB": [
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "State two human activities that have caused serious land degradation in India, naming one state affected by each.",
        "orQ": "Distinguish between Reserved Forests and Protected Forests in India.",
        "markingPoints": "Mining/quarrying (Jharkhand, Chhattisgarh, Odisha, MP), overgrazing (Gujarat, Rajasthan, MP), over-irrigation causing salinity/waterlogging (Punjab, Haryana, western UP) — any two with states (2m). OR: Reserved forests: >50% of forest land, most valuable for conservation (1m); Protected forests: ~1/3rd of forest area, protected from further depletion (1m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "What is disguised unemployment? Give one example from rural India.",
        "markingPoints": "Situation where more people are employed in a job than actually required, so removing some workers does not reduce total output (1m); example: five members of a small farmer's family working on a tiny plot where only two are needed (1m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "Why are demand deposits with banks considered money?",
        "markingPoints": "Demand deposits can be withdrawn on demand (1m) and can be used to make payments directly through cheques/UPI without cash, just like currency (1m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "Explain any three institutional and technological reforms introduced by the Government of India to improve agriculture.",
        "orQ": "Why is it necessary to conserve mineral resources? Suggest any two methods of conserving minerals.",
        "markingPoints": "Land reforms/consolidation of holdings, Green Revolution (HYV seeds, irrigation), crop insurance against drought/flood, Kisan Credit Card (KCC), MSP (Minimum Support Price) — any three (3 × 1m). OR: Minerals are finite and non-renewable and take millions of years to form (1m); methods: recycling metals, using scrap/substitutes, improving mining technology to use low-grade ores (2m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "Explain three ways in which rapid improvement in technology has stimulated the globalisation process.",
        "markingPoints": "Faster and cheaper transport (containers, air freight) enables quick delivery of goods across long distances (1m); telecommunications (telephones, mobile, satellite) connect offices worldwide instantly (1m); computers and the Internet allow sharing information, e-mail, online banking, and outsourcing services across countries at negligible cost (1m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer",
        "marks": 5,
        "q": "How do manufacturing industries cause environmental degradation? Explain any five measures to control industrial pollution of fresh water and air.",
        "orQ": "Compare the geographical conditions (temperature, rainfall, soil) required for the growth of rice and wheat in India. Name two major producing states for each.",
        "markingPoints": "Pollution types: air (SO₂, CO, smoke), water (dyes, chemicals, heavy metals), thermal, noise (2m); control measures: minimising water use by recycling/reusing, rainwater harvesting, treating hot water and effluents (primary/secondary/tertiary), fitting electrostatic precipitators/scrubbers in chimneys, using oil/gas instead of coal (3m). OR: Rice — Kharif, >25°C, >100 cm rain, alluvial/clayey soil; West Bengal, UP/Bihar/Punjab (2½m). Wheat — Rabi, cool growing season & bright sunshine at ripening, 50–75 cm rain, fertile alluvial/black soil; Punjab, Haryana/UP (2½m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer",
        "marks": 5,
        "q": "What are Self-Help Groups (SHGs)? Explain how SHGs help rural poor women overcome the problem of lack of collateral and become financially self-reliant.",
        "orQ": "Why is average income (per capita income) not a sufficient indicator of development? Explain with reference to other indicators used by the UNDP in the Human Development Report.",
        "markingPoints": "SHG: group of 15–20 rural neighbours (usually women) who pool regular small savings (1m); members take small loans from the group at low interest (1m); after 1–2 years of regular savings, the group becomes eligible for a bank loan without collateral (1m); group decides loan purpose, repayment, and ensures timely recovery (1m); also provides a platform to discuss health, nutrition, and social issues (1m). OR: Averages hide income inequality (1½m); money cannot buy pollution-free environment or public facilities (1½m); UNDP HDI uses Per Capita Income + Health (Life Expectancy) + Education (Mean/Expected Years of Schooling) (2m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 1: In arid and semi-arid regions of Rajasthan such as Bikaner, Phalodi, and Barmer, almost all traditional houses had underground tanks or 'tankas' built inside the main house or courtyard to store rainwater collected from sloping roofs through a pipe.",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "What is rainwater locally called in these parts of Rajasthan, considered the purest form of natural water?"
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "Why is the first spell of rain usually not collected in the tanka?"
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "Mention two reasons why multi-purpose river projects have faced opposition from local communities in recent years.",
            "orQ": "How did rooftop rainwater harvesting in tankas also help keep rooms cool during hot summers?"
          }
        ],
        "markingPoints": "(i) Palar pani (1m). (ii) The first rain cleans the roofs and pipes of dust and dirt (1m). (iii) Large-scale displacement of local communities without proper rehabilitation; ecological damage / sedimentation / disruption of aquatic life (2m). OR: Underground tankas were built adjoining rooms, and stored cool water beat the summer heat naturally (2m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 2: Kanta works in a registered office from 9:30 a.m. to 5:30 p.m., receives her salary regularly at the end of every month, gets provident fund, paid holidays, and medical benefits. Kamal, her neighbour, works as a daily-wage helper in a local grocery shop from 7:30 a.m. to 8:00 p.m. with no paid leave or job security.",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "Identify the sectors of employment in which Kanta and Kamal work."
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "State one legal right or benefit that Kanta enjoys but Kamal does not."
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "Suggest two ways the government can protect workers in the unorganised sector in rural and urban areas.",
            "orQ": "Why is it important for the public sector to invest in infrastructure like railways, electricity, and government schools?"
          }
        ],
        "markingPoints": "(i) Kanta: Organised sector; Kamal: Unorganised sector (1m). (ii) Fixed working hours / paid leave / provident fund / job security (any one, 1m). (iii) Rural: affordable seeds, agricultural inputs, credit, storage; Urban: support to small-scale industries for raw material procurement and marketing, enforcing minimum wages (2m). OR: Requires huge capital beyond private capacity and provides essential services at affordable cost to all citizens (2m)."
      }
    ]
  },
  "T7": {
    "partA": [
      {
        "q": "The area of a sector of a circle with radius 6 cm and central angle 60° is: (Take π = 22/7)",
        "opts": [
          "132/7 cm²",
          "66/7 cm²",
          "132/14 cm²",
          "264/7 cm²"
        ],
        "ans": 0,
        "exp": "Area = (θ/360) × πr² = (60/360) × (22/7) × 36 = (1/6) × (22/7) × 36 = 132/7 cm²."
      },
      {
        "q": "The length of an arc of a circle of radius 21 cm that subtends an angle of 60° at the centre is: (Take π = 22/7)",
        "opts": [
          "11 cm",
          "22 cm",
          "44 cm",
          "66 cm"
        ],
        "ans": 1,
        "exp": "Arc length = (60/360) × 2 × (22/7) × 21 = (1/6) × 132 = 22 cm."
      },
      {
        "q": "Two cubes each of volume 64 cm³ are joined end to end to form a cuboid. The surface area of the resulting cuboid is:",
        "opts": [
          "128 cm²",
          "160 cm²",
          "192 cm²",
          "256 cm²"
        ],
        "ans": 1,
        "exp": "Side of each cube a = ∛64 = 4 cm. Cuboid dimensions: 8 cm × 4 cm × 4 cm. TSA = 2(8×4 + 4×4 + 4×8) = 2(32 + 16 + 32) = 160 cm²."
      },
      {
        "q": "A solid is in the shape of a cone standing on a hemisphere with both their radii equal to 1 cm and the height of the cone equal to its radius. The volume of the solid in terms of π is:",
        "opts": [
          "π/3 cm³",
          "2π/3 cm³",
          "π cm³",
          "4π/3 cm³"
        ],
        "ans": 2,
        "exp": "V = V(cone) + V(hemisphere) = (1/3)πr²h + (2/3)πr³ = (1/3)π(1)(1) + (2/3)π(1) = π cm³."
      },
      {
        "q": "For a frequency distribution, if Mean = 28 and Median = 26, then using the empirical relationship, the Mode is:",
        "opts": [
          "22",
          "24",
          "27",
          "30"
        ],
        "ans": 0,
        "exp": "3 Median = Mode + 2 Mean ⇒ Mode = 3(26) − 2(28) = 78 − 56 = 22."
      },
      {
        "q": "In a grouped frequency distribution, the class with the highest frequency is 20–30 (frequency 18), preceding class frequency is 10, and succeeding class frequency is 12. The mode is:",
        "opts": [
          "24.5",
          "25.71",
          "26.25",
          "28.0"
        ],
        "ans": 1,
        "exp": "l = 20, h = 10, f₁ = 18, f₀ = 10, f₂ = 12. Mode = 20 + [(18 − 10)/(36 − 10 − 12)] × 10 = 20 + (8/14)×10 = 20 + 5.71 = 25.71."
      },
      {
        "q": "A fair die is thrown once. The probability of getting a prime number is:",
        "opts": [
          "1/6",
          "1/3",
          "1/2",
          "2/3"
        ],
        "ans": 2,
        "exp": "Prime numbers on a die are {2, 3, 5} (3 outcomes out of 6). Probability = 3/6 = 1/2."
      },
      {
        "q": "One card is drawn at random from a well-shuffled deck of 52 playing cards. The probability of getting a red face card is:",
        "opts": [
          "3/26",
          "3/13",
          "1/13",
          "1/26"
        ],
        "ans": 0,
        "exp": "Red face cards = J, Q, K of hearts and diamonds = 6 cards. Probability = 6/52 = 3/26."
      },
      {
        "q": "Assertion (A): If the probability of an event E is 0.37, then the probability of 'not E' is 0.63.\nReason (R): For any event E, P(E) + P(not E) = 1.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 0,
        "exp": "P(not E) = 1 − 0.37 = 0.63, directly from P(E) + P(not E) = 1."
      },
      {
        "q": "Assertion (A): The probability of an impossible event is 0 and that of a sure event is 1.\nReason (R): For any event E, 0 ≤ P(E) ≤ 1.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 1,
        "exp": "Both A and R are true, and while consistent, R states the general bounds rather than specifically defining why impossible = 0 and sure = 1."
      }
    ],
    "partB": [
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "Find the area of a quadrant of a circle whose circumference is 22 cm. (Take π = 22/7)",
        "orQ": "The length of the minute hand of a clock is 14 cm. Find the area swept by the minute hand in 5 minutes. (Take π = 22/7)",
        "markingPoints": "2πr = 22 ⇒ r = 7/2 cm (1m); Quadrant area = (1/4) × (22/7) × (7/2)² = 77/8 = 9.625 cm² (1m). OR: Angle in 5 min = 30° (½m); Area = (30/360) × (22/7) × 14 × 14 = 154/3 ≈ 51.33 cm² (1½m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "A bag contains 3 red balls and 5 black balls. A ball is drawn at random from the bag. What is the probability that the ball drawn is (i) red, (ii) not red?",
        "markingPoints": "Total balls = 8 (½m); (i) P(red) = 3/8 (¾m); (ii) P(not red) = 1 − 3/8 = 5/8 (¾m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "Find the class marks of the classes 10–25 and 25–40, and state the modal class for the data: [0–10: 4, 10–20: 9, 20–30: 15, 30–40: 7].",
        "markingPoints": "Class marks: (10 + 25)/2 = 17.5 and (25 + 40)/2 = 32.5 (1m); Modal class = 20–30 (highest frequency 15) (1m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "A chord of a circle of radius 10 cm subtends a right angle at the centre. Find the area of the corresponding minor segment. (Take π = 3.14)",
        "orQ": "A toy is in the form of a cone of radius 3.5 cm mounted on a hemisphere of the same radius. The total height of the toy is 15.5 cm. Find the total surface area of the toy. (Take π = 22/7)",
        "markingPoints": "Area of sector = (90/360) × 3.14 × 100 = 78.5 cm² (1m); Area of right Δ = (1/2) × 10 × 10 = 50 cm² (1m); Minor segment = 78.5 − 50 = 28.5 cm² (1m). OR: Cone height h = 15.5 − 3.5 = 12 cm; l = √(12² + 3.5²) = 12.5 cm (1m); TSA = πrl + 2πr² = πr(l + 2r) = (22/7)(3.5)(19.5) = 214.5 cm² (2m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "Two dice (one blue and one grey) are thrown at the same time. Find the probability that the sum of the two numbers appearing on top is: (i) 8, (ii) 13, (iii) less than or equal to 12.",
        "markingPoints": "Total outcomes = 36 (½m); (i) Sum 8: {(2,6),(3,5),(4,4),(5,3),(6,2)} ⇒ 5/36 (1m); (ii) Sum 13: impossible ⇒ 0 (¾m); (iii) Sum ≤ 12: sure event ⇒ 1 (¾m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer",
        "marks": 5,
        "q": "A medicine capsule is in the shape of a cylinder with two hemispheres stuck to each of its ends. The length of the entire capsule is 14 mm and the diameter of the capsule is 5 mm. Find its total surface area. (Take π = 22/7)",
        "orQ": "A tent is in the shape of a cylinder surmounted by a conical top. If the height and diameter of the cylindrical part are 2.1 m and 4 m respectively, and the slant height of the top is 2.8 m, find the area of the canvas used for making the tent. Also find the cost of the canvas at ₹500 per m². (Take π = 22/7)",
        "markingPoints": "Radius r = 2.5 mm (1m); cylindrical length h = 14 − 2(2.5) = 9 mm (1m); TSA = 2πrh + 4πr² = 2πr(h + 2r) = 2 × (22/7) × 2.5 × 14 = 220 mm² (3m). OR: r = 2 m; Canvas area = 2πrh + πrl = πr(2h + l) = (22/7)(2)(4.2 + 2.8) = 44 m² (3m); Cost = 44 × 500 = ₹22,000 (2m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer",
        "marks": 5,
        "q": "Find the mean and median of the following grouped frequency distribution of marks scored by 50 students:\nMarks: 0–10 (5), 10–20 (8), 20–30 (15), 30–40 (12), 40–50 (10).",
        "orQ": "The median of the following distribution is 28.5 and total frequency N = 60. Find the missing frequencies x and y:\nClass: 0–10 (5), 10–20 (x), 20–30 (20), 30–40 (15), 40–50 (y), 50–60 (5).",
        "markingPoints": "Midpoints xᵢ: 5, 15, 25, 35, 45; Σfᵢxᵢ = 25 + 120 + 375 + 420 + 450 = 1390 ⇒ Mean = 1390/50 = 27.8 (2½m). Cumulative freq: 5, 13, 28, 40, 50; N/2 = 25 ⇒ median class 20–30; Median = 20 + [(25 − 13)/15] × 10 = 20 + 8 = 28 (2½m). OR: x + y = 15 (1m); 28.5 = 20 + [(30 − 5 − x)/20]×10 ⇒ 8.5 = (25 − x)/2 ⇒ x = 8, y = 7 (4m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 1: A wooden decorative pen-stand is made from a cuboidal block of dimensions 15 cm × 10 cm × 3.5 cm. Four identical conical depressions are carved out to hold pens; each cone has radius 0.5 cm and depth 1.4 cm. (Take π = 22/7)",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "Find the volume of the original cuboidal block of wood."
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "Write the formula for the volume of one conical depression."
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "Calculate the total volume of wood removed by the 4 conical depressions and find the remaining volume of wood in the pen-stand.",
            "orQ": "If a spherical marble of radius 0.5 cm is placed in one hole, find the volume of the marble (leave in terms of π)."
          }
        ],
        "markingPoints": "(i) 15 × 10 × 3.5 = 525 cm³ (1m). (ii) V = (1/3)πr²h (1m). (iii) 4 × (1/3) × (22/7) × 0.25 × 1.4 = 4.4/3 ≈ 1.47 cm³; Remaining = 525 − 1.47 = 523.53 cm³ (2m). OR: (4/3)π(0.5)³ = π/6 cm³ (2m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 2: A box contains 90 discs numbered from 1 to 90. One disc is drawn at random from the box during a school quiz game.",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "Find the probability that the disc bears a two-digit number."
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "Find the probability that the disc bears a perfect square number."
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "Find the probability that the disc bears a number divisible by 5.",
            "orQ": "Find the probability that the disc bears a number divisible by both 2 and 3."
          }
        ],
        "markingPoints": "(i) Two-digit numbers 10 to 90 = 81 ⇒ 81/90 = 9/10 (1m). (ii) Perfect squares {1,4,9,16,25,36,49,64,81} = 9 ⇒ 9/90 = 1/10 (1m). (iii) Multiples of 5 = 90/5 = 18 ⇒ 18/90 = 1/5 (2m). OR: Multiples of 6 = 90/6 = 15 ⇒ 15/90 = 1/6 (2m)."
      }
    ]
  },
  "T8": {
    "partA": [
      {
        "q": "An object is placed at the centre of curvature (C) of a concave mirror. The image formed is:",
        "opts": [
          "Virtual, erect, and magnified",
          "Real, inverted, and of the same size at C",
          "Real, inverted, and diminished between F and C",
          "Real, inverted, and enlarged beyond C"
        ],
        "ans": 1,
        "exp": "When an object is at C of a concave mirror, a real, inverted image of the exact same size is formed at C."
      },
      {
        "q": "The power of a convex lens of focal length 25 cm is:",
        "opts": [
          "+0.04 D",
          "−4.0 D",
          "+4.0 D",
          "+2.5 D"
        ],
        "ans": 2,
        "exp": "f = +25 cm = +0.25 m. Power P = 1/f = 1/0.25 = +4.0 D."
      },
      {
        "q": "A person cannot see distant objects clearly, though near objects are clear. This defect of vision and its correcting lens are:",
        "opts": [
          "Hypermetropia; convex lens",
          "Myopia; concave lens",
          "Myopia; convex lens",
          "Presbyopia; plane glass"
        ],
        "ans": 1,
        "exp": "In myopia (near-sightedness), distant objects focus in front of the retina; a diverging (concave) lens corrects it."
      },
      {
        "q": "Which phenomenon of light is responsible for the blue colour of the clear sky?",
        "opts": [
          "Reflection of light",
          "Refraction of light",
          "Scattering of light",
          "Dispersion of light"
        ],
        "ans": 2,
        "exp": "Fine air molecules scatter shorter wavelengths (blue light) much more strongly than longer wavelengths (red light)."
      },
      {
        "q": "Three resistors of 2 Ω, 3 Ω, and 6 Ω are connected in parallel. Their equivalent resistance is:",
        "opts": [
          "1 Ω",
          "2 Ω",
          "6 Ω",
          "11 Ω"
        ],
        "ans": 0,
        "exp": "1/R = 1/2 + 1/3 + 1/6 = (3 + 2 + 1)/6 = 6/6 = 1 ⇒ R = 1 Ω."
      },
      {
        "q": "An electric bulb is rated 220 V and 100 W. When operated on 110 V, the power consumed will be:",
        "opts": [
          "100 W",
          "75 W",
          "50 W",
          "25 W"
        ],
        "ans": 3,
        "exp": "R = V²/P = 220²/100 = 484 Ω. At 110 V, P' = 110²/484 = 12100/484 = 25 W."
      },
      {
        "q": "The magnetic field inside a long straight current-carrying solenoid is:",
        "opts": [
          "Zero at all points",
          "Decreases as we move towards its centre",
          "Increases as we move towards its ends",
          "The same (uniform) at all points inside"
        ],
        "ans": 3,
        "exp": "Magnetic field lines inside a long solenoid are parallel straight lines, indicating a uniform magnetic field."
      },
      {
        "q": "In Indian domestic electric circuits, the potential difference between the live wire and the neutral wire is:",
        "opts": [
          "110 V",
          "220 V",
          "440 V",
          "50 V"
        ],
        "ans": 1,
        "exp": "Indian domestic AC supply has a potential difference of 220 V between live (red/brown) and neutral (black/blue) wires at 50 Hz."
      },
      {
        "q": "Assertion (A): Alloys such as nichrome are commonly used in electrical heating devices like toasters and electric irons.\nReason (R): Alloys have higher resistivity than their constituent pure metals and do not oxidise (burn) readily at high temperatures.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 0,
        "exp": "High resistivity produces large heat (H = I²Rt) and oxidation resistance prevents melting/burning. R correctly explains A."
      },
      {
        "q": "Assertion (A): Two magnetic field lines never intersect each other.\nReason (R): If two field lines intersected, a compass needle placed at the point of intersection would point in two directions simultaneously, which is impossible.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 0,
        "exp": "Magnetic field has a unique direction at any point, so field lines never cross. Both A and R are true and R explains A."
      }
    ],
    "partB": [
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "The refractive index of diamond is 2.42. What is the meaning of this statement? Calculate the speed of light in a medium of refractive index 1.5 (given c = 3 × 10⁸ m/s).",
        "orQ": "Why do we prefer a convex mirror as a rear-view mirror in vehicles? Give two reasons.",
        "markingPoints": "Ratio of speed of light in vacuum to speed of light in diamond is 2.42 (1m); v = c/n = (3 × 10⁸)/1.5 = 2 × 10⁸ m/s (1m). OR: Always forms an erect (though diminished) image (1m); curved outwards giving a wider field of view (1m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "Why do stars twinkle while planets do not?",
        "markingPoints": "Stars are point-sized distant sources; changing refractive index of Earth's atmosphere causes apparent position and brightness to fluctuate (1m). Planets are much closer and act as extended collections of many point sources whose average variations cancel out (1m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "State Fleming's Left-Hand Rule. What does this rule help us determine?",
        "markingPoints": "Stretch thumb, forefinger, and middle finger of left hand mutually perpendicular: forefinger = magnetic field, middle finger = current, thumb = direction of force/motion on conductor (1½m); determines direction of force on a current-carrying conductor in a magnetic field (½m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "An object 4 cm in height is placed 25 cm in front of a concave mirror of focal length 15 cm. Find the position, nature, and size of the image formed.",
        "orQ": "A concave lens has a focal length of 15 cm. At what distance should an object be placed from the lens so that it forms an image at 10 cm from the lens? Also find the magnification produced.",
        "markingPoints": "u = −25 cm, f = −15 cm; 1/v = 1/f − 1/u = −1/15 + 1/25 = −2/75 ⇒ v = −37.5 cm (in front of mirror, real & inverted) (2m); h' = −(v/u)×h = −(−37.5/−25)×4 = −6 cm (enlarged) (1m). OR: f = −15 cm, v = −10 cm; 1/u = 1/v − 1/f = −1/10 + 1/15 = −1/30 ⇒ u = −30 cm (2m); m = v/u = (−10)/(−30) = +1/3 (1m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "State Ohm's Law. List three factors on which the resistance of a uniform cylindrical metallic conductor depends, writing the relation R = ρl/A.",
        "markingPoints": "At constant temperature, V ∝ I or V = IR (1m); depends on: (1) length l (R ∝ l), (2) area of cross-section A (R ∝ 1/A), (3) nature of material (resistivity ρ) and temperature; R = ρl/A (2m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer",
        "marks": 5,
        "q": "(a) Draw ray-diagram descriptions and state the image characteristics for a convex lens when the object is placed: (i) between F₁ and 2F₁, (ii) between optical centre O and F₁. (b) Two lenses of power +3.5 D and −1.5 D are placed in contact. Find the net power and focal length of the combination.",
        "orQ": "(a) What is hypermetropia? State its two causes. (b) The near point of a hypermetropic eye is 1 m. Calculate the focal length and power of the lens required to read a book kept at 25 cm.",
        "markingPoints": "(a)(i) Beyond 2F₂, real, inverted, enlarged (1½m); (ii) Same side as object, virtual, erect, enlarged (1½m). (b) P = 3.5 − 1.5 = +2.0 D (1m); f = 1/2 = +0.5 m = +50 cm (convex) (1m). OR: (a) Far-sightedness; causes: focal length of eye lens too long or eyeball too small (2m). (b) u = −25 cm, v = −100 cm; 1/f = −1/100 + 1/25 = 3/100 ⇒ f = +33.33 cm = +1/3 m; P = +3.0 D (3m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer",
        "marks": 5,
        "q": "(a) Derive the expression for equivalent resistance when three resistors R₁, R₂, R₃ are connected in parallel. (b) An electric heater of 1500 W is used for 2 hours daily. Calculate the electrical energy consumed in 30 days in kWh and the cost at ₹6 per unit.",
        "orQ": "(a) Explain the function of an electric fuse and an earth wire in domestic circuits. (b) Differentiate between overloading and short-circuiting. Why are domestic appliances connected in parallel instead of series?",
        "markingPoints": "(a) Same V across each branch; I = I₁ + I₂ + I₃ ⇒ V/Rₚ = V/R₁ + V/R₂ + V/R₃ ⇒ 1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃ (2½m). (b) P = 1.5 kW, t = 2 × 30 = 60 h; E = 1.5 × 60 = 90 kWh (1½m); Cost = 90 × 6 = ₹540 (1m). OR: (a) Fuse melts on excess current to prevent fire; earth wire gives low-resistance path to ground for leaked current (2m). (b) Overloading = too many high-power devices on one socket; short-circuit = live touches neutral directly (1½m); parallel gives full 220 V and independent switches (1½m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 1: A student passes a narrow beam of white sunlight through a triangular glass prism in a darkened room and obtains a band of seven colours on a white screen placed behind the prism.",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "Name the phenomenon observed and the band of seven colours formed on the screen."
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "Which colour bends the least and which bends the most while passing through the prism?"
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "How did Isaac Newton show using a second identical prism that white light is made of seven colours?",
            "orQ": "Name the three optical phenomena involved in the formation of a natural rainbow in the sky."
          }
        ],
        "markingPoints": "(i) Dispersion of light; spectrum (VIBGYOR) (1m). (ii) Red bends the least; Violet bends the most (1m). (iii) Placed an inverted identical prism behind the first; all seven colours recombined to emerge as white light (2m). OR: Refraction, dispersion, and internal reflection of sunlight by water droplets (2m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 2: A thick straight copper wire is passed vertically through the centre of a horizontal cardboard sheet sprinkled with iron filings. When a steady DC current is passed downwards through the wire and the board is tapped gently, the filings arrange themselves in concentric circles.",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "What do the concentric circles of iron filings represent?"
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "Name the rule used to find the direction of the magnetic field around a straight current-carrying conductor."
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "State two ways to increase the strength of the magnetic field at a given distance from the wire.",
            "orQ": "How does the direction of the magnetic field change if the direction of current in the wire is reversed?"
          }
        ],
        "markingPoints": "(i) Magnetic field lines around the straight conductor (1m). (ii) Right-Hand Thumb Rule (1m). (iii) Increase the magnitude of current through the wire; move closer to the wire (since B ∝ I and B ∝ 1/r) (2m). OR: Reversing current reverses the direction of magnetic field lines (from clockwise to anticlockwise) (2m)."
      }
    ]
  },
  "T9": {
    "partA": [
      {
        "q": "Which ethnic community forms the majority in Sri Lanka, making up about 74% of the population?",
        "opts": [
          "Sri Lankan Tamils",
          "Indian Tamils",
          "Sinhala-speakers",
          "French-speakers"
        ],
        "ans": 2,
        "exp": "Sinhala-speakers make up 74% of Sri Lanka's population, while Tamil-speakers make up 18%."
      },
      {
        "q": "Power shared among different organs of government—the legislature, executive, and judiciary—is known as:",
        "opts": [
          "Vertical division of power",
          "Horizontal distribution of power",
          "Community government",
          "Coalition government"
        ],
        "ans": 1,
        "exp": "Horizontal distribution places legislature, executive, and judiciary at the same level to create a system of checks and balances."
      },
      {
        "q": "In the Indian Constitution, subjects like Education, Forests, Trade Unions, Marriage, and Adoption are included in the:",
        "opts": [
          "Union List",
          "State List",
          "Concurrent List",
          "Residuary List"
        ],
        "ans": 2,
        "exp": "Both Union and State governments can make laws on Concurrent List subjects; in case of conflict, Union law prevails."
      },
      {
        "q": "Which constitutional amendment of 1992 made local self-government (Panchayati Raj and Municipalities) more powerful and effective in India?",
        "opts": [
          "42nd Amendment",
          "44th Amendment",
          "73rd and 74th Amendments",
          "86th Amendment"
        ],
        "ans": 2,
        "exp": "The 73rd and 74th Constitutional Amendments (1992) mandated regular local elections, reservation for SC/ST/OBC and at least one-third seats for women, and State Election Commissions."
      },
      {
        "q": "Which of the following is a feature of a secular state like India?",
        "opts": [
          "The state gives special status to the majority religion",
          "There is no official religion for the Indian state",
          "Citizens cannot practise or propagate their religion",
          "Religious discrimination is permitted in government jobs"
        ],
        "ans": 1,
        "exp": "India has no official state religion, guarantees freedom to profess, practise, and propagate any religion, and prohibits discrimination on religious grounds."
      },
      {
        "q": "Which of the following is NOT one of the three main components of a political party?",
        "opts": [
          "The leaders",
          "The active members",
          "The followers",
          "The Supreme Court judges"
        ],
        "ans": 3,
        "exp": "A political party has three components: the leaders, the active members, and the followers. Judges are part of the independent judiciary."
      },
      {
        "q": "The Election Commission of India recognises a party as a 'National Party' if it secures at least 6% of total votes in Lok Sabha elections or Assembly elections in four states and wins at least how many seats in the Lok Sabha?",
        "opts": [
          "2 seats",
          "4 seats",
          "6 seats",
          "10 seats"
        ],
        "ans": 1,
        "exp": "A National Party must win at least 6% of valid votes in Lok Sabha or Assembly elections in 4 states AND win at least 4 seats in the Lok Sabha."
      },
      {
        "q": "Which of the following is the most basic and expected political outcome of democracy?",
        "opts": [
          "Elimination of all economic inequalities overnight",
          "An accountable, responsive, and legitimate government",
          "Rule by a single political party without opposition",
          "Absence of any social differences in society"
        ],
        "ans": 1,
        "exp": "Democracy produces an accountable, responsive, and legitimate government because citizens choose and can change their rulers through free and fair elections."
      },
      {
        "q": "Assertion (A): Belgium successfully avoided a civil war between its Dutch-speaking and French-speaking communities.\nReason (R): Belgian leaders amended their constitution four times between 1970 and 1993 to share power equally and respect the feelings of all communities.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 0,
        "exp": "Belgium's innovative accommodation model (equal ministers in central govt, state powers, Brussels separate govt, community govt) prevented conflict."
      },
      {
        "q": "Assertion (A): Democracies are better at accommodating social diversity than non-democratic regimes.\nReason (R): In a democracy, majority rule means rule by a single religious or linguistic community permanently.",
        "opts": [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        "ans": 2,
        "exp": "A is true, but R is false — in a democracy, majority rule means different persons and groups can form a majority in different decisions, not permanent rule by one community."
      }
    ],
    "partB": [
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "State one prudential reason and one moral reason for power-sharing in a democracy.",
        "orQ": "Distinguish between 'coming together' federations and 'holding together' federations with one example of each.",
        "markingPoints": "Prudential: reduces possibility of conflict between social groups and ensures political stability (1m). Moral: power-sharing is the very spirit of democracy; people have a right to be consulted (1m). OR: Coming together (independent states pool sovereignty, e.g., USA/Switzerland/Australia, 1m); Holding together (large country divides power between centre and states, e.g., India/Belgium/Spain, 1m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "Mention any two ways in which women still face disadvantage or discrimination in India.",
        "markingPoints": "Lower literacy rate compared to men; low representation in Parliament/State Assemblies; unpaid domestic work and lower wages for equal work; declining child sex ratio in some regions (any two, 2m)."
      },
      {
        "section": "B",
        "sectionTitle": "Section B — Very Short Answer",
        "marks": 2,
        "q": "Why is a multi-party system well suited for a country like India?",
        "markingPoints": "India's vast social and geographical diversity cannot be represented by just two parties (1m); a multi-party system allows a variety of regional and social interests to enjoy political representation (1m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "Explain any three key features of federalism.",
        "orQ": "How has India's language policy strengthened the spirit of federalism? Explain in three points.",
        "markingPoints": "Two or more tiers of government; each tier has its own jurisdiction specified in the Constitution; fundamental provisions cannot be changed unilaterally; independent courts interpret the Constitution; financial autonomy via specified revenue sources (any three, 3 × 1m). OR: No single language declared 'national language'; 22 Scheduled Languages recognised; flexible policy continuing English alongside Hindi prevented linguistic conflict (3 × 1m)."
      },
      {
        "section": "C",
        "sectionTitle": "Section C — Short Answer",
        "marks": 3,
        "q": "Describe any three major functions performed by political parties in a democracy.",
        "markingPoints": "Contest elections; put forward policies and programmes; make laws in legislatures; form and run governments; play the role of opposition; shape public opinion; provide access to government machinery (any three, 3 × 1m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer",
        "marks": 5,
        "q": "Explain the four major challenges faced by political parties in India today, and suggest two effective reforms to strengthen them.",
        "orQ": "How does democracy stand much superior to any other form of government in promoting dignity and freedom of the individual? Explain with examples of women and disadvantaged castes in India.",
        "markingPoints": "Challenges: (1) Lack of internal democracy, (2) Dynastic succession, (3) Growing role of money and muscle power, (4) Lack of meaningful choice to voters (4 × ¾m = 3m). Reforms: anti-defection law, mandatory asset/criminal affidavit, internal elections & IT returns, state funding or quota for women candidates (2 × 1m = 2m). OR: Recognition of equal dignity as principle of democracy (1m); long struggles by women made equal treatment a legal and moral norm (2m); democracy strengthened claims of disadvantaged/discriminated castes for equal status and opportunity (2m)."
      },
      {
        "section": "D",
        "sectionTitle": "Section D — Long Answer (Full Map Work — History + Geography)",
        "marks": 5,
        "q": "Identify the state/location and significance of each of the following five CBSE Board Map Work items (1 Mark each):\n(a) Nagpur (History — INC Session)\n(b) Bhakra Nangal Dam (Geography — Water Resources)\n(c) Bokaro Iron & Steel Plant (Geography — Manufacturing)\n(d) Kandla (Deendayal) Major Sea Port (Geography — Lifelines)\n(e) Bengaluru Software Technology Park (Geography — Manufacturing)",
        "orQ": "Identify the state/location and significance of each of the following five CBSE Board Map Work items (1 Mark each):\n(a) Kheda (History — Satyagraha)\n(b) Hirakud Dam (Geography — Water Resources)\n(c) Tarapur Nuclear Power Plant (Geography — Minerals & Energy)\n(d) Paradip Major Sea Port (Geography — Lifelines)\n(e) Raja Sansi – Sri Guru Ram Das Ji International Airport (Geography — Lifelines)",
        "markingPoints": "(a) Maharashtra — Dec 1920 INC session adopting Non-Cooperation (1m); (b) Himachal Pradesh/Punjab border on Satluj river (1m); (c) Jharkhand — major public-sector steel plant (1m); (d) Gujarat — first tidal port developed after Independence (1m); (e) Karnataka — India's leading IT/Software hub (1m). OR: (a) Gujarat — 1917 peasant Satyagraha (1m); (b) Odisha on Mahanadi river (1m); (c) Maharashtra — nuclear power station (1m); (d) Odisha — iron ore export port (1m); (e) Amritsar, Punjab (1m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 1: In 1956, an Act was passed in Sri Lanka to recognise Sinhala as the only official language, disregarding Tamil. Governments followed preferential policies favouring Sinhala applicants for university positions and government jobs, and a new constitution stipulated that the state shall protect and foster Buddhism.",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "What term is used for the belief that the majority community should be able to rule a country in whichever way it wants?"
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "How did these policies make Sri Lankan Tamils feel?"
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "Mention two demands raised by Sri Lankan Tamil political organisations in the 1980s, and state what this conflict eventually led to.",
            "orQ": "Contrast Sri Lanka's approach with Belgium's approach to linguistic diversity in two points."
          }
        ],
        "markingPoints": "(i) Majoritarianism (1m). (ii) Alienated — felt that constitution and government denied them equal political rights and discriminated against them (1m). (iii) Demanded recognition of Tamil as official language, regional autonomy, and later an independent Tamil Eelam; led to a long civil war (2m). OR: Belgium respected diversity and shared power constitutionally, preserving unity; Sri Lanka imposed majority dominance, causing civil war (2m)."
      },
      {
        "section": "E",
        "sectionTitle": "Section E — Case-Based Study",
        "marks": 4,
        "caseText": "Case Study 2: After the 1992 constitutional amendments, India created the world's largest experiment in local democracy, with over 36 lakh elected representatives in panchayats and municipalities across the country, including at least one-third seats reserved for women.",
        "parts": [
          {
            "label": "(i)",
            "marks": 1,
            "q": "What is the transfer of power from Central and State governments to local government called?"
          },
          {
            "label": "(ii)",
            "marks": 1,
            "q": "Who supervises the work of the Gram Panchayat in a village?"
          },
          {
            "label": "(iii)",
            "marks": 2,
            "q": "State any two major steps taken in 1992 to make the third tier of democracy more powerful.",
            "orQ": "Mention two practical difficulties still faced by local governments in India today."
          }
        ],
        "markingPoints": "(i) Decentralisation (1m). (ii) The Gram Sabha (all adult voters of the village) (1m). (iii) Constitutionally mandatory regular elections; independent State Election Commission; reservation for SC/ST/OBC and 1/3rd for women; states required to share powers and revenue (any two, 2m). OR: Gram Sabhas not held regularly; many state governments have not transferred significant powers or adequate financial resources (2m)."
      }
    ]
  }
};
})(window);
