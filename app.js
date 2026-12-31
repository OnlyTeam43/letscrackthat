/* ==========================================================
   Let's Crack That — Multi-Page Catalog, Cart & KaTeX Engine
   Pages: index.html, class-10.html, class-12.html, jee-main.html
   Currency: INR (₹) only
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
    summary: 'High-weightage CBSE 2027 Maths chapters, step-by-step proofs, and crisp LaTeX formula sheets.',
    formulaChip: String.raw`\(x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}\)`,
    toc: [
      '01. Quadratic Equations & Nature of Roots',
      '02. Triangles: BPT & Similarity Proofs',
      '03. Circles & Tangent Theorems',
      '04. Trigonometry Standard Values & Identities',
      '05. Surface Areas & Volumes Formulas',
      '06. Exam-Morning Formula Sheet'
    ],
    excerptTitle: 'Circle Theorem & Quadratic Roots',
    excerpt: [
      String.raw`For any quadratic \(ax^2 + bx + c = 0\) (\(a \neq 0\)), the discriminant \(D = b^2 - 4ac\) classifies the roots immediately before solving.`,
      'Tangents from an external point P to a circle with center O form congruent right triangles by RHS, instantly proving PA = PB.'
    ],
    callout: String.raw`\[x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}, \qquad \triangle OAP \cong \triangle OBP \implies PA = PB\]`,
    drillQ: String.raw`If two tangents from \(P\) to a circle with center \(O\) meet at \(80^\circ\), what is \(\angle POA\)?`,
    drillA: String.raw`\(50^\circ\)! Since \(\angle AOB = 180^\circ - 80^\circ = 100^\circ\), and \(OP\) bisects \(\angle AOB\), we get \(\angle POA = 50^\circ\).`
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
    summary: 'Step-by-step numericals, balanced equations, and labeled Bio diagrams aligned with NCERT 2027.',
    formulaChip: String.raw`\(\frac{1}{f} = \frac{1}{v} + \frac{1}{u}, \quad V = IR\)`,
    toc: [
      '01. Chemical Reactions & Balanced Equations',
      '02. Acids, Bases, Salts & pH Scale',
      '03. Life Processes Labeled Diagrams',
      '04. Light: Mirror & Lens Ray Rules',
      '05. Electricity & Magnetic Effects',
      '06. Competency & Case-Study Drills'
    ],
    excerptTitle: 'Light — Spherical Mirror Formula & Sign Convention',
    excerpt: [
      String.raw`Place the mirror pole at origin \((0,0)\) with light entering from the left. Every distance opposite the incident ray is negative, so object distance \(u\) is always negative.`
    ],
    callout: String.raw`\[\frac{1}{f} = \frac{1}{v} + \frac{1}{u}, \qquad m = \frac{h'}{h} = -\frac{v}{u}\]`,
    drillQ: 'Where must an object stand before a concave mirror to produce a virtual, erect, magnified image?',
    drillA: String.raw`Between the Pole (\(P\)) and Principal Focus (\(F\)).`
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
    formulaChip: String.raw`\(S_n = \frac{n}{2}\bigl[2a + (n-1)d\bigr]\)`,
    toc: [
      '01. Maths Important 3 & 5-Mark Proofs',
      '02. Science Assertion-Reason Drills',
      '03. History & Civics Visual Timelines',
      '04. Geography Map-Pointing Guide',
      '05. English Writing Formats Checklist',
      '06. 5-Year Solved CBSE PYQ Sets'
    ],
    excerptTitle: 'Arithmetic Progressions — Sum of First n Terms',
    excerpt: [
      String.raw`Always list \(a\), \(d\), and \(n\) clearly first for guaranteed step marks. Choose \(S_n = \frac{n}{2}(a + l)\) whenever the last term \(l\) is already given.`
    ],
    callout: String.raw`\[a_n = a + (n-1)d, \qquad S_n = \frac{n}{2}\bigl[2a + (n-1)d\bigr] = \frac{n}{2}(a + l)\]`,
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
    summary: 'MP बोर्ड 2027 ब्लूप्रिंट आधारित महत्वपूर्ण प्रमेय, LaTeX सूत्र और हल किए गए प्रश्न — सरल हिन्दी माध्यम में।',
    formulaChip: String.raw`\(\sin^2\theta + \cos^2\theta = 1\)`,
    toc: [
      '01. वास्तविक संख्याएँ एवं बहुपद',
      '02. द्विघात समीकरण व विविक्तकर सूत्र',
      '03. त्रिभुज: थेल्स प्रमेय (BPT)',
      '04. त्रिकोणमिति सर्वसमिकाएँ एवं सारणी',
      '05. पृष्ठीय क्षेत्रफल व आयतन',
      '06. परीक्षा की सुबह का सूत्र पत्रक'
    ],
    excerptTitle: 'अध्याय 8 — त्रिकोणमिति सर्वसमिकाएँ और विविक्तकर',
    excerpt: [
      String.raw`\(0^\circ, 30^\circ, 45^\circ, 60^\circ, 90^\circ\) के नीचे \(0, 1, 2, 3, 4\) लिखें, 4 से भाग देकर वर्गमूल लें — \(\sin\theta\) की पूरी पंक्ति सेकंडों में तैयार हो जाएगी।`
    ],
    callout: String.raw`\[\sin^2\theta + \cos^2\theta = 1, \quad 1 + \tan^2\theta = \sec^2\theta, \quad D = b^2 - 4ac\]`,
    drillQ: String.raw`यदि द्विघात समीकरण का विविक्तकर \(D = 0\) हो, तो मूल कैसे होते हैं?`,
    drillA: String.raw`दो बराबर वास्तविक मूल! दोनों मूल \(x = -\dfrac{b}{2a}\) होते हैं।`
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
    formulaChip: String.raw`\(\frac{1}{f} = \frac{1}{v} - \frac{1}{u}, \quad P = VI\)`,
    toc: [
      '01. रासायनिक अभिक्रियाएँ एवं समीकरण',
      '02. अम्ल, क्षारक एवं लवण',
      '03. जैव प्रक्रम नामांकित चित्र',
      '04. प्रकाश: दर्पण व लेंस किरण आरेख',
      '05. विद्युत व चुंबकीय प्रभाव',
      '06. महत्वपूर्ण वस्तुनिष्ठ प्रश्न'
    ],
    excerptTitle: 'अध्याय 10 — गोलीय दर्पण और आवर्धन सूत्र',
    excerpt: [
      String.raw`ध्रुव को मूल बिंदु मानें। प्रकाश बाईं ओर से आता है, इसलिए वस्तु की दूरी \(u\) हमेशा ऋणात्मक ली जाती है।`
    ],
    callout: String.raw`\[\frac{1}{f} = \frac{1}{v} + \frac{1}{u}, \qquad m = \frac{h'}{h} = -\frac{v}{u}\]`,
    drillQ: 'अवतल दर्पण से आभासी, सीधा व बड़ा प्रतिबिंब बनने के लिए वस्तु कहाँ रखें?',
    drillA: String.raw`ध्रुव (\(P\)) और मुख्य फोकस (\(F\)) के बीच।`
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
    formulaChip: String.raw`\(V = IR, \quad H = I^2Rt\)`,
    toc: [
      '01. गणित सम्पूर्ण हल प्रश्न',
      '02. विज्ञान महत्वपूर्ण चित्र व नियम',
      '03. सामाजिक विज्ञान टाइमलाइन नोट्स',
      '04. मानचित्र अभ्यास शीट',
      '05. हिन्दी व्याकरण व निबंध प्रारूप',
      '06. 5 वर्षों के हल प्रश्नपत्र (PYQs)'
    ],
    excerptTitle: 'ओम का नियम व जूल तापन सूत्र',
    excerpt: [
      'प्रत्येक संख्यात्मक उत्तर में पहले "दिया है", फिर मुख्य सूत्र, और अंत में SI मात्रक लिखने से पूरे स्टेप मार्क्स पक्के होते हैं।'
    ],
    callout: String.raw`\[V = IR, \qquad P = VI = I^2R = \frac{V^2}{R}, \qquad H = I^2Rt\]`,
    drillQ: 'ओम का नियम क्या कहता है?',
    drillA: String.raw`स्थिर ताप पर चालक के सिरों के बीच विभवांतर \(V\), उसमें प्रवाहित धारा \(I\) के समानुपाती होता है (\(V = IR\))।`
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
    summary: 'Step-by-step LaTeX derivations for Electrostatics, Magnetism, Ray/Wave Optics, and Semiconductors.',
    formulaChip: String.raw`\(\oint \vec{E}\cdot d\vec{A} = \frac{q_{\text{in}}}{\varepsilon_0}\)`,
    toc: [
      '01. Gauss Law & Electric Field Proofs',
      '02. Capacitance & Drift Velocity',
      '03. Biot-Savart & Ampere Law',
      '04. LCR Resonance & Transformer',
      '05. Lens Maker & YDSE Fringe Width',
      '06. Bohr Model & Logic Gates'
    ],
    excerptTitle: 'Chapter 1 — Gauss Law in 4 Repeatable Steps',
    excerpt: [
      String.raw`Choose a symmetric Gaussian surface matching the charge distribution, evaluate \(\vec{E}\cdot d\vec{A}\), pull constant \(E\) out of the integral, and equate to \(q_{\text{in}}/\varepsilon_0\).`
    ],
    callout: String.raw`\[\Phi = \oint \vec{E}\cdot d\vec{A} = \frac{q_{\text{in}}}{\varepsilon_0}, \quad E_{\text{wire}} = \frac{\lambda}{2\pi\varepsilon_0 r}, \quad E_{\text{sheet}} = \frac{\sigma}{2\varepsilon_0}\]`,
    drillQ: 'What is the electric field inside a hollow uniformly charged spherical shell?',
    drillA: String.raw`Zero! Any Gaussian sphere inside encloses \(q_{\text{in}} = 0\).`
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
    summary: 'Visual roadmaps for board conversions, Nernst numericals, and Tollens / Fehling / Iodoform distinction tests.',
    formulaChip: String.raw`\(E = E^\circ - \frac{0.0591}{n}\log Q\)`,
    toc: [
      '01. Haloalkanes: SN1 vs SN2 Matrix',
      '02. Alcohols, Phenols & Reimer-Tiemann',
      '03. Aldehydes, Ketones & Aldol Map',
      '04. Amines & Diazonium Conversions',
      '05. Top 20 Distinguishing Tests',
      '06. Electrochemistry & Kinetics Formulas'
    ],
    excerptTitle: 'Nernst Equation & Aldehyde Distinction Tests',
    excerpt: [
      'Both Tollens’ and Fehling’s reagents are mild oxidizers: aldehydes give positive tests (silver mirror / red ppt), while ketones do not.'
    ],
    callout: String.raw`\[E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.0591}{n}\log_{10} Q \quad (\text{at } 298\,\text{K})\]`,
    drillQ: String.raw`Which named reaction occurs with aldehydes lacking an \(\alpha\)-hydrogen in conc. \(\text{NaOH}\)?`,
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
    formulaChip: String.raw`\(\int_0^a f(x)\,dx = \int_0^a f(a-x)\,dx\)`,
    toc: [
      '01. Matrices & Determinants Systems',
      '02. Continuity & Application of Derivatives',
      '03. Definite & Indefinite Integration',
      '04. Differential Equations & Area',
      '05. Vectors & 3D Shortest Distance',
      '06. Bayes Theorem + 8-Yr PYQs'
    ],
    excerptTitle: 'The King Property for Definite Integrals',
    excerpt: [
      String.raw`Replace \(x\) with \((a + b - x)\) on trigonometric fractions from \(0\) to \(\pi/2\). Adding \(I + I\) frequently collapses the integrand to \(1\).`
    ],
    callout: String.raw`\[\int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx, \qquad \int_0^{\pi/2}\frac{\sin x}{\sin x + \cos x}\,dx = \frac{\pi}{4}\]`,
    drillQ: String.raw`Evaluate \(\displaystyle \int_0^{\pi/2} \frac{\sin x}{\sin x + \cos x}\,dx\).`,
    drillA: String.raw`\(\dfrac{\pi}{4}\)! Adding the original and transformed integrals gives \(2I = \dfrac{\pi}{2}\).`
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
    summary: 'स्थिरवैद्युतिकी, चुंबकत्व, प्रकाशिकी व अर्धचालक के सभी बोर्ड डेरिवेशन स्पष्ट चित्रों और LaTeX सूत्रों के साथ।',
    formulaChip: String.raw`\(\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)\)`,
    toc: [
      '01. गॉस प्रमेय एवं विद्युत क्षेत्र व्यंजक',
      '02. संधारित्र व अनुगमन वेग',
      '03. बायो-सेवर्ट व एम्पीयर नियम',
      '04. LCR अनुनाद व ट्रांसफॉर्मर',
      '05. लेंस निर्माता सूत्र व व्यतिकरण',
      '06. लॉजिक गेट व बोर मॉडल'
    ],
    excerptTitle: 'गॉस प्रमेय एवं लेंस निर्माता सूत्र',
    excerpt: [
      String.raw`आवेश के सममित गाउसीय पृष्ठ का चुनाव करें, \(\vec{E}\) और \(d\vec{A}\) के बीच का कोण लिखें, और कुल फ्लक्स को \(q/\varepsilon_0\) के बराबर रखें।`
    ],
    callout: String.raw`\[\Phi = \oint \vec{E}\cdot d\vec{A} = \frac{q}{\varepsilon_0}, \qquad \frac{1}{f} = (n-1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)\]`,
    drillQ: 'खोखले आवेशित गोलीय कोश के अंदर विद्युत क्षेत्र कितना होता है?',
    drillA: String.raw`शून्य (\(0\)), क्योंकि अंदर परिबद्ध आवेश \(q_{\text{in}} = 0\) है।`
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
    formulaChip: String.raw`\(k = A e^{-E_a / (RT)}\)`,
    toc: [
      '01. हैलोऐल्केन: SN1 व SN2 अंतर',
      '02. ऐल्कोहॉल, फ़ीनॉल व राइमर-टीमन',
      '03. ऐल्डिहाइड, कीटोन व ऐल्डॉल संघनन',
      '04. ऐमीन व डाईऐज़ोनियम रूपांतरण',
      '05. प्रमुख 20 पहचान परीक्षण',
      '06. रासायनिक बलगतिकी व आरहीनियस'
    ],
    excerptTitle: 'आरहीनियस समीकरण व टॉलन परीक्षण',
    excerpt: [
      'टॉलन अभिकर्मक के साथ गर्म करने पर ऐल्डिहाइड रजत दर्पण देता है, जबकि कीटोन कोई अभिक्रिया नहीं करता।'
    ],
    callout: String.raw`\[k = A e^{-E_a/(RT)}, \qquad \ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)\]`,
    drillQ: String.raw`\(\alpha\)-हाइड्रोजन रहित ऐल्डिहाइड सांद्र \(\text{NaOH}\) के साथ कौन सी अभिक्रिया देते हैं?`,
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
    formulaChip: String.raw`\(P(E_i|A) = \frac{P(E_i)P(A|E_i)}{\sum P(E_j)P(A|E_j)}\)`,
    toc: [
      '01. आव्यूह एवं सारणिक विधियाँ',
      '02. सांतत्य व अवकलज के अनुप्रयोग',
      '03. अनिश्चित एवं निश्चित समाकलन',
      '04. अवकल समीकरण व क्षेत्रफल',
      '05. सदिश एवं त्रिविमीय ज्यामिति',
      '06. बेज़ प्रमेय + 8 वर्ष के PYQ'
    ],
    excerptTitle: 'निश्चित समाकलन का सबसे उपयोगी गुणधर्म',
    excerpt: [
      String.raw`\(0\) से \(\pi/2\) तक के त्रिकोणमितीय समाकलनों में \(x\) को \((\pi/2 - x)\) से बदलने पर प्रश्न बहुत सरल हो जाता है।`
    ],
    callout: String.raw`\[\int_0^a f(x)\,dx = \int_0^a f(a-x)\,dx\]`,
    drillQ: String.raw`\(\displaystyle \int_0^{\pi/2}\frac{\sin x}{\sin x + \cos x}\,dx\) का मान क्या होगा?`,
    drillA: String.raw`\(\dfrac{\pi}{4}\)।`
  },

  // ========== JEE MAIN · ENGLISH MEDIUM PCM (3 BOOKS · LAST BOOST SERIES) ==========
  {
    id: 'jee-en-physics',
    track: 'jee',
    board: 'English Medium',
    boardLabel: 'Last Boost · English',
    boardClass: 'medium-cbse',
    subject: 'Physics',
    title: 'Physics — JEE Main 2027 Booster',
    coverTitle: 'Physics Booster',
    subtitle: '83 pp · 20 units · 222 PYQs · 4 mixed tests.',
    author: 'Last Boost Series · English Medium',
    category: 'JEE Main 2027 · Last Boost',
    tier: 'Book 01 of 03',
    badge: 'Last Boost',
    pages: 83,
    formats: ['PDF'],
    rating: 4.9,
    reviews: 1120,
    priceINR: 149,
    wasINR: 299,
    rawCover: false,
    coverClass: 'cover-systems',
    image: 'assets/cover-systems.svg',
    summary: 'Know the formulas but struggle to solve questions? Turn your concepts into marks with high-weightage chapters, essential formulas, real exam questions and focused practice. Make every hour of your final revision count.',
    specs: [
      '83 pages',
      '20 syllabus units',
      '222 previous-year questions',
      '122 chapter-wise PYQs with solutions',
      '4 mixed practice tests',
      'Chapter-wise weightage analysis',
      'Important formulas and diagrams',
      'English medium · Digital PDF'
    ],
    formulaChip: String.raw`\(\frac{1}{f} = (n-1)\left(\frac{1}{R_1}-\frac{1}{R_2}\right), \quad E_n = -13.6\frac{Z^2}{n^2}\,\text{eV}\)`,
    toc: [
      '01. Set 1 (101 Jan Qs): Optics, Electrostatics, Solids & Liquids, Rotation, Current',
      '02. Set 2 (65 Jan Qs): EMI & AC, Oscillations/Waves, Atoms/Nuclei, Magnetism, Units',
      '03. Set 3 (47 Jan Qs): KTG, EM Waves, Kinematics, Electronic Devices, Laws of Motion',
      '04. Set 4 (37 Jan Qs): Thermo, Dual Nature, WEP, Experimental Skills, Gravitation',
      '05. Weightage & Trend Analysis (pp. 2–4)',
      '06. Solutions (pp. 44–50), 4 Mixed Tests (pp. 51–82) & Keys (p. 83)'
    ],
    excerptTitle: 'Sample — Unit 01 Optics (56 of 475 Qs in 2026)',
    excerpt: [
      'Revision tip: Draw the image of each endpoint separately. For interference, convert path difference to phase.',
      String.raw`<strong>Jan 2026:</strong> 30 Qs (3.00/shift) &middot; <strong>Apr 2026:</strong> 26 Qs (2.89/shift) &middot; First 5 units cover 101 of 250 Jan questions.`
    ],
    callout: String.raw`\[\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right), \qquad \text{Central max width} = \frac{2D\lambda}{a}\]`,
    drillQ: String.raw`<strong>Real PYQ (4 Apr 2026 · Shift 2 · Q41):</strong> A convex lens made of glass (\(n = 1.4\)) has equal radius of curvature on both sides. What is \(f / R\)? (1) 0.5 &nbsp;(2) 2.5 &nbsp;(3) 0.8 &nbsp;(4) 1.25`,
    drillA: String.raw`<strong>(4) \(1.25\)</strong>! The two radii have opposite signs: \(\dfrac{1}{f} = 0.4\!\left(\dfrac{2}{R}\right) = \dfrac{0.8}{R} \implies \dfrac{f}{R} = 1.25\).`
  },
  {
    id: 'jee-en-chemistry',
    track: 'jee',
    board: 'English Medium',
    boardLabel: 'Last Boost · English',
    boardClass: 'medium-cbse',
    subject: 'Chemistry',
    title: 'Chemistry — JEE Main 2027 Booster',
    coverTitle: 'Chemistry Booster',
    subtitle: '95 pp · 20 units · 225 PYQs · 4 mixed tests.',
    author: 'Last Boost Series · English Medium',
    category: 'JEE Main 2027 · Last Boost',
    tier: 'Book 02 of 03',
    badge: 'Last Boost',
    pages: 95,
    formats: ['PDF'],
    rating: 4.9,
    reviews: 1045,
    priceINR: 149,
    wasINR: 299,
    rawCover: false,
    coverClass: 'cover-chemistry cover-tint-navy',
    image: 'assets/cover-chemistry.jpg',
    summary: 'Too many reactions, formulas and facts to remember? Discover what deserves your attention first. Revise Physical, Organic and Inorganic Chemistry through chapter-wise analysis, important concepts and real exam questions.',
    specs: [
      '95 pages',
      '20 syllabus units',
      '225 previous-year questions',
      '125 chapter-wise PYQs with solutions',
      '4 mixed practice tests',
      'Chemical reactions and molecular structures',
      'Important formulas and revision charts',
      'English medium · Digital PDF'
    ],
    formulaChip: String.raw`\(\mu_{\text{so}} = \sqrt{n(n+2)}\,\mu_{\text{B}}, \quad \Delta G^\circ = -RT\ln K\)`,
    toc: [
      '01. Set 1 (89 Jan Qs): Coordination, Oxygen Compounds, Redox/Electrochem, Nitrogen, Atomic Structure',
      '02. Set 2 (68 Jan Qs): GOC, Solutions, Mole Concept, Hydrocarbons, Chemical Kinetics',
      '03. Set 3 (57 Jan Qs): Chemical Thermo, Bonding, Equilibrium, d-/f-Block, p-Block',
      '04. Set 4 (36 Jan Qs): Biomolecules, Periodicity, Purification, Practical Chem, Halogen',
      '05. Weightage & Trend Analysis (pp. 2–4)',
      '06. Solutions (pp. 50–58), 4 Mixed Tests (pp. 59–94) & Keys (p. 95)'
    ],
    excerptTitle: 'Sample — Unit 01 Coordination Compounds (40 of 475 Qs in 2026)',
    excerpt: [
      'Revision tip: Compare unpaired electrons and ligand field strength before ranking magnetic moment or absorption frequency.',
      String.raw`<strong>Jan 2026:</strong> 23 Qs (2.30/shift) &middot; <strong>Apr 2026:</strong> 17 Qs (1.89/shift) &middot; First 10 units cover 157 of 250 Jan questions.`
    ],
    callout: String.raw`\[\mu_{\text{so}} = \sqrt{n(n+2)}\,\mu_{\text{B}}, \qquad E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.05916\,\text{V}}{n}\log_{10} Q\]`,
    drillQ: String.raw`<strong>Real PYQ (2 Apr 2026 · Shift 2 · Q61):</strong> Which complexes exhibit coordination isomerism? A. \([\text{Ag}(\text{NH}_3)_2][\text{Ag}(\text{CN})_2]\) &nbsp;B. \([\text{Co}(\text{NH}_3)_6][\text{Cr}(\text{CN})_6]\) &nbsp;C. \([\text{Co}(\text{NH}_3)_6][\text{Co}(\text{CN})_6]\) &nbsp;D. \([\text{Fe}(\text{NH}_3)_6][\text{Co}(\text{CN})_6]\) &nbsp;E. \([\text{Co}(\text{NH}_3)_6][\text{Fe}(\text{CN})_6]\) &mdash; (1) B, C and D &nbsp;(2) B, D and E &nbsp;(3) A, C and D &nbsp;(4) C, D and E`,
    drillA: String.raw`<strong>(2) B, D and E Only!</strong> In B, D and E, exchanging ligands between different metal centres gives distinct salts.`
  },
  {
    id: 'jee-en-maths',
    track: 'jee',
    board: 'English Medium',
    boardLabel: 'Last Boost · English',
    boardClass: 'medium-cbse',
    subject: 'Mathematics',
    title: 'Mathematics — JEE Main 2027 Booster',
    coverTitle: 'Mathematics Booster',
    subtitle: '65 pp · 14 units · 225 PYQs · 4 mixed tests.',
    author: 'Last Boost Series · English Medium',
    category: 'JEE Main 2027 · Last Boost',
    tier: 'Book 03 of 03',
    badge: 'Last Boost',
    pages: 65,
    formats: ['PDF'],
    rating: 4.9,
    reviews: 1298,
    priceINR: 149,
    wasINR: 299,
    rawCover: false,
    coverClass: 'cover-calculus',
    image: 'assets/cover-calculus.jpg',
    summary: 'Spending too much time on difficult questions? Learn to prioritise chapters, recognise question patterns and improve your problem-solving speed through carefully organised PYQs, concise solutions and timed practice tests.',
    specs: [
      '65 pages',
      '14 syllabus units',
      '225 previous-year questions',
      '125 chapter-wise PYQs with solutions',
      '4 mixed practice tests',
      'Mathematical graphs and diagrams',
      'LaTeX-formatted formulas and equations',
      'English medium · Digital PDF'
    ],
    formulaChip: String.raw`\(d = \frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}, \quad \int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx\)`,
    toc: [
      '01. Set 1 (110 Jan Qs): Coordinate Geometry, Integral Calculus, Sets/Relations/Functions, Complex & Quadratics',
      '02. Set 2 (67 Jan Qs): Sequences & Series, Differential Calculus, Statistics & Probability, Trigonometry',
      '03. Set 3 (43 Jan Qs): Matrices & Determinants, Vector Algebra, 3D Geometry',
      '04. Set 4 (30 Jan Qs): Permutations & Combinations, Differential Equations, Binomial Theorem',
      '05. Weightage & Trend Analysis (pp. 2–4)',
      '06. Solutions (pp. 35–44), 4 Mixed Tests (pp. 45–64) & Keys (p. 65)'
    ],
    excerptTitle: 'Sample — Unit 01 Coordinate Geometry (73 of 475 Qs in 2026)',
    excerpt: [
      'Revision tip: The first 4 units accounted for 110 of 250 Maths questions in Jan 2026; the first 8 covered 177 (~18 per shift).',
      String.raw`<strong>Jan 2026:</strong> 39 Qs (3.90/shift) &middot; <strong>Apr 2026:</strong> 34 Qs (3.78/shift) &middot; Includes graphs, diagrams &amp; LaTeX equations.`
    ],
    callout: String.raw`\[d = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}, \qquad \int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx\]`,
    drillQ: String.raw`<strong>Real PYQ (2 Apr 2026 · Shift 1 · Q9):</strong> A triangle has side midpoints \(\left(\frac{5}{2}, 7\right)\), \(\left(\frac{5}{2}, 3\right)\) and \((4, 5)\). If its incentre is \((h, k)\), find \(3h + k\). (1) 11 &nbsp;(2) 12 &nbsp;(3) 13 &nbsp;(4) 14`,
    drillA: String.raw`<strong>(3) \(13\)!</strong> Recover vertices \((1, 5), (4, 1), (4, 9)\) by adding two midpoints and subtracting the third. Weighting by opposite sides \(8, 5, 5\) gives \((h, k) = \left(\frac{8}{3}, 5\right)\), hence \(3h + k = 13\).`
  },

  // ========== JEE MAIN 2027 · HINDI MEDIUM BOOSTER KIT (3 BOOKS) ==========
  {
    id: 'jee-hi-physics',
    track: 'jee',
    board: 'Hindi Medium',
    boardLabel: 'Booster · Hindi Medium',
    boardClass: 'medium-hinglish',
    subject: 'Physics',
    title: '01. JEE Main 2027 – Physics Booster | Hindi Medium',
    coverTitle: 'Physics Booster (Hindi)',
    subtitle: '84 Pages | 20 Chapters · 222 PYQs · 4 Practice Tests.',
    author: 'Hindi Medium Booster Kit · Book 01',
    category: 'JEE Main 2027 · Hindi Medium',
    tier: 'Book 01 of 03',
    badge: 'Hindi Medium',
    pages: 84,
    formats: ['PDF'],
    rating: 4.9,
    reviews: 892,
    priceINR: 149,
    wasINR: 299,
    rawCover: false,
    coverClass: 'cover-algorithms cover-tint-amber',
    image: 'assets/cover-algorithms.jpg',
    summary: 'Physics में क्या पढ़ें और कहाँ से शुरुआत करें? Chapter-wise analysis, important formulas और selected PYQs के साथ अपनी preparation को सही direction दें।',
    specs: [
      '84 Pages | 20 Chapters',
      '222 Previous Year Questions',
      'Chapter-wise Weightage Analysis',
      'Important Formulas & Quick Revision',
      '122 Solved PYQs',
      '4 Practice Tests with Answer Keys',
      'Hindi Medium | Digital PDF'
    ],
    formulaChip: String.raw`\(\vec{F} = \frac{d\vec{p}}{dt}, \quad \vec{\tau} = \vec{r} \times \vec{F}\)`,
    toc: [
      '01. Chapter-wise Weightage Analysis (January & April 2026)',
      '02. High Weightage Chapters First (20 Chapters)',
      '03. Important Formulas & Quick Revision',
      '04. 222 Previous Year Questions (Hindi Medium)',
      '05. 122 Solved PYQs with Clear Solutions',
      '06. 4 Practice Tests with Answer Keys'
    ],
    excerptTitle: 'Quick Revision — Core Formula Sheet Style',
    excerpt: [
      'कम समय में Smart Revision और Focused Practice के लिए clean layout, visual weightage charts और LaTeX formulas।'
    ],
    callout: String.raw`\[K_i + U_i + W_{\text{non-cons}} = K_f + U_f, \qquad \vec{E} = \frac{1}{4\pi\varepsilon_0}\frac{q}{r^2}\hat{r}\]`,
    drillQ: String.raw`अगर electron की Kinetic Energy \(K\) को 4 गुना कर दें, तो de Broglie wavelength \(\lambda\) कितनी होगी?`,
    drillA: String.raw`आधी (\(\lambda/2\)) हो जाएगी, क्योंकि \(\lambda = \dfrac{h}{\sqrt{2mK}} \propto \dfrac{1}{\sqrt{K}}\).`
  },
  {
    id: 'jee-hi-chemistry',
    track: 'jee',
    board: 'Hindi Medium',
    boardLabel: 'Booster · Hindi Medium',
    boardClass: 'medium-hinglish',
    subject: 'Chemistry',
    title: '02. JEE Main 2027 – Chemistry Booster | Hindi Medium',
    coverTitle: 'Chemistry Booster (Hindi)',
    subtitle: '88 Pages | 20 Chapters · 225 PYQs · 4 Practice Tests.',
    author: 'Hindi Medium Booster Kit · Book 02',
    category: 'JEE Main 2027 · Hindi Medium',
    tier: 'Book 02 of 03',
    badge: 'Hindi Medium',
    pages: 88,
    formats: ['PDF'],
    rating: 4.9,
    reviews: 814,
    priceINR: 149,
    wasINR: 299,
    rawCover: false,
    coverClass: 'cover-chemistry',
    image: 'assets/cover-chemistry.jpg',
    summary: 'Physical, Organic और Inorganic Chemistry की focused revision करें। जानें किन chapters से सबसे ज्यादा questions आते हैं और उन्हीं से अपनी practice शुरू करें।',
    specs: [
      '88 Pages | 20 Chapters',
      '225 Previous Year Questions',
      'Chapter-wise Weightage Analysis',
      'Important Reactions & Formulas',
      '125 Solved PYQs',
      '4 Practice Tests with Answer Keys',
      'Hindi Medium | Digital PDF'
    ],
    formulaChip: String.raw`\(pH = pK_a + \log\frac{[\text{Salt}]}{[\text{Acid}]}\)`,
    toc: [
      '01. Chapter-wise Weightage Analysis (January & April 2026)',
      '02. Physical, Organic & Inorganic Focus (20 Chapters)',
      '03. Important Reactions & Formulas',
      '04. 225 Previous Year Questions (Hindi Medium)',
      '05. 125 Solved PYQs with Clear Solutions',
      '06. 4 Practice Tests with Answer Keys'
    ],
    excerptTitle: 'Quick Revision — Reaction & Formula Sheet Style',
    excerpt: [
      'सही Chapters. सही Practice. बेहतर तैयारी। Mobile और Tablet friendly Digital PDF layout के साथ।'
    ],
    callout: String.raw`\[\text{pH} = \text{p}K_a + \log_{10}\!\left(\frac{[\text{Salt}]}{[\text{Acid}]}\right), \qquad t_{1/2} = \frac{0.693}{k}\]`,
    drillQ: 'First-order reaction की half-life (t₁/₂) क्या initial concentration पर depend करती है?',
    drillA: String.raw`नहीं! \(t_{1/2} = \dfrac{0.693}{k}\) सिर्फ rate constant \(k\) पर depend करती है।`
  },
  {
    id: 'jee-hi-maths',
    track: 'jee',
    board: 'Hindi Medium',
    boardLabel: 'Booster · Hindi Medium',
    boardClass: 'medium-hinglish',
    subject: 'Mathematics',
    title: '03. JEE Main 2027 – Mathematics Booster | Hindi Medium',
    coverTitle: 'Maths Booster (Hindi)',
    subtitle: '71 Pages | 14 Units · 225 PYQs · 4 Practice Tests.',
    author: 'Hindi Medium Booster Kit · Book 03',
    category: 'JEE Main 2027 · Hindi Medium',
    tier: 'Book 03 of 03',
    badge: 'Hindi Medium',
    pages: 71,
    formats: ['PDF'],
    rating: 4.9,
    reviews: 940,
    priceINR: 149,
    wasINR: 299,
    rawCover: false,
    coverClass: 'cover-quant cover-tint-emerald',
    image: 'assets/cover-quant.jpg',
    summary: 'Maths में limited time को सही questions पर लगाएँ। High-weightage chapters, important formulas और exam-level PYQs के साथ अपनी problem-solving skills बेहतर बनाएँ।',
    specs: [
      '71 Pages | 14 Units',
      '225 Previous Year Questions',
      'Chapter-wise Weightage Analysis',
      'Important Formulas & Concepts',
      '125 Solved PYQs',
      '4 Practice Tests with Answer Keys',
      'Hindi Medium | Digital PDF'
    ],
    formulaChip: String.raw`\(\int u\,dv = uv - \int v\,du\)`,
    toc: [
      '01. Chapter-wise Weightage Analysis (January & April 2026)',
      '02. High Weightage Units First (14 Units)',
      '03. Important Formulas & Concepts (LaTeX)',
      '04. 225 Previous Year Questions (Hindi Medium)',
      '05. 125 Solved PYQs with Clear Solutions',
      '06. 4 Practice Tests with Answer Keys'
    ],
    excerptTitle: 'Quick Revision — Concept & LaTeX Formula Style',
    excerpt: [
      'Visual charts, high-weightage chapter order और clean LaTeX formulas — कम समय में Smart Revision के लिए।'
    ],
    callout: String.raw`\[\int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx, \qquad \frac{d}{dx}(uv) = u\frac{dv}{dx} + v\frac{du}{dx}\]`,
    drillQ: String.raw`Matrix \(A\) का order \(3\times 3\) हो और \(|A| = 5\), तो \(|\text{adj}(A)|\) कितना होगा?`,
    drillA: String.raw`\(25\)! क्योंकि \(n\times n\) matrix के लिए \(|\text{adj}(A)| = |A|^{n-1} = 5^2 = 25\).`
  }
];

const BUNDLES = [
  {
    id: 'bundle-jee-english',
    title: 'Complete PCM Combo — JEE Main 2027 (English)',
    subtitle: 'Last Boost Series · 3 Digital PDFs · 243 pages · 672 PYQs · 12 tests',
    category: 'Last Boost Combo · 3 Digital PDFs',
    priceINR: 349,
    wasINR: 447,
    image: 'assets/cover-calculus.jpg',
    isBundle: true,
    included: [
      '01. Physics — JEE Main 2027 Booster (83 pp · 20 units · 222 PYQs · 4 tests)',
      '02. Chemistry — JEE Main 2027 Booster (95 pp · 20 units · 225 PYQs · 4 tests)',
      '03. Mathematics — JEE Main 2027 Booster (65 pp · 14 units · 225 PYQs · 4 tests)'
    ]
  },
  {
    id: 'bundle-jee-hinglish',
    title: 'JEE Main 2027 – Hindi Medium Booster Kit (3 PDFs)',
    subtitle: 'कम समय में Smart Revision और Focused Practice के लिए। · 243 pages · 672 PYQs · 12 tests',
    category: 'Hindi Medium Booster Kit · 3 Digital PDFs',
    priceINR: 349,
    wasINR: 447,
    image: 'assets/cover-algorithms.jpg',
    isBundle: true,
    included: [
      '01. JEE Main 2027 – Physics Booster | Hindi Medium (84 pp · 20 chapters · 222 PYQs · 4 tests)',
      '02. JEE Main 2027 – Chemistry Booster | Hindi Medium (88 pp · 20 chapters · 225 PYQs · 4 tests)',
      '03. JEE Main 2027 – Mathematics Booster | Hindi Medium (71 pp · 14 units · 225 PYQs · 4 tests)'
    ]
  },
  {
    id: 'bundle-all-mastery',
    title: 'All-Track Combo (10th + 12th + JEE PCM English)',
    subtitle: '10th CBSE Mastery (₹300) + 12th CBSE Maths (₹300) + Complete PCM Combo (₹349)',
    category: 'All-Track Combo · 5 Ebooks',
    priceINR: 799,
    wasINR: 949,
    image: 'assets/cover-10th-cbse-maths.jpg',
    isBundle: true,
    included: [
      'Class 10 All-Subject Board Mastery (₹300)',
      'Class 12 Maths Mastery + 8-Yr PYQs (₹300)',
      'Complete PCM Combo — JEE Main 2027 (3 English PDFs · 243 pp, ₹349)'
    ]
  }
];

const CATALOG_MAP = new Map([
  ...EBOOKS.map(b => [b.id, b]),
  ...BUNDLES.map(b => [b.id, b])
]);

const STORAGE_KEY = 'lct_store_state_v2';

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { cartIds: [], promoCode: null };
    const parsed = JSON.parse(raw);
    const cartIds = Array.isArray(parsed.cartIds)
      ? parsed.cartIds.filter(id => CATALOG_MAP.has(id))
      : [];
    const promoCode = parsed.promoCode === 'CRACK20' ? 'CRACK20' : null;
    return { cartIds, promoCode };
  } catch {
    return { cartIds: [], promoCode: null };
  }
}

function savePersistedState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        cartIds: state.cart.map(item => item.id),
        promoCode: state.promoCode
      })
    );
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

const persisted = loadPersistedState();

const state = {
  filters: {
    class10: 'All',
    class12: 'All',
    jee: 'All'
  },
  cart: persisted.cartIds.map(id => CATALOG_MAP.get(id)).filter(Boolean),
  promoCode: persisted.promoCode,
  drawerView: 'cart',
  lastOrder: null
};

const formatPrice = inr => `₹${Math.round(inr).toLocaleString('en-IN')}`;
const escapeHtml = str =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const cartCountEl = document.getElementById('cartCount');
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
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

function renderMath(root = document.body) {
  if (!root || typeof window.renderMathInElement !== 'function') return;
  try {
    window.renderMathInElement(root, {
      delimiters: [
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false }
      ],
      throwOnError: false,
      strict: false
    });
  } catch {
    // Graceful fallback if KaTeX hasn't finished initializing
  }
}

let toastTimer;
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2500);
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
        ${book.badge ? `<span class="cover-badge">${escapeHtml(book.badge)}</span>` : ''}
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

        ${book.formulaChip ? `<div class="book-formula-chip">${book.formulaChip}</div>` : ''}

        <div class="book-specs">
          <span class="spec-chip">${escapeHtml(book.tier)}</span>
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

  renderMath(grid);
}

function renderAllTracks() {
  renderTrack('class10');
  renderTrack('class12');
  renderTrack('jee');
}

function updateBundleButtons() {
  document.querySelectorAll('[data-add-bundle]').forEach(btn => {
    const bundleId = btn.dataset.addBundle;
    const bundle = BUNDLES.find(b => b.id === bundleId);
    if (!bundle) return;
    const added = isInCart(bundle.id);
    btn.textContent = added
      ? 'Bundle in Bag ✓'
      : btn.dataset.label || `Add Bundle · ${formatPrice(bundle.priceINR)}`;
    btn.classList.toggle('btn-in-cart', added);
    btn.classList.toggle('btn-accent', !added);
  });
}

function addToCart(item) {
  if (!item) return;
  if (isInCart(item.id)) {
    showToast('Already in your reading bag.');
    openCart();
    return;
  }
  state.cart.push(item);
  state.drawerView = 'cart';
  savePersistedState();
  updateCartUI();
  renderAllTracks();
  updateBundleButtons();
  showToast(`Added “${item.title}”`);
}

function removeFromCart(id) {
  state.cart = state.cart.filter(item => item.id !== id);
  savePersistedState();
  updateCartUI();
  renderAllTracks();
  updateBundleButtons();
}

function openPreview(bookId) {
  const book = EBOOKS.find(b => b.id === bookId);
  if (!book || !previewModal || !previewContent) return;
  const added = isInCart(book.id);

  previewContent.innerHTML = `
    <div class="preview-layout">
      <div class="preview-cover-col">
        ${renderBookCover(book, false)}
        <div class="preview-specs-list">
          <div><strong>Edition:</strong> ${escapeHtml(book.boardLabel)}</div>
          <div><strong>Tier:</strong> ${escapeHtml(book.tier)} (${formatPrice(book.priceINR)})</div>
          <div><strong>Length:</strong> ${book.pages} pages</div>
          <div><strong>Formats:</strong> ${book.formats.join(', ')}</div>
        </div>
      </div>

      <div class="preview-copy-col">
        <div class="preview-header">
          <span class="section-kicker">Look Inside Preview</span>
          <h2 id="previewTitle">${escapeHtml(book.title)}</h2>
          <div class="preview-author">${escapeHtml(book.author)} &middot; ${escapeHtml(book.tier)}</div>
        </div>

        <div class="excerpt-paper">
          <div class="excerpt-label">Chapter Excerpt &amp; LaTeX Formula</div>
          <h3>${escapeHtml(book.excerptTitle)}</h3>
          ${book.excerpt.map(p => `<p>${p}</p>`).join('')}
          <div class="excerpt-callout">${book.callout}</div>
        </div>

        ${Array.isArray(book.specs) && book.specs.length ? `
        <div class="preview-specs-box">
          <h4>Specifications</h4>
          <ul class="preview-specs-items">
            ${book.specs.map(spec => `<li>${escapeHtml(spec)}</li>`).join('')}
          </ul>
        </div>` : ''}

        <div class="toc-box">
          <h4>Inside This Ebook</h4>
          <ul class="toc-list">
            ${book.toc.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </div>

        <div class="drill-box">
          <h4>Active-Recall Question</h4>
          <p>${book.drillQ}</p>
          <button type="button" class="btn btn-outline btn-sm" id="revealAnswerBtn">Reveal Answer</button>
          <div class="drill-answer" id="drillAnswer" hidden>
            <strong>Answer:</strong> ${book.drillA}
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
  renderMath(previewContent);

  const revealBtn = document.getElementById('revealAnswerBtn');
  const drillAnswer = document.getElementById('drillAnswer');
  revealBtn.addEventListener('click', () => {
    const isHidden = drillAnswer.hidden;
    drillAnswer.hidden = !isHidden;
    revealBtn.textContent = isHidden ? 'Hide Answer' : 'Reveal Answer';
    if (isHidden) renderMath(drillAnswer);
  });

  document.getElementById('modalAddBtn').addEventListener('click', () => {
    if (!isInCart(book.id)) addToCart(book);
    closePreview();
    openCart();
  });
}

function closePreview() {
  if (!previewModal) return;
  previewModal.hidden = true;
  if (!cartDrawer || cartDrawer.hidden) document.body.style.overflow = '';
}

function computeTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.priceINR, 0);
  const discount = state.promoCode === 'CRACK20' ? subtotal * 0.2 : 0;
  return { subtotal, discount, total: subtotal - discount };
}

function openCart() {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.hidden = false;
  cartBackdrop.hidden = false;
  openCartBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  updateCartUI();
}

function closeCart() {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.hidden = true;
  cartBackdrop.hidden = true;
  openCartBtn.setAttribute('aria-expanded', 'false');
  if (!previewModal || previewModal.hidden) document.body.style.overflow = '';
}

function downloadStudyPack(item) {
  const lines = [
    `LET'S CRACK THAT — STUDY PACK SUMMARY & FORMULA SHEET`,
    `Title: ${item.title}`,
    `Edition: ${item.category}`,
    `Website: https://letscrackthat.vercel.app`,
    `------------------------------------------------------`,
    ``
  ];

  if (Array.isArray(item.included) && item.included.length) {
    lines.push('Included Books in This Bundle:');
    item.included.forEach((entry, idx) => lines.push(`  ${idx + 1}. ${entry}`));
    lines.push('');
  }

  if (Array.isArray(item.toc) && item.toc.length) {
    lines.push('Chapters Covered:');
    item.toc.forEach(entry => lines.push(`  - ${entry}`));
    lines.push('');
  }

  if (item.callout) {
    lines.push('Core LaTeX Formula:');
    lines.push(`  ${item.callout.replace(/\\\[|\\\]/g, '').trim()}`);
    lines.push('');
  }

  lines.push('Exam Revision Checklist:');
  lines.push('  1. Revise all key formulas & derivations before solving numericals.');
  lines.push('  2. Practice topic-wise PYQs with a strict countdown timer.');
  lines.push('  3. Track mistakes in a notebook and re-test every 3 days.');

  const slug = item.id.replace(/[^a-z0-9-]+/gi, '-').toLowerCase();
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `lets-crack-that-${slug}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Study pack sheet downloaded!');
}

function updateCartUI() {
  if (!cartCountEl || !drawerBody || !drawerTitle || !drawerSub) return;
  cartCountEl.textContent = String(state.cart.length);

  if (state.drawerView === 'receipt' && state.lastOrder) {
    drawerTitle.textContent = 'Order Confirmed';
    drawerSub.textContent = 'Instant PDF & study-pack access ready';
    const order = state.lastOrder;
    drawerBody.innerHTML = `
      <div class="receipt-card">
        <div class="receipt-check" aria-hidden="true">✓</div>
        <h3>Thank you, ${escapeHtml(order.name)}!</h3>
        <div class="receipt-id">Order #${order.id} &middot; ${escapeHtml(order.email)}</div>
        <p style="font-size:0.87rem;color:var(--ink-soft);margin:0;">
          Order total: <strong>${order.totalLabel}</strong>. Your study-pack summaries and syllabus sheets are ready below.
        </p>
        <div class="receipt-downloads">
          ${order.items.map(item => `
            <div class="download-item">
              <span>${escapeHtml(item.title)}</span>
              <button type="button" class="btn btn-outline btn-sm" data-download="${escapeHtml(item.id)}">Download</button>
            </div>
          `).join('')}
        </div>
        <button type="button" class="btn btn-primary full-width" id="continueBrowsingBtn">Continue Browsing</button>
      </div>
    `;
    drawerBody.querySelectorAll('[data-download]').forEach(btn => {
      btn.addEventListener('click', () => {
        const found = order.items.find(i => i.id === btn.dataset.download);
        if (found) downloadStudyPack(found);
      });
    });
    document.getElementById('continueBrowsingBtn').addEventListener('click', () => {
      state.drawerView = 'cart';
      closeCart();
    });
    return;
  }

  if (state.drawerView === 'checkout') {
    drawerTitle.textContent = 'Checkout';
    drawerSub.textContent = 'Order confirmation & delivery details';
    const { subtotal, discount, total } = computeTotals();
    drawerBody.innerHTML = `
      <div class="checkout-notice">Enter your details below to confirm your order and access your study-pack downloads immediately.</div>
      <form id="checkoutForm">
        <div class="form-field">
          <label for="buyerName">Full Name</label>
          <input type="text" id="buyerName" placeholder="e.g. Aarav Sharma" required />
        </div>
        <div class="form-field">
          <label for="buyerEmail">Email for Ebook Delivery</label>
          <input type="email" id="buyerEmail" placeholder="you@example.com" required />
        </div>
        <div class="form-field">
          <label for="buyerPhone">WhatsApp Number (optional)</label>
          <input type="tel" id="buyerPhone" placeholder="+91 98XXXXXXXX" />
        </div>
        <div class="summary-box">
          <div class="summary-line"><span>Items (${state.cart.length})</span><span>${formatPrice(subtotal)}</span></div>
          ${discount > 0 ? `<div class="summary-line discount"><span>Promo (${state.promoCode})</span><span>−${formatPrice(discount)}</span></div>` : ''}
          <div class="summary-total"><span>Total</span><span>${formatPrice(total)}</span></div>
          <button type="submit" class="btn btn-accent btn-lg full-width">Confirm Order</button>
          <button type="button" class="btn btn-outline full-width" id="backToCartBtn" style="margin-top:8px;">← Back to Bag</button>
        </div>
      </form>
    `;
    document.getElementById('backToCartBtn').addEventListener('click', () => {
      state.drawerView = 'cart';
      updateCartUI();
    });
    document.getElementById('checkoutForm').addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('buyerName').value.trim();
      const email = document.getElementById('buyerEmail').value.trim();
      if (!name || !email) return;
      const orderId = `LCT-${Math.floor(1000 + Math.random() * 9000)}`;
      state.lastOrder = {
        id: orderId,
        name,
        email,
        totalLabel: formatPrice(total),
        items: [...state.cart]
      };
      state.cart = [];
      state.promoCode = null;
      state.drawerView = 'receipt';
      savePersistedState();
      renderAllTracks();
      updateBundleButtons();
      updateCartUI();
      showToast(`Order ${orderId} confirmed!`);
    });
    return;
  }

  drawerTitle.textContent = 'Your Reading Bag';
  drawerSub.textContent = 'Instant PDF & EPUB access';
  if (!state.cart.length) {
    drawerBody.innerHTML = `
      <div class="cart-empty">
        <p style="margin:0 0 18px;">Your reading bag is empty. Choose a section to browse study ebooks and PCM bundles.</p>
        <div class="cart-empty-links">
          <a href="class-10.html" class="btn btn-outline btn-sm">Class 10th</a>
          <a href="class-12.html" class="btn btn-outline btn-sm">Class 12th</a>
          <a href="jee-main.html" class="btn btn-primary btn-sm">JEE Main</a>
        </div>
      </div>
    `;
    return;
  }

  const { subtotal, discount, total } = computeTotals();
  const enBoosterIds = ['jee-en-physics', 'jee-en-chemistry', 'jee-en-maths'];
  const hiBoosterIds = ['jee-hi-physics', 'jee-hi-chemistry', 'jee-hi-maths'];
  const enInCart = state.cart.filter(item => enBoosterIds.includes(item.id));
  const hiInCart = state.cart.filter(item => hiBoosterIds.includes(item.id));
  let upgradeMeta = null;
  if (!isInCart('bundle-jee-english') && enInCart.length === 2) {
    upgradeMeta = {
      ids: enBoosterIds,
      bundleId: 'bundle-jee-english',
      label: 'Upgrade to All 3 · ₹349',
      text: `You picked 2 English Last Boost books (${formatPrice(298)}). Upgrade to all 3 PCM Boosters for just <strong>₹51 more</strong> (<strong>₹349</strong>)!`,
      toast: 'Upgraded to Complete PCM Combo (₹349)!'
    };
  } else if (!isInCart('bundle-jee-hinglish') && hiInCart.length === 2) {
    upgradeMeta = {
      ids: hiBoosterIds,
      bundleId: 'bundle-jee-hinglish',
      label: 'Upgrade to Hindi Kit · ₹349',
      text: `You picked 2 Hindi Medium Booster books (${formatPrice(298)}). Upgrade to all 3 PCM Boosters for just <strong>₹51 more</strong> (<strong>₹349</strong>)!`,
      toast: 'Upgraded to Hindi Medium Booster Kit (₹349)!'
    };
  }
  const upgradeHtml = upgradeMeta
    ? `<div class="cart-upgrade-banner">
        <span>${upgradeMeta.text}</span>
        <button type="button" class="btn btn-primary btn-sm" id="upgradeComboBtn">${upgradeMeta.label}</button>
      </div>`
    : '';
  drawerBody.innerHTML = `
    <div class="cart-items">
      ${state.cart.map(item => `
        <div class="cart-item">
          <div class="cart-thumb"><img src="${item.image}" alt="${escapeHtml(item.title)}" /></div>
          <div>
            <div class="cart-item-title">${escapeHtml(item.title)}</div>
            <div class="cart-item-meta">${escapeHtml(item.category)} &middot; ${Array.isArray(item.formats) ? item.formats.join(' + ') : 'Digital PDF'}</div>
          </div>
          <div class="cart-item-right">
            <span class="cart-item-price">${formatPrice(item.priceINR)}</span>
            <button type="button" class="remove-btn" data-remove="${item.id}">Remove</button>
          </div>
        </div>
      `).join('')}
    </div>
    ${upgradeHtml}
    <div class="promo-row">
      <input type="text" id="promoInput" placeholder="Promo code" value="${state.promoCode || ''}" aria-label="Promo code" />
      <button type="button" class="btn btn-outline btn-sm" id="applyPromoBtn">Apply</button>
    </div>
    <p class="promo-hint">Use code <strong>CRACK20</strong> for 20% off your order.</p>
    <div class="summary-box">
      <div class="summary-line"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
      ${discount > 0 ? `<div class="summary-line discount"><span>Promo (${state.promoCode} · 20%)</span><span>−${formatPrice(discount)}</span></div>` : ''}
      <div class="summary-total"><span>Total</span><span>${formatPrice(total)}</span></div>
      <button type="button" class="btn btn-accent btn-lg full-width" id="proceedCheckoutBtn">Proceed to Checkout</button>
    </div>
  `;
  const upgradeBtn = document.getElementById('upgradeComboBtn');
  if (upgradeBtn && upgradeMeta) {
    upgradeBtn.addEventListener('click', () => {
      const combo = BUNDLES.find(b => b.id === upgradeMeta.bundleId);
      state.cart = state.cart.filter(item => !upgradeMeta.ids.includes(item.id));
      if (combo && !isInCart(combo.id)) state.cart.push(combo);
      savePersistedState();
      renderAllTracks();
      updateBundleButtons();
      updateCartUI();
      showToast(upgradeMeta.toast);
    });
  }
  drawerBody.querySelectorAll('[data-remove]').forEach(btn =>
    btn.addEventListener('click', () => removeFromCart(btn.dataset.remove))
  );
  document.getElementById('applyPromoBtn').addEventListener('click', () => {
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    if (code === 'CRACK20') {
      state.promoCode = 'CRACK20';
      savePersistedState();
      showToast('CRACK20 applied — 20% off!');
      updateCartUI();
    } else if (!code) {
      state.promoCode = null;
      savePersistedState();
      updateCartUI();
    } else {
      showToast('Invalid code. Try CRACK20 for 20% off.');
    }
  });
  document.getElementById('proceedCheckoutBtn').addEventListener('click', () => {
    state.drawerView = 'checkout';
    updateCartUI();
  });
}

// Track filter pills (Class 10, Class 12, JEE Main)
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

// Delegated preview / add clicks on any track grid present on the page
['grid-class10', 'grid-class12', 'grid-jee'].forEach(gridId => {
  const el = document.getElementById(gridId);
  if (!el) return;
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

// Bundle buttons (on index.html and jee-main.html)
document.querySelectorAll('[data-add-bundle]').forEach(btn => {
  btn.addEventListener('click', () => {
    const bundle = BUNDLES.find(b => b.id === btn.dataset.addBundle);
    if (bundle) addToCart(bundle);
  });
});

// Hero book fan preview buttons
const heroBookFan = document.getElementById('heroBookFan');
if (heroBookFan) {
  heroBookFan.addEventListener('click', e => {
    const btn = e.target.closest('[data-preview]');
    if (btn) openPreview(btn.dataset.preview);
  });
}

// Mobile navigation drawer
function closeMobileNav() {
  if (!mobileNav || !mobileMenuBtn) return;
  mobileNav.hidden = true;
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
}

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
  });
  mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMobileNav));
}

// Global controls
if (openCartBtn) openCartBtn.addEventListener('click', openCart);
if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);
if (closePreviewBtn) closePreviewBtn.addEventListener('click', closePreview);
if (previewModal) previewModal.addEventListener('click', e => { if (e.target === previewModal) closePreview(); });

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (previewModal && !previewModal.hidden) closePreview();
    else if (cartDrawer && !cartDrawer.hidden) closeCart();
    else if (mobileNav && !mobileNav.hidden) closeMobileNav();
  }
});

// Flexible "Pick Any 2 Books" (English or Hindi Medium: 1 = ₹149, 2 = ₹298, 3 = ₹349 combo)
const pairPanel = document.getElementById('pickTwoPanel');
if (pairPanel) {
  const pairMediumCatalog = {
    en: {
      bundleId: 'bundle-jee-english',
      comboName: 'Complete PCM Combo (English)',
      books: [
        { slot: 'physics', id: 'jee-en-physics', title: '01. Physics Booster', meta: '83 pp · 20 units · 222 PYQs' },
        { slot: 'chemistry', id: 'jee-en-chemistry', title: '02. Chemistry Booster', meta: '95 pp · 20 units · 225 PYQs' },
        { slot: 'maths', id: 'jee-en-maths', title: '03. Mathematics Booster', meta: '65 pp · 14 units · 225 PYQs' }
      ]
    },
    hi: {
      bundleId: 'bundle-jee-hinglish',
      comboName: 'Hindi Medium Booster Kit',
      books: [
        { slot: 'physics', id: 'jee-hi-physics', title: '01. Physics Booster (Hindi)', meta: '84 pp · 20 chapters · 222 PYQs' },
        { slot: 'chemistry', id: 'jee-hi-chemistry', title: '02. Chemistry Booster (Hindi)', meta: '88 pp · 20 chapters · 225 PYQs' },
        { slot: 'maths', id: 'jee-hi-maths', title: '03. Maths Booster (Hindi)', meta: '71 pp · 14 units · 225 PYQs' }
      ]
    }
  };
  let activeMedium = 'en';
  const selectedSlots = new Set(['physics', 'chemistry']);
  const pairTabs = Array.from(pairPanel.querySelectorAll('[data-pair-medium]'));
  const pairBtns = Array.from(pairPanel.querySelectorAll('[data-pair-pick]'));
  const pairTotalEl = document.getElementById('pairTotal');
  const pairWasEl = document.getElementById('pairWas');
  const pairNoteEl = document.getElementById('pairNote');
  const pairAddBtn = document.getElementById('addPairBtn');

  const syncPairUI = () => {
    const cfg = pairMediumCatalog[activeMedium];
    pairTabs.forEach(tab => {
      const isAct = tab.dataset.pairMedium === activeMedium;
      tab.classList.toggle('active', isAct);
      tab.setAttribute('aria-selected', String(isAct));
    });
    pairBtns.forEach((btn, idx) => {
      const book = cfg.books[idx];
      btn.dataset.pairPick = book.id;
      btn.dataset.pairSlot = book.slot;
      const copyEl = btn.querySelector('.pair-copy');
      if (copyEl) {
        copyEl.querySelector('strong').textContent = book.title;
        copyEl.querySelector('span').textContent = book.meta;
      }
      const active = selectedSlots.has(book.slot);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    const count = selectedSlots.size;
    if (count === 0) {
      pairTotalEl.textContent = '₹0';
      pairWasEl.hidden = true;
      pairNoteEl.textContent = 'Select 1, 2, or all 3 Digital PDFs above.';
      pairAddBtn.textContent = 'Select Books';
      pairAddBtn.disabled = true;
    } else if (count === 1) {
      pairTotalEl.textContent = '₹149';
      pairWasEl.hidden = true;
      pairNoteEl.textContent = '1 book selected (₹149). Pick another for ₹298, or all 3 for ₹349.';
      pairAddBtn.textContent = 'Add 1 Book · ₹149';
      pairAddBtn.disabled = false;
    } else if (count === 2) {
      pairTotalEl.textContent = '₹298';
      pairWasEl.hidden = true;
      pairNoteEl.textContent = '2 books selected (₹149 × 2). Add the 3rd for just ₹51 more (₹349 Combo)!';
      pairAddBtn.textContent = 'Add Selected 2 Books · ₹298';
      pairAddBtn.disabled = false;
    } else {
      pairTotalEl.textContent = '₹349';
      pairWasEl.hidden = false;
      pairWasEl.textContent = '₹447';
      pairNoteEl.textContent = `All 3 selected — ${cfg.comboName} applied (Save ₹98)!`;
      pairAddBtn.textContent = 'Add Complete 3-Book Combo · ₹349';
      pairAddBtn.disabled = false;
    }
  };

  pairTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      activeMedium = tab.dataset.pairMedium === 'hi' ? 'hi' : 'en';
      syncPairUI();
    });
  });

  pairBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const slot = btn.dataset.pairSlot;
      if (selectedSlots.has(slot)) selectedSlots.delete(slot);
      else selectedSlots.add(slot);
      syncPairUI();
    });
  });

  pairAddBtn.addEventListener('click', () => {
    const cfg = pairMediumCatalog[activeMedium];
    const ids = cfg.books.filter(b => selectedSlots.has(b.slot)).map(b => b.id);
    if (!ids.length) return;
    if (ids.length === 3) {
      const combo = BUNDLES.find(b => b.id === cfg.bundleId);
      state.cart = state.cart.filter(item => !ids.includes(item.id));
      if (combo && !isInCart(combo.id)) state.cart.push(combo);
      showToast(`Added ${cfg.comboName} (₹349)!`);
    } else {
      let addedCount = 0;
      ids.forEach(id => {
        const book = EBOOKS.find(b => b.id === id);
        if (book && !isInCart(id)) { state.cart.push(book); addedCount++; }
      });
      showToast(addedCount > 0 ? `Added ${addedCount} book${addedCount > 1 ? 's' : ''} to your bag!` : 'Selected books are already in your bag.');
    }
    state.drawerView = 'cart';
    savePersistedState();
    renderAllTracks();
    updateBundleButtons();
    openCart();
  });

  syncPairUI();
}

// Initialize
renderAllTracks();
updateBundleButtons();
updateCartUI();
renderMath(document.body);
window.addEventListener('load', () => renderMath(document.body));
