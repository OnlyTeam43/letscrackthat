/* ==========================================================
   Let's Crack That — Class 10th, 12th (CBSE & MP Board) & JEE Main
   15 ebooks: Class 10 (3 CBSE + 3 MP), Class 12 (3 CBSE + 3 MP), JEE (3)
   All priced at ₹100, ₹199, ₹300
   ========================================================== */

const EBOOKS = [
  // ========== CLASS 10TH · CBSE ENGLISH MEDIUM ==========
  {
    id: '10th-cbse-maths',
    track: 'class10',
    board: 'CBSE English',
    boardLabel: 'CBSE · English',
    boardClass: 'medium-cbse',
    title: 'Class 10 Mathematics — CBSE 2027',
    coverTitle: 'Class 10 Mathematics',
    subtitle: 'Important theorems, formulas & board questions.',
    author: 'CBSE English Medium',
    category: 'Class 10th · CBSE',
    tier: 'Quick Revision',
    badge: '₹100',
    pages: 92,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 1240,
    priceINR: 100,
    wasINR: 199,
    rawCover: true,
    coverClass: 'cover-raw',
    image: 'assets/cover-10th-cbse-maths.jpg',
    summary: 'Don’t study everything — study what matters. High-weightage CBSE 2027 Maths chapters, proofs, and exam formulas.',
    toc: [
      '01. Quadratic Equations & Nature of Roots',
      '02. Triangles: BPT & Similarity Proofs',
      '03. Circles & Tangent Theorems',
      '04. Trigonometry Standard Values & Identities',
      '05. Surface Areas & Volumes Formulas',
      '06. Exam-Morning Cheat Sheet'
    ],
    excerptTitle: 'Circle Theorem — Equal tangents from an external point',
    excerpt: [
      'Draw radii to both points of contact and connect the center O to the external point P. Both triangles are congruent by RHS, instantly proving tangent lengths PA = PB.',
      'This single 6-line proof appears repeatedly in 3-mark CBSE Board sections.'
    ],
    callout: '∠OAP = ∠OBP = 90°  →  △OAP ≅ △OBP (RHS)  →  PA = PB',
    drillQ: 'If two tangents from P to a circle with center O meet at 80°, what is ∠POA?',
    drillA: '50°! ∠AOB = 180° − 80° = 100°, and OP bisects ∠AOB symmetrically, giving ∠POA = 50°.'
  },
  {
    id: '10th-cbse-science',
    track: 'class10',
    board: 'CBSE English',
    boardLabel: 'CBSE · English',
    boardClass: 'medium-cbse',
    title: 'Class 10 Science NCERT Visual Guide',
    coverTitle: '10th Science Visual Guide',
    subtitle: 'Physics ray diagrams, Chemistry equations & Bio maps.',
    author: 'CBSE English Medium',
    category: 'Class 10th · CBSE',
    tier: 'Concept Guide',
    badge: 'Popular',
    pages: 172,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 980,
    priceINR: 199,
    wasINR: 349,
    rawCover: false,
    coverClass: 'cover-chemistry cover-tint-navy',
    image: 'assets/cover-chemistry.jpg',
    summary: 'Step-by-step solved numericals, balanced equations, and clean labeled Bio diagrams aligned with NCERT 2027.',
    toc: [
      '01. Chemical Reactions & Balanced Equations',
      '02. Acids, Bases, Salts & pH Scale',
      '03. Life Processes Labeled Diagrams',
      '04. Light: Mirror & Lens Ray Rules',
      '05. Electricity & Magnetic Effects',
      '06. Competency & Case-Study Drills'
    ],
    excerptTitle: 'Light — Sign convention for spherical mirrors',
    excerpt: [
      'Place the mirror pole at origin (0,0) with light entering from the left. Every distance opposite the light is negative, so object distance u is always negative.',
      'Above the principal axis is positive and inverted real images are negative.'
    ],
    callout: '1/f = 1/v + 1/u   |   m = h\'/h = −v/u   (Concave f < 0, Convex f > 0)',
    drillQ: 'Where must an object stand before a concave mirror to produce a virtual, erect, magnified image?',
    drillA: 'Between the Pole (P) and Principal Focus (F).'
  },
  {
    id: '10th-cbse-mastery',
    track: 'class10',
    board: 'CBSE English',
    boardLabel: 'CBSE · English',
    boardClass: 'medium-cbse',
    title: 'Class 10 All-Subject Board Mastery',
    coverTitle: '10th CBSE Mastery Pack',
    subtitle: 'Maths + Science + SST + 5-yr solved CBSE PYQs.',
    author: 'CBSE English Medium',
    category: 'Class 10th · CBSE',
    tier: 'Complete + PYQs',
    badge: 'Complete',
    pages: 292,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 1094,
    priceINR: 300,
    wasINR: 499,
    rawCover: false,
    coverClass: 'cover-systems',
    image: 'assets/cover-systems.svg',
    summary: 'Full CBSE English Medium pack with marking-scheme solutions, SST timelines, and 5 years of solved board papers.',
    toc: [
      '01. Maths Important 3 & 5-Mark Proofs',
      '02. Science Assertion-Reason Drills',
      '03. History & Civics Visual Timelines',
      '04. Geography Map-Pointing Guide',
      '05. English Writing Formats Checklist',
      '06. 5-Year Solved CBSE PYQ Sets'
    ],
    excerptTitle: 'Exam Strategy — Full marks in Assertion-Reason',
    excerpt: [
      'Verify Statement A and Statement R independently as True or False before reading options. Only when both are True, test whether R directly explains why A occurs.'
    ],
    callout: 'Verify A  →  Verify R  →  Test "A happened because R"',
    drillQ: 'What earns step marks in a 3-mark numerical even if the final value slips?',
    drillA: 'Given data with SI units, the exact governing formula, and clean substitution steps.'
  },

  // ========== CLASS 10TH · MP BOARD HINDI MEDIUM ==========
  {
    id: '10th-mp-maths',
    track: 'class10',
    board: 'MP Board Hindi',
    boardLabel: 'MP बोर्ड · हिन्दी',
    boardClass: 'medium-mp',
    title: 'कक्षा 10 गणित — MP बोर्ड संस्करण 2027',
    coverTitle: 'कक्षा 10 गणित',
    subtitle: 'सब कुछ मत पढ़ो। जो ज़रूरी है वही पढ़ो।',
    author: 'MP बोर्ड · हिन्दी माध्यम',
    category: 'Class 10th · MP बोर्ड',
    tier: 'त्वरित रिवीज़न',
    badge: '₹100',
    pages: 92,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 865,
    priceINR: 100,
    wasINR: 199,
    rawCover: true,
    coverClass: 'cover-raw',
    image: 'assets/cover-10th-mp-maths.jpg',
    summary: 'MP बोर्ड 2027 ब्लूप्रिंट आधारित महत्वपूर्ण प्रमेय, सूत्र और हल किए गए प्रश्न — सरल हिन्दी माध्यम में।',
    toc: [
      '01. वास्तविक संख्याएँ एवं बहुपद',
      '02. द्विघात समीकरण व विविक्तकर सूत्र',
      '03. त्रिभुज: थेल्स प्रमेय (BPT)',
      '04. त्रिकोणमिति सर्वसमिकाएँ एवं सारणी',
      '05. पृष्ठीय क्षेत्रफल व आयतन',
      '06. परीक्षा की सुबह का सूत्र पत्रक'
    ],
    excerptTitle: 'अध्याय 8 — त्रिकोणमिति मान सारणी याद करने की ट्रिक',
    excerpt: [
      '0°, 30°, 45°, 60°, 90° के नीचे 0, 1, 2, 3, 4 लिखें, हर संख्या को 4 से भाग दें और वर्गमूल लें — sin θ की पूरी पंक्ति सेकंडों में तैयार हो जाएगी।',
      'उसी पंक्ति को उल्टा लिखने पर cos θ और sin/cos से tan θ तुरंत मिल जाता है।'
    ],
    callout: 'sin²θ + cos²θ = 1   |   1 + tan²θ = sec²θ   |   D = b² − 4ac',
    drillQ: 'यदि द्विघात समीकरण का विविक्तकर D = 0 हो, तो मूल कैसे होते हैं?',
    drillA: 'दो बराबर वास्तविक मूल! दोनों मूल x = −b / 2a होते हैं।'
  },
  {
    id: '10th-mp-science',
    track: 'class10',
    board: 'MP Board Hindi',
    boardLabel: 'MP बोर्ड · हिन्दी',
    boardClass: 'medium-mp',
    title: 'कक्षा 10 विज्ञान — विज़ुअल नोट्स व चित्र',
    coverTitle: 'कक्षा 10 विज्ञान गाइड',
    subtitle: 'भौतिकी, रसायन एवं जीवविज्ञान — सरल हिन्दी में।',
    author: 'MP बोर्ड · हिन्दी माध्यम',
    category: 'Class 10th · MP बोर्ड',
    tier: 'कॉन्सेप्ट गाइड',
    badge: 'लोकप्रिय',
    pages: 170,
    formats: ['PDF', 'EPUB'],
    rating: 4.8,
    reviews: 734,
    priceINR: 199,
    wasINR: 349,
    rawCover: false,
    coverClass: 'cover-chemistry cover-tint-amber',
    image: 'assets/cover-chemistry.jpg',
    summary: 'सभी किरण आरेख, संतुलित रासायनिक समीकरण और नामांकित जीवविज्ञान चित्र — MP बोर्ड के अनुसार।',
    toc: [
      '01. रासायनिक अभिक्रियाएँ एवं समीकरण',
      '02. अम्ल, क्षारक एवं लवण',
      '03. जैव प्रक्रम नामांकित चित्र',
      '04. प्रकाश: दर्पण व लेंस किरण आरेख',
      '05. विद्युत व चुंबकीय प्रभाव',
      '06. महत्वपूर्ण वस्तुनिष्ठ प्रश्न'
    ],
    excerptTitle: 'अध्याय 10 — गोलीय दर्पण की चिन्ह परिपाटी',
    excerpt: [
      'ध्रुव को मूल बिंदु मानें। प्रकाश बाईं ओर से आता है, इसलिए वस्तु की दूरी (u) हमेशा ऋणात्मक ली जाती है।'
    ],
    callout: '1/f = 1/v + 1/u   |   आवर्धन m = h\'/h = −v/u',
    drillQ: 'अवतल दर्पण से आभासी, सीधा व बड़ा प्रतिबिंब बनने के लिए वस्तु कहाँ रखें?',
    drillA: 'ध्रुव (P) और मुख्य फोकस (F) के बीच।'
  },
  {
    id: '10th-mp-mastery',
    track: 'class10',
    board: 'MP Board Hindi',
    boardLabel: 'MP बोर्ड · हिन्दी',
    boardClass: 'medium-mp',
    title: 'कक्षा 10 सम्पूर्ण बोर्ड मास्टरी पैक',
    coverTitle: '10वीं सम्पूर्ण पैक',
    subtitle: 'गणित + विज्ञान + सामाजिक विज्ञान + 5 वर्ष के PYQ।',
    author: 'MP बोर्ड · हिन्दी माध्यम',
    category: 'Class 10th · MP बोर्ड',
    tier: 'सम्पूर्ण + PYQ',
    badge: 'सम्पूर्ण',
    pages: 290,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 812,
    priceINR: 300,
    wasINR: 499,
    rawCover: false,
    coverClass: 'cover-focus',
    image: 'assets/cover-focus.jpg',
    summary: '90%+ अंकों के लिए ब्लूप्रिंट अनुसार पूर्ण पैक — वस्तुनिष्ठ, दीर्घ उत्तरीय व पिछले 5 वर्षों के हल प्रश्नपत्र।',
    toc: [
      '01. गणित सम्पूर्ण हल प्रश्न',
      '02. विज्ञान महत्वपूर्ण चित्र व नियम',
      '03. सामाजिक विज्ञान टाइमलाइन नोट्स',
      '04. मानचित्र अभ्यास शीट',
      '05. हिन्दी व्याकरण व निबंध प्रारूप',
      '06. 5 वर्षों के हल प्रश्नपत्र (PYQs)'
    ],
    excerptTitle: 'बोर्ड परीक्षा में पूर्ण अंक लाने की रणनीति',
    excerpt: [
      'प्रत्येक संख्यात्मक उत्तर में पहले "दिया है", फिर मुख्य सूत्र, और अंत में मात्रक (SI Unit) लिखने से पूरे स्टेप मार्क्स पक्के होते हैं।'
    ],
    callout: 'दिया है  →  सूत्र  →  गणना  →  SI मात्रक सहित उत्तर',
    drillQ: 'ओम का नियम क्या कहता है?',
    drillA: 'स्थिर ताप पर किसी चालक के सिरों के बीच विभवांतर (V), उसमें बहने वाली धारा (I) के समानुपाती होता है (V = IR)।'
  },

  // ========== CLASS 12TH · CBSE ENGLISH MEDIUM ==========
  {
    id: '12th-cbse-physics',
    track: 'class12',
    board: 'CBSE English',
    boardLabel: 'CBSE · English',
    boardClass: 'medium-cbse',
    title: 'Class 12 Physics Derivations — CBSE',
    coverTitle: '12th Physics Derivations',
    subtitle: 'All 42 NCERT board derivations on clean 1–2 page spreads.',
    author: 'CBSE English Medium',
    category: 'Class 12th · CBSE',
    tier: 'Quick Revision',
    badge: '₹100',
    pages: 96,
    formats: ['PDF', 'EPUB'],
    rating: 4.8,
    reviews: 1024,
    priceINR: 100,
    wasINR: 199,
    rawCover: false,
    coverClass: 'cover-systems',
    image: 'assets/cover-systems.svg',
    summary: 'Crisp step-by-step derivations for Electrostatics, Magnetism, Ray/Wave Optics, and Semiconductors.',
    toc: [
      '01. Gauss Law & Electric Field Proofs',
      '02. Capacitance & Drift Velocity',
      '03. Biot-Savart & Ampere Law',
      '04. LCR Resonance & Transformer',
      '05. Lens Maker & YDSE Fringe Width',
      '06. Bohr Model & Logic Gates'
    ],
    excerptTitle: 'Chapter 1 — Gauss Law in 4 repeatable steps',
    excerpt: [
      'Draw a symmetric Gaussian surface matching the charge distribution, state the angle between E and dA, pull constant E out of the integral, and equate to q_in / ε₀.'
    ],
    callout: 'Φ = ∮ E·dA = q_in/ε₀   |   Wire: E = λ/(2πε₀r)   |   Sheet: E = σ/(2ε₀)',
    drillQ: 'What is the electric field inside a hollow uniformly charged spherical shell?',
    drillA: 'Zero! Any Gaussian sphere inside encloses q_in = 0.'
  },
  {
    id: '12th-cbse-chemistry',
    track: 'class12',
    board: 'CBSE English',
    boardLabel: 'CBSE · English',
    boardClass: 'medium-cbse',
    title: 'Class 12 Organic Reaction Maps',
    coverTitle: '12th Organic Maps',
    subtitle: 'Named reactions, conversions & distinction tests.',
    author: 'CBSE English Medium',
    category: 'Class 12th · CBSE',
    tier: 'Concept Guide',
    badge: 'Popular',
    pages: 184,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 1290,
    priceINR: 199,
    wasINR: 349,
    rawCover: false,
    coverClass: 'cover-chemistry cover-tint-navy',
    image: 'assets/cover-chemistry.jpg',
    summary: 'Connect every Organic chapter into visual roadmaps so board conversions and Tollens/Iodoform tests stick fast.',
    toc: [
      '01. Haloalkanes: SN1 vs SN2 Matrix',
      '02. Alcohols, Phenols & Reimer-Tiemann',
      '03. Aldehydes, Ketones & Aldol Map',
      '04. Amines & Diazonium Conversions',
      '05. Top 20 Distinguishing Tests',
      '06. Biomolecules Quick Tables'
    ],
    excerptTitle: 'Aldehydes vs Ketones — Distinguishing tests',
    excerpt: [
      'Both Tollens’ and Fehling’s reagents are mild oxidizers: aldehydes give positive tests (silver mirror / red ppt), while ketones do not.'
    ],
    callout: 'Tollens’: Aldehydes + | Ketones −   •   Iodoform: CH₃CO– / CH₃CH(OH)–',
    drillQ: 'Which named reaction occurs with aldehydes lacking an α-hydrogen in conc. NaOH?',
    drillA: 'Cannizzaro reaction (self-oxidation and reduction).'
  },
  {
    id: '12th-cbse-mastery',
    track: 'class12',
    board: 'CBSE English',
    boardLabel: 'CBSE · English',
    boardClass: 'medium-cbse',
    title: 'Class 12 Maths Mastery + 8-Yr PYQs',
    coverTitle: '12th CBSE Maths Pack',
    subtitle: 'Calculus, Matrices, Vectors, 3D & solved PYQs.',
    author: 'CBSE English Medium',
    category: 'Class 12th · CBSE',
    tier: 'Complete + PYQs',
    badge: 'Complete',
    pages: 312,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 874,
    priceINR: 300,
    wasINR: 499,
    rawCover: false,
    coverClass: 'cover-quant',
    image: 'assets/cover-quant.jpg',
    summary: 'Deep walkthrough of Integration, Differential Equations, 3D Lines, Bayes Theorem, and 8 years of solved board papers.',
    toc: [
      '01. Matrices & Determinants Systems',
      '02. Continuity & Application of Derivatives',
      '03. Definite & Indefinite Integration',
      '04. Differential Equations & Area',
      '05. Vectors & 3D Shortest Distance',
      '06. Bayes Theorem + 8-Yr PYQs'
    ],
    excerptTitle: 'The King Property for definite integrals',
    excerpt: [
      'Replace x with (a + b − x) on trigonometric fractions from 0 to π/2. Adding I + I frequently collapses the integrand to 1.'
    ],
    callout: '∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx',
    drillQ: 'What is ∫₀^(π/2) [ sin x / (sin x + cos x) ] dx?',
    drillA: 'π/4! Adding the transformed integral gives 2I = π/2.'
  },

  // ========== CLASS 12TH · MP BOARD HINDI MEDIUM ==========
  {
    id: '12th-mp-physics',
    track: 'class12',
    board: 'MP Board Hindi',
    boardLabel: 'MP बोर्ड · हिन्दी',
    boardClass: 'medium-mp',
    title: 'कक्षा 12 भौतिक विज्ञान — सूत्र व डेरिवेशन',
    coverTitle: 'कक्षा 12 भौतिक विज्ञान',
    subtitle: 'MP बोर्ड के सभी महत्वपूर्ण व्यंजक सरल हिन्दी में।',
    author: 'MP बोर्ड · हिन्दी माध्यम',
    category: 'Class 12th · MP बोर्ड',
    tier: 'त्वरित रिवीज़न',
    badge: '₹100',
    pages: 98,
    formats: ['PDF', 'EPUB'],
    rating: 4.8,
    reviews: 690,
    priceINR: 100,
    wasINR: 199,
    rawCover: false,
    coverClass: 'cover-systems cover-tint-amber',
    image: 'assets/cover-systems.svg',
    summary: 'स्थिरवैद्युतिकी, चुंबकत्व, प्रकाशिकी व अर्धचालक के सभी बोर्ड डेरिवेशन स्पष्ट चित्रों के साथ।',
    toc: [
      '01. गॉस प्रमेय एवं विद्युत क्षेत्र व्यंजक',
      '02. संधारित्र व अनुगमन वेग',
      '03. बायो-सेवर्ट व एम्पीयर नियम',
      '04. LCR अनुनाद व ट्रांसफॉर्मर',
      '05. लेंस निर्माता सूत्र व व्यतिकरण',
      '06. लॉजिक गेट व बोर मॉडल'
    ],
    excerptTitle: 'गॉस का नियम — 4 आसान चरण',
    excerpt: [
      'आवेश के सममित गाउसीय पृष्ठ का चुनाव करें, E और dA के बीच का कोण लिखें, और कुल फ्लक्स को q/ε₀ के बराबर रखें।'
    ],
    callout: 'Φ = ∮ E·dA = q / ε₀   |   अनंत तार: E = λ / (2πε₀r)',
    drillQ: 'खोखले आवेशित गोलीय कोश के अंदर विद्युत क्षेत्र कितना होता है?',
    drillA: 'शून्य (0), क्योंकि अंदर परिबद्ध आवेश शून्य है।'
  },
  {
    id: '12th-mp-chemistry',
    track: 'class12',
    board: 'MP Board Hindi',
    boardLabel: 'MP बोर्ड · हिन्दी',
    boardClass: 'medium-mp',
    title: 'कक्षा 12 कार्बनिक रसायन — रिएक्शन मैप्स',
    coverTitle: 'कक्षा 12 रसायन मैप्स',
    subtitle: 'नाम अभिक्रियाएँ, परिवर्तन व पहचान परीक्षण।',
    author: 'MP बोर्ड · हिन्दी माध्यम',
    category: 'Class 12th · MP बोर्ड',
    tier: 'कॉन्सेप्ट गाइड',
    badge: 'लोकप्रिय',
    pages: 186,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 785,
    priceINR: 199,
    wasINR: 349,
    rawCover: false,
    coverClass: 'cover-chemistry',
    image: 'assets/cover-chemistry.jpg',
    summary: 'सभी नाम अभिक्रियाएँ (ऐल्डॉल, कैनिज़ारो, राइमर-टीमन) और रासायनिक परिवर्तन एक ही चार्ट में।',
    toc: [
      '01. हैलोऐल्केन: SN1 व SN2 अंतर',
      '02. ऐल्कोहॉल, फ़ीनॉल व राइमर-टीमन',
      '03. ऐल्डिहाइड, कीटोन व ऐल्डॉल संघनन',
      '04. ऐमीन व डाईऐज़ोनियम रूपांतरण',
      '05. प्रमुख 20 पहचान परीक्षण',
      '06. जैव-अणु त्वरित सारणी'
    ],
    excerptTitle: 'ऐल्डिहाइड व कीटोन में अंतर — टॉलन परीक्षण',
    excerpt: [
      'टॉलन अभिकर्मक के साथ गर्म करने पर ऐल्डिहाइड रजत दर्पण देता है, जबकि कीटोन कोई अभिक्रिया नहीं करता।'
    ],
    callout: 'टॉलन परीक्षण: ऐल्डिहाइड (+)  |  कीटोन (−)',
    drillQ: 'अल्फ़ा-हाइड्रोजन रहित ऐल्डिहाइड सांद्र NaOH के साथ कौन सी अभिक्रिया देते हैं?',
    drillA: 'कैनिज़ारो अभिक्रिया।'
  },
  {
    id: '12th-mp-mastery',
    track: 'class12',
    board: 'MP Board Hindi',
    boardLabel: 'MP बोर्ड · हिन्दी',
    boardClass: 'medium-mp',
    title: 'कक्षा 12 गणित सम्पूर्ण + पिछले वर्षों के PYQ',
    coverTitle: '12वीं गणित सम्पूर्ण पैक',
    subtitle: 'समाकलन, आव्यूह, सदिश, 3D व 8 वर्ष के हल प्रश्न।',
    author: 'MP बोर्ड · हिन्दी माध्यम',
    category: 'Class 12th · MP बोर्ड',
    tier: 'सम्पूर्ण + PYQ',
    badge: 'सम्पूर्ण',
    pages: 310,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 642,
    priceINR: 300,
    wasINR: 499,
    rawCover: false,
    coverClass: 'cover-quant cover-tint-emerald',
    image: 'assets/cover-quant.jpg',
    summary: 'MP बोर्ड 2027 हेतु समाकलन, अवकल समीकरण, प्रायिकता और दीर्घ उत्तरीय प्रश्नों का संपूर्ण हल पैक।',
    toc: [
      '01. आव्यूह एवं सारणिक विधियाँ',
      '02. सांतत्य व अवकलज के अनुप्रयोग',
      '03. अनिश्चित एवं निश्चित समाकलन',
      '04. अवकल समीकरण व क्षेत्रफल',
      '05. सदिश एवं त्रिविमीय ज्यामिति',
      '06. बेज़ प्रमेय + 8 वर्ष के PYQ'
    ],
    excerptTitle: 'निश्चित समाकलन का सबसे उपयोगी गुणधर्म (King Property)',
    excerpt: [
      '0 से π/2 तक के त्रिकोणमितीय समाकलनों में x को (π/2 − x) से बदलने पर दोनों समीकरण जोड़ने से प्रश्न बहुत सरल हो जाता है।'
    ],
    callout: '∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx',
    drillQ: '∫₀^(π/2) [ sin x / (sin x + cos x) ] dx का मान क्या होगा?',
    drillA: 'π/4।'
  },

  // ========== JEE MAIN ==========
  {
    id: 'jee-formula-book',
    track: 'jee',
    board: 'JEE Main',
    boardLabel: 'NTA JEE Main',
    boardClass: 'medium-jee',
    title: 'JEE Main High-Weightage Formula Book',
    coverTitle: 'JEE Main Formula Book',
    subtitle: 'Physics, Chemistry & Maths rapid-recall handbook.',
    author: 'NTA 2027 Pattern',
    category: 'JEE Main',
    tier: 'Quick Revision',
    badge: '₹100',
    pages: 110,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 1580,
    priceINR: 100,
    wasINR: 199,
    rawCover: false,
    coverClass: 'cover-algorithms',
    image: 'assets/cover-algorithms.jpg',
    summary: 'Zero-fluff pocket reference covering the highest-weightage PCM chapters for fast mock-test revision.',
    toc: [
      '01. Kinematics, NLM, Rotation & SHM',
      '02. Current, Electrostatics & Modern Phy',
      '03. Physical Chem Numericals Sheet',
      '04. Coordination & Periodic Trends',
      '05. Conics, Sequences & Calculus Rules',
      '06. Exam-Day Error Checklist'
    ],
    excerptTitle: 'Modern Physics — 4 formulas for 16+ marks',
    excerpt: [
      'Keep Photoelectric stopping potential, de Broglie wavelength, Bohr scaling, and hc ≈ 1240 eV·nm on instant recall to solve Modern Physics numericals in seconds.'
    ],
    callout: 'E_n = −13.6(Z²/n²) eV   |   λ ≈ 1240/E(eV) nm',
    drillQ: 'If an electron’s kinetic energy quadruples, how does its de Broglie wavelength change?',
    drillA: 'It halves (since λ ∝ 1/√K).'
  },
  {
    id: 'jee-physics-guide',
    track: 'jee',
    board: 'JEE Main',
    boardLabel: 'NTA JEE Main',
    boardClass: 'medium-jee',
    title: 'JEE Main Mechanics & Modern Physics',
    coverTitle: 'JEE Physics Guide',
    subtitle: 'Free-body intuition, graph reading & trap-free tricks.',
    author: 'NTA 2027 Pattern',
    category: 'JEE Main',
    tier: 'Concept Guide',
    badge: 'Popular',
    pages: 224,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 912,
    priceINR: 199,
    wasINR: 349,
    rawCover: false,
    coverClass: 'cover-systems cover-tint-slate',
    image: 'assets/cover-systems.svg',
    summary: 'Master constraint equations, work-energy shortcuts, pure rolling, and modern physics numericals calmly.',
    toc: [
      '01. Projectile & Relative Motion Tricks',
      '02. Pulley Constraints via Virtual Work',
      '03. Work-Energy & Collisions',
      '04. Moment of Inertia & Pure Rolling',
      '05. Electrostatics Potential Graphs',
      '06. Semiconductors & Logic Drills'
    ],
    excerptTitle: 'When Work-Energy beats Newton’s laws',
    excerpt: [
      'Whenever a question gives initial & final heights or spring compression on a curved track, write K_i + U_i + W_other = K_f + U_f once and solve straight for v.'
    ],
    callout: 'Pure rolling: v_cm = ωR   |   K_total = ½mv²(1 + k²/R²)',
    drillQ: 'A solid sphere and ring roll down the same incline from rest. Which reaches first?',
    drillA: 'The solid sphere (smaller k²/R² = 2/5 vs 1).'
  },
  {
    id: 'jee-pcm-mastery',
    track: 'jee',
    board: 'JEE Main',
    boardLabel: 'NTA JEE Main',
    boardClass: 'medium-jee',
    title: 'JEE Main Complete PCM + 10-Yr PYQs',
    coverTitle: 'JEE Main PCM + PYQs',
    subtitle: 'Full Physics, Chem & Maths guide with sorted PYQ bank.',
    author: 'NTA 2027 Pattern',
    category: 'JEE Main',
    tier: 'Complete + PYQs',
    badge: 'Bestseller',
    pages: 360,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 1742,
    priceINR: 300,
    wasINR: 499,
    rawCover: false,
    coverClass: 'cover-calculus',
    image: 'assets/cover-calculus.jpg',
    summary: 'Flagship Session 1 & 2 companion combining visual theory, elimination tactics, and 10 years of topic-wise PYQs.',
    toc: [
      '01. Physics High-Yield Theory + PYQs',
      '02. Physical & Inorganic Rapid Drills',
      '03. Organic Mechanism Cheat Tree',
      '04. Maths Coordinate, Algebra & Calc',
      '05. Numerical-Value Accuracy Tactics',
      '06. 10-Year Topic-Wise Solved PYQs'
    ],
    excerptTitle: 'The 2-Round Attempt Strategy for 99+ Percentile',
    excerpt: [
      'Round 1 sweeps fast Chemistry and direct Physics formulas in ~85 minutes, locking safe marks early. Round 2 calmly tackles multi-step numericals.'
    ],
    callout: 'Round 1: Chemistry + Direct Phy/Maths  →  Round 2: Multi-step numericals',
    drillQ: 'If n(A) = 15 and n(B) = 20, what is the maximum value of n(A ∪ B)?',
    drillA: '35 (when A and B are disjoint).'
  }
];

const BUNDLE = {
  id: 'bundle-all-mastery',
  title: 'All 3 Complete Mastery Packs (10th + 12th + JEE)',
  subtitle: 'All three ₹300 Complete + PYQ editions together',
  category: 'Combo Pack · 3 Ebooks',
  priceINR: 599,
  wasINR: 900,
  image: 'assets/cover-10th-cbse-maths.jpg',
  isBundle: true
};

const state = {
  filters: {
    class10: 'All',
    class12: 'All'
  },
  cart: [],
  promoCode: null,
  drawerView: 'cart',
  lastOrder: null
};

const formatPrice = inr => `₹${Math.round(inr).toLocaleString('en-IN')}`;
const getItemPrice = item => item.priceINR;
const formatAmount = amount => `₹${Math.round(amount).toLocaleString('en-IN')}`;
const escapeHtml = str =>
  String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const cartCountEl = document.getElementById('cartCount');
const bundlePriceEl = document.getElementById('bundlePrice');
const bundleWasEl = document.getElementById('bundleWas');
const addBundleBtn = document.getElementById('addBundleBtn');
const previewModal = document.getElementById('previewModal');
const previewContent = document.getElementById('previewContent');
const closePreviewBtn = document.getElementById('closePreviewBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const drawerBody = document.getElementById('drawerBody');
const drawerTitle = document.getElementById('drawerTitle');
const drawerSub = document.getElementById('drawerSub');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const toastEl = document.getElementById('toast');

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2400);
}

const isInCart = id => state.cart.some(item => item.id === id);

function renderBookCover(book, includeSubtitle = true) {
  if (book.rawCover) {
    return `
      <div class="cover-art cover-raw">
        <img src="${book.image}" alt="${escapeHtml(book.title)} cover" loading="lazy" />
      </div>
    `;
  }
  return `
    <div class="cover-art ${book.coverClass}">
      <img src="${book.image}" alt="${escapeHtml(book.title)} cover art" loading="lazy" />
      <div class="cover-overlay">
        ${book.badge ? `<span class="cover-badge">${book.badge}</span>` : ''}
        <span class="cover-kicker">${escapeHtml(book.boardLabel)}</span>
        <strong class="cover-title">${escapeHtml(book.coverTitle)}</strong>
        ${includeSubtitle ? `<span class="cover-subtitle">${escapeHtml(book.subtitle)}</span>` : ''}
        <span class="cover-author">${escapeHtml(book.tier)}</span>
      </div>
    </div>
  `;
}

function renderTrack(trackId) {
  const grid = document.getElementById(`grid-${trackId}`);
  if (!grid) return;
  const activeBoard = state.filters[trackId] || 'All';
  const list = EBOOKS.filter(
    b => b.track === trackId && (activeBoard === 'All' || b.board === activeBoard)
  );

  grid.innerHTML = list.map(book => {
    const added = isInCart(book.id);
    return `
      <article class="book-card">
        <div class="book-stage">
          <button type="button" class="book-cover-btn" data-preview="${book.id}" aria-label="Look inside ${escapeHtml(book.title)}">
            ${renderBookCover(book, true)}
            <span class="peek-pill">Look Inside</span>
          </button>
        </div>

        <div class="book-meta-row">
          <span class="medium-tag ${book.boardClass}">${escapeHtml(book.boardLabel)}</span>
          <span class="rating-inline"><span class="star-gold">★</span> ${book.rating} (${book.reviews.toLocaleString('en-IN')})</span>
        </div>

        <h3 class="book-title">${escapeHtml(book.title)}</h3>
        <p class="book-desc">${escapeHtml(book.summary)}</p>

        <div class="book-specs">
          <span class="spec-chip">${book.tier}</span>
          <span class="spec-chip">${book.pages} pages</span>
          <span class="spec-chip">${book.formats.join(' + ')}</span>
        </div>

        <div class="book-foot">
          <div class="price-block">
            <span class="price-now">${formatPrice(book.priceINR)}</span>
            <span class="price-old">${formatPrice(book.wasINR)}</span>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-outline btn-sm" data-preview="${book.id}">Preview</button>
            <button type="button" class="btn ${added ? 'btn-in-cart' : 'btn-primary'} btn-sm" data-add="${book.id}">
              ${added ? 'In Cart ✓' : 'Add'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderAllTracks() {
  renderTrack('class10');
  renderTrack('class12');
  renderTrack('jee');
}

function addToCart(item) {
  if (isInCart(item.id)) {
    showToast('Already in your reading bag.');
    openCart();
    return;
  }
  state.cart.push(item);
  state.drawerView = 'cart';
  updateCartUI();
  renderAllTracks();
  updateBundleButton();
  showToast(`Added “${item.title}”`);
}

function removeFromCart(id) {
  state.cart = state.cart.filter(item => item.id !== id);
  updateCartUI();
  renderAllTracks();
  updateBundleButton();
}

function updateBundleButton() {
  bundlePriceEl.textContent = formatPrice(BUNDLE.priceINR);
  bundleWasEl.textContent = formatPrice(BUNDLE.wasINR);
  addBundleBtn.textContent = isInCart(BUNDLE.id) ? 'Combo in Bag ✓' : 'Add Combo to Cart';
}

function openPreview(bookId) {
  const book = EBOOKS.find(b => b.id === bookId);
  if (!book) return;
  const added = isInCart(book.id);

  previewContent.innerHTML = `
    <div class="preview-layout">
      <div class="preview-cover-col">
        ${renderBookCover(book, false)}
        <div class="preview-specs-list">
          <div><strong>Board:</strong> ${escapeHtml(book.boardLabel)}</div>
          <div><strong>Tier:</strong> ${escapeHtml(book.tier)} (${formatPrice(book.priceINR)})</div>
          <div><strong>Length:</strong> ${book.pages} visual pages</div>
          <div><strong>Formats:</strong> ${book.formats.join(', ')}</div>
        </div>
      </div>

      <div class="preview-copy-col">
        <div class="preview-header">
          <span class="section-kicker">Sample Chapter Preview</span>
          <h2 id="previewTitle">${escapeHtml(book.title)}</h2>
          <div class="preview-author">${escapeHtml(book.author)} &middot; ${escapeHtml(book.tier)}</div>
        </div>

        <div class="excerpt-paper">
          <div class="excerpt-label">Look Inside Excerpt</div>
          <h3>${escapeHtml(book.excerptTitle)}</h3>
          ${book.excerpt.map(p => `<p>${escapeHtml(p)}</p>`).join('')}
          <div class="excerpt-callout">${escapeHtml(book.callout)}</div>
        </div>

        <div class="toc-box">
          <h4>Inside This Ebook</h4>
          <ul class="toc-list">
            ${book.toc.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </div>

        <div class="drill-box">
          <h4>Active-Recall Check</h4>
          <p>${escapeHtml(book.drillQ)}</p>
          <button type="button" class="btn btn-outline btn-sm" id="revealAnswerBtn">Reveal Answer</button>
          <div class="drill-answer" id="drillAnswer" hidden>
            <strong>Answer:</strong> ${escapeHtml(book.drillA)}
          </div>
        </div>

        <div class="preview-footer">
          <div class="price-block">
            <span class="price-now">${formatPrice(book.priceINR)}</span>
            <span class="price-old">${formatPrice(book.wasINR)}</span>
          </div>
          <div class="card-actions">
            <button type="button" class="btn ${added ? 'btn-in-cart' : 'btn-accent'}" id="modalAddBtn">
              ${added ? 'In Cart — Open Bag' : 'Add to Reading Bag'}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  previewModal.hidden = false;
  document.body.style.overflow = 'hidden';

  const revealBtn = document.getElementById('revealAnswerBtn');
  const drillAnswer = document.getElementById('drillAnswer');
  revealBtn.addEventListener('click', () => {
    const isHidden = drillAnswer.hidden;
    drillAnswer.hidden = !isHidden;
    revealBtn.textContent = isHidden ? 'Hide Answer' : 'Reveal Answer';
  });

  document.getElementById('modalAddBtn').addEventListener('click', () => {
    if (!isInCart(book.id)) addToCart(book);
    closePreview();
    openCart();
  });
}

function closePreview() {
  previewModal.hidden = true;
  if (cartDrawer.hidden) document.body.style.overflow = '';
}

function computeTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + getItemPrice(item), 0);
  const discount = state.promoCode === 'CRACK20' ? subtotal * 0.2 : 0;
  return { subtotal, discount, total: subtotal - discount };
}

function openCart() {
  cartDrawer.hidden = false;
  cartBackdrop.hidden = false;
  openCartBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  updateCartUI();
}

function closeCart() {
  cartDrawer.hidden = true;
  cartBackdrop.hidden = true;
  openCartBtn.setAttribute('aria-expanded', 'false');
  if (previewModal.hidden) document.body.style.overflow = '';
}

function downloadSampleStudyNote(itemTitle) {
  const content = [
    `LET'S CRACK THAT — DEMO SAMPLE STUDY SHEET`,
    `Title: ${itemTitle}`,
    `Storefront: https://letscrackthat.vercel.app`,
    `------------------------------------------------`,
    `Thank you for trying the demo checkout!`,
    ``,
    `Quick Study Checklist:`,
    `1. Review key formulas & theorems before attempting numericals.`,
    `2. Practice high-weightage PYQs with a timer.`,
    `3. Maintain a short mistake log and revisit every 3 days.`,
    ``,
    `(Note: This file is a lightweight demo download.)`
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `lets-crack-that-demo-notes.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Downloaded demo study sheet!');
}

function updateCartUI() {
  cartCountEl.textContent = String(state.cart.length);

  if (state.drawerView === 'receipt' && state.lastOrder) {
    drawerTitle.textContent = 'Order Complete';
    drawerSub.textContent = 'Demo receipt — no payment charged';
    const order = state.lastOrder;
    drawerBody.innerHTML = `
      <div class="receipt-card">
        <div class="receipt-check" aria-hidden="true">✓</div>
        <h3>You're all set, ${escapeHtml(order.name)}!</h3>
        <div class="receipt-id">Order #${order.id} &middot; ${escapeHtml(order.email)}</div>
        <p style="font-size:0.86rem;color:var(--ink-soft);margin:0;">
          Simulated total: <strong>${order.totalLabel}</strong>. Download sample demo notes below.
        </p>
        <div class="receipt-downloads">
          ${order.items.map(item => `
            <div class="download-item">
              <span>${escapeHtml(item.title)}</span>
              <button type="button" class="btn btn-outline btn-sm" data-download="${escapeHtml(item.title)}">Download</button>
            </div>
          `).join('')}
        </div>
        <button type="button" class="btn btn-primary full-width" id="continueBrowsingBtn">Back to Store</button>
      </div>
    `;
    drawerBody.querySelectorAll('[data-download]').forEach(btn => {
      btn.addEventListener('click', () => downloadSampleStudyNote(btn.dataset.download));
    });
    document.getElementById('continueBrowsingBtn').addEventListener('click', () => {
      state.drawerView = 'cart';
      closeCart();
    });
    return;
  }

  if (state.drawerView === 'checkout') {
    drawerTitle.textContent = 'Demo Checkout';
    drawerSub.textContent = 'No payment required · Simulated order';
    const { subtotal, discount, total } = computeTotals();
    drawerBody.innerHTML = `
      <div class="checkout-notice"><strong>Demo mode:</strong> Enter any name and email to simulate delivery and download sample notes.</div>
      <form id="demoCheckoutForm">
        <div class="form-field"><label for="buyerName">Full Name</label><input type="text" id="buyerName" placeholder="e.g. Aarav Sharma" required /></div>
        <div class="form-field"><label for="buyerEmail">Email for Delivery</label><input type="email" id="buyerEmail" placeholder="you@example.com" required /></div>
        <div class="summary-box">
          <div class="summary-line"><span>Items (${state.cart.length})</span><span>${formatAmount(subtotal)}</span></div>
          ${discount > 0 ? `<div class="summary-line discount"><span>Promo (${state.promoCode})</span><span>−${formatAmount(discount)}</span></div>` : ''}
          <div class="summary-total"><span>Demo Total</span><span>${formatAmount(total)}</span></div>
          <button type="submit" class="btn btn-accent btn-lg full-width">Complete Demo Order</button>
          <button type="button" class="btn btn-outline full-width" id="backToCartBtn" style="margin-top:8px;">← Back to Bag</button>
        </div>
      </form>
    `;
    document.getElementById('backToCartBtn').addEventListener('click', () => { state.drawerView = 'cart'; updateCartUI(); });
    document.getElementById('demoCheckoutForm').addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('buyerName').value.trim();
      const email = document.getElementById('buyerEmail').value.trim();
      if (!name || !email) return;
      const orderId = `LCT-${Math.floor(1000 + Math.random() * 9000)}`;
      state.lastOrder = { id: orderId, name, email, totalLabel: formatAmount(total), items: [...state.cart] };
      state.cart = [];
      state.promoCode = null;
      state.drawerView = 'receipt';
      renderAllTracks();
      updateBundleButton();
      updateCartUI();
      showToast(`Demo order ${orderId} confirmed!`);
    });
    return;
  }

  drawerTitle.textContent = 'Your Reading Bag';
  drawerSub.textContent = 'Instant PDF & EPUB demo delivery';
  if (!state.cart.length) {
    drawerBody.innerHTML = `
      <div class="cart-empty">
        <p style="margin:0 0 16px;">Your reading bag is empty. Pick from Class 10th, Class 12th (CBSE or MP Board), or JEE Main.</p>
        <button type="button" class="btn btn-primary" id="browseFromCartBtn">Browse Class 10th</button>
      </div>
    `;
    document.getElementById('browseFromCartBtn').addEventListener('click', () => {
      closeCart();
      document.getElementById('class10').scrollIntoView({ behavior: 'smooth' });
    });
    return;
  }

  const { subtotal, discount, total } = computeTotals();
  drawerBody.innerHTML = `
    <div class="cart-items">
      ${state.cart.map(item => `
        <div class="cart-item">
          <div class="cart-thumb"><img src="${item.image}" alt="${escapeHtml(item.title)}" /></div>
          <div>
            <div class="cart-item-title">${escapeHtml(item.title)}</div>
            <div class="cart-item-meta">${escapeHtml(item.category)} &middot; PDF + EPUB</div>
          </div>
          <div class="cart-item-right">
            <span class="cart-item-price">${formatPrice(item.priceINR)}</span>
            <button type="button" class="remove-btn" data-remove="${item.id}">Remove</button>
          </div>
        </div>
      `).join('')}
    </div>
    <div class="promo-row">
      <input type="text" id="promoInput" placeholder="Promo code" value="${state.promoCode || ''}" aria-label="Promo code" />
      <button type="button" class="btn btn-outline btn-sm" id="applyPromoBtn">Apply</button>
    </div>
    <p class="promo-hint">Try <strong>CRACK20</strong> for 20% off your demo order.</p>
    <div class="summary-box">
      <div class="summary-line"><span>Subtotal</span><span>${formatAmount(subtotal)}</span></div>
      ${discount > 0 ? `<div class="summary-line discount"><span>Promo (${state.promoCode} · 20%)</span><span>−${formatAmount(discount)}</span></div>` : ''}
      <div class="summary-total"><span>Total</span><span>${formatAmount(total)}</span></div>
      <button type="button" class="btn btn-accent btn-lg full-width" id="proceedCheckoutBtn">Proceed to Demo Checkout</button>
    </div>
  `;
  drawerBody.querySelectorAll('[data-remove]').forEach(btn => btn.addEventListener('click', () => removeFromCart(btn.dataset.remove)));
  document.getElementById('applyPromoBtn').addEventListener('click', () => {
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    if (code === 'CRACK20') { state.promoCode = 'CRACK20'; showToast('CRACK20 applied — 20% off!'); updateCartUI(); }
    else if (!code) { state.promoCode = null; updateCartUI(); }
    else { showToast('Try code CRACK20 for 20% off.'); }
  });
  document.getElementById('proceedCheckoutBtn').addEventListener('click', () => { state.drawerView = 'checkout'; updateCartUI(); });
}

// Per-section Board / Medium filter pills
document.querySelectorAll('[data-track-filter]').forEach(group => {
  const trackId = group.dataset.trackFilter;
  group.addEventListener('click', e => {
    const pill = e.target.closest('[data-board]');
    if (!pill) return;
    state.filters[trackId] = pill.dataset.board;
    group.querySelectorAll('.pill').forEach(p => {
      const active = p === pill;
      p.classList.toggle('active', active);
      p.setAttribute('aria-selected', String(active));
    });
    renderTrack(trackId);
  });
});

// Delegated preview / add clicks on all 3 track grids
['grid-class10', 'grid-class12', 'grid-jee'].forEach(gridId => {
  const el = document.getElementById(gridId);
  el.addEventListener('click', e => {
    const previewBtn = e.target.closest('[data-preview]');
    if (previewBtn) { openPreview(previewBtn.dataset.preview); return; }
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      const book = EBOOKS.find(b => b.id === addBtn.dataset.add);
      if (book) addToCart(book);
    }
  });
});

document.getElementById('heroBookFan').addEventListener('click', e => {
  const btn = e.target.closest('[data-preview]');
  if (btn) openPreview(btn.dataset.preview);
});

addBundleBtn.addEventListener('click', () => addToCart(BUNDLE));
openCartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);
closePreviewBtn.addEventListener('click', closePreview);
previewModal.addEventListener('click', e => { if (e.target === previewModal) closePreview(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!previewModal.hidden) closePreview();
    else if (!cartDrawer.hidden) closeCart();
  }
});

renderAllTracks();
updateBundleButton();
updateCartUI();
