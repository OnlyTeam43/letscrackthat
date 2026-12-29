/* ==========================================================
   Let's Crack That — Class 10th, 12th Boards & JEE Main Store
   3 Exam Tracks × 3 Editions (₹100, ₹199, ₹300)
   ========================================================== */

const EBOOKS = [
  // ---------- CLASS 10TH BOARDS ----------
  {
    id: '10th-science-notes',
    title: 'Class 10 Science Formula & Diagrams',
    coverTitle: '10th Science Quick Notes',
    subtitle: 'Physics, Chemistry & Bio diagrams in one crisp booklet.',
    author: 'NCERT 2026–27',
    category: 'Class 10th Boards',
    tier: 'Quick Revision',
    edition: '₹100 Edition',
    badge: '₹100',
    pages: 84,
    formats: ['PDF', 'EPUB'],
    rating: 4.8,
    reviews: 812,
    priceINR: 100,
    wasINR: 199,
    coverClass: 'cover-chemistry cover-tint-teal',
    image: 'assets/cover-chemistry.jpg',
    summary: 'Every ray diagram, chemical equation, and labeled Bio figure from Class 10 NCERT ready for fast morning revision.',
    toc: [
      '01. Chemical Reactions & Balanced Eqs',
      '02. Acids, Bases, Salts & pH Scale',
      '03. Life Processes Labeled Diagrams',
      '04. Light: Mirror & Lens Ray Rules',
      '05. Electricity & Magnetic Effects',
      '06. Last-Hour Formula Sheet'
    ],
    excerptTitle: 'Chapter 4 — Sign convention for spherical mirrors',
    excerpt: [
      'Place the pole at the origin on a standard graph. Light always enters from the left, so every distance measured against incoming light is negative — making object distance (u) always negative.',
      'Measure heights above the principal axis as positive and inverted real images as negative, and mirror numericals stop feeling like guesswork.'
    ],
    callout: '1/f = 1/v + 1/u   |   Magnification m = h\'/h = −v/u   (Concave f < 0, Convex f > 0)',
    drillQ: 'For a concave mirror, where must an object sit to form a virtual, erect, and magnified image?',
    drillA: 'Between the Pole (P) and Principal Focus (F). The reflected rays diverge and appear to meet behind the mirror.'
  },
  {
    id: '10th-maths-guide',
    title: 'Class 10 Maths NCERT Visual Guide',
    coverTitle: '10th Maths Visual Guide',
    subtitle: 'Step-by-step solved examples, theorems & board tips.',
    author: 'CBSE & State Boards',
    category: 'Class 10th Boards',
    tier: 'Concept Guide',
    edition: '₹199 Edition',
    badge: 'Popular',
    pages: 168,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 1140,
    priceINR: 199,
    wasINR: 349,
    coverClass: 'cover-focus',
    image: 'assets/cover-focus.jpg',
    summary: 'Clean geometric proofs, trigonometry identity shortcuts, and step-marked solutions for full 80/80 presentation.',
    toc: [
      '01. Polynomials & Quadratic Discriminant',
      '02. Arithmetic Progressions Shortcuts',
      '03. Triangles: BPT & Similarity Proofs',
      '04. Trigonometry Identity Flowcharts',
      '05. Surface Areas & Combined Solids',
      '06. Statistics Mean/Median/Mode Grid'
    ],
    excerptTitle: 'Chapter 4 — Never forget trigonometric standard values',
    excerpt: [
      'Write 0, 1, 2, 3, 4 under angles 0°, 30°, 45°, 60°, 90°. Divide each number by 4 and take the square root — you instantly regenerate the entire sin θ row accurately under exam pressure.',
      'Reverse the exact row for cos θ, and divide sin θ by cos θ whenever a proof asks for tan θ.'
    ],
    callout: 'sin²θ + cos²θ = 1   |   1 + tan²θ = sec²θ   |   1 + cot²θ = cosec²θ',
    drillQ: 'What does a quadratic equation’s discriminant D = b² − 4ac = 0 tell you about its roots?',
    drillA: 'Two equal real roots! Both roots coincide at x = −b / 2a, meaning the parabola just touches the x-axis.'
  },
  {
    id: '10th-board-mastery',
    title: 'Class 10 All-Subject Board Mastery',
    coverTitle: '10th Board Mastery Pack',
    subtitle: 'Maths + Science + SST mind maps + 5-yr solved PYQs.',
    author: 'Complete Board Pack',
    category: 'Class 10th Boards',
    tier: 'Complete + PYQs',
    edition: '₹300 Edition',
    badge: 'Complete',
    pages: 292,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 965,
    priceINR: 300,
    wasINR: 499,
    coverClass: 'cover-quant cover-tint-emerald',
    image: 'assets/cover-quant.jpg',
    summary: 'Everything needed for 95%+ in Class 10th Boards: marking-scheme answers, case-study questions, and solved past papers.',
    toc: [
      '01. Maths Full Concept + Competency Qs',
      '02. Science Diagrams & Assertion-Reason',
      '03. History & Civics Timeline Maps',
      '04. Geography Map-Pointing Quick Pack',
      '05. English Writing Formats Checklist',
      '06. 5-Year Solved Board PYQ Sets'
    ],
    excerptTitle: 'Exam Strategy — Scoring full marks in Assertion-Reason',
    excerpt: [
      'Read Statement A and Statement R separately first and mark each True or False before even peeking at the four options. Over half of board mistakes happen from linking two statements prematurely.',
      'Only when both are True should you ask: "Does R directly explain WHY A happens?"'
    ],
    callout: 'Step 1: Verify A  →  Step 2: Verify R  →  Step 3: Test "A happened because R"',
    drillQ: 'In a 3-mark board answer, what earns full step-marking even if the final arithmetic slips?',
    drillA: 'Writing the given values with SI units, the exact governing formula, and clean substitution steps before calculating.'
  },

  // ---------- CLASS 12TH BOARDS ----------
  {
    id: '12th-physics-notes',
    title: 'Class 12 Physics Derivations Cheatbook',
    coverTitle: '12th Physics Derivations',
    subtitle: 'All 42 NCERT board derivations on crisp 1–2 page spreads.',
    author: 'NCERT 2026–27',
    category: 'Class 12th Boards',
    tier: 'Quick Revision',
    edition: '₹100 Edition',
    badge: '₹100',
    pages: 96,
    formats: ['PDF', 'EPUB'],
    rating: 4.8,
    reviews: 1024,
    priceINR: 100,
    wasINR: 199,
    coverClass: 'cover-systems',
    image: 'assets/cover-systems.svg',
    summary: 'Clean flowcharts and exact diagram steps for Electrostatics, Magnetism, Optics, and Semiconductors derivations.',
    toc: [
      '01. Gauss Law & Electric Field Proofs',
      '02. Capacitance & Drift Velocity',
      '03. Biot-Savart & Ampere Circuital Law',
      '04. LCR Resonance & Transformer',
      '05. Lens Maker & YDSE Fringe Width',
      '06. Bohr Model & Logic Gates Summary'
    ],
    excerptTitle: 'Chapter 1 — Gauss Law in 4 repeatable steps',
    excerpt: [
      'Draw a symmetric Gaussian surface matching the charge (sphere for point/shell, cylinder for infinite line wire). State the symmetry angle between E and area vector dA explicitly.',
      'Pull constant E outside the integral, equate to q_enclosed / ε₀, and solve in one clean line.'
    ],
    callout: 'Φ = ∮ E · dA = q_in / ε₀   |   Infinite wire: E = λ / (2πε₀r)   |   Sheet: E = σ / (2ε₀)',
    drillQ: 'What is the net electric field inside a hollow uniformly charged spherical shell?',
    drillA: 'Zero! Any Gaussian sphere inside encloses q_in = 0, so symmetry gives E = 0 everywhere inside the shell.'
  },
  {
    id: '12th-chemistry-guide',
    title: 'Class 12 Organic Reaction Maps',
    coverTitle: '12th Organic Reaction Maps',
    subtitle: 'Color-coded conversions, named reactions & tests.',
    author: 'CBSE & ISC Boards',
    category: 'Class 12th Boards',
    tier: 'Concept Guide',
    edition: '₹199 Edition',
    badge: 'Popular',
    pages: 184,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 1290,
    priceINR: 199,
    wasINR: 349,
    coverClass: 'cover-chemistry',
    image: 'assets/cover-chemistry.jpg',
    summary: 'Turns all Class 12 Organic chapters into connected roadmaps so conversions and distinction tests click instantly.',
    toc: [
      '01. Haloalkanes: SN1 vs SN2 Matrix',
      '02. Alcohols, Phenols & Reimer-Tiemann',
      '03. Aldehydes, Ketones & Aldol Map',
      '04. Amines & Diazonium Conversions',
      '05. Top 20 Distinguishing Tests',
      '06. Biomolecules Quick Tables'
    ],
    excerptTitle: 'Chapter 3 — Distinguishing Aldehydes vs Ketones fast',
    excerpt: [
      'Board conversion problems love Tollens’ and Fehling’s tests. Remember: both are mild oxidizing agents, so aldehydes happily reduce them (silver mirror / red-brown precipitate) while ketones stay unchanged.',
      'For methyl ketones (CH₃CO–), reach straight for the yellow iodoform precipitate test.'
    ],
    callout: 'Tollens’ (Ag mirror): Aldehydes +  |  Ketones −   •   Iodoform (CHI₃ yellow): CH₃CO– / CH₃CH(OH)–',
    drillQ: 'Which named reaction converts an aldehyde without an α-hydrogen into an alcohol and a carboxylic salt?',
    drillA: 'Cannizzaro reaction! In concentrated NaOH, molecules like HCHO or C₆H₅CHO undergo self-oxidation and reduction.'
  },
  {
    id: '12th-maths-mastery',
    title: 'Class 12 Calculus & Matrices Mastery',
    coverTitle: '12th Boards Maths Pack',
    subtitle: 'Complete Calculus, Vectors, 3D & 8-yr board PYQs.',
    author: 'Complete Board Pack',
    category: 'Class 12th Boards',
    tier: 'Complete + PYQs',
    edition: '₹300 Edition',
    badge: 'Complete',
    pages: 312,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 874,
    priceINR: 300,
    wasINR: 499,
    coverClass: 'cover-quant',
    image: 'assets/cover-quant.jpg',
    summary: 'Deep walkthrough of Integration, Differential Equations, 3D Geometry, Probability, and solved 5-mark long questions.',
    toc: [
      '01. Matrices, Determinants & System Eq',
      '02. Continuity & Application of Derivatives',
      '03. Indefinite & Definite Integration',
      '04. Area Under Curves & Diff. Equations',
      '05. Vectors, 3D Lines & Shortest Distance',
      '06. Bayes Theorem + 8-Yr Board PYQs'
    ],
    excerptTitle: 'Chapter 3 — The King Property that halves definite integrals',
    excerpt: [
      'Whenever you see trigonometric fractions integrated from 0 to π/2, try replacing x with (a + b − x) first. Add the transformed integral I to the original I, and the messy numerator and denominator cancel cleanly to 1.',
      'Nine times out of ten, 2I collapses into a single constant width!'
    ],
    callout: '∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx   →   Most popular 5-mark board integral trick.',
    drillQ: 'What is the value of ∫₀^(π/2) [ sin x / (sin x + cos x) ] dx?',
    drillA: 'π/4! Using the King property turns sin↔cos; adding I + I = ∫₀^(π/2) 1 dx = π/2, so I = π/4.'
  },

  // ---------- JEE MAIN ----------
  {
    id: 'jee-formula-book',
    title: 'JEE Main High-Weightage Formula Book',
    coverTitle: 'JEE Main Formula Book',
    subtitle: 'Physics, Chemistry & Maths rapid-recall handbook.',
    author: 'NTA 2026–27 Pattern',
    category: 'JEE Main',
    tier: 'Quick Revision',
    edition: '₹100 Edition',
    badge: '₹100',
    pages: 110,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 1580,
    priceINR: 100,
    wasINR: 199,
    coverClass: 'cover-algorithms',
    image: 'assets/cover-algorithms.jpg',
    summary: 'Zero fluff pocket reference covering the highest-weightage chapters across PCM for fast mock-test revision.',
    toc: [
      '01. Kinematics, NLM, Rotation & SHM',
      '02. Current, Electrostatics & Modern Phy',
      '03. Physical Chem Numericals Sheet',
      '04. Coordination & Periodic Trends',
      '05. Conics, Sequences & Calculus Rules',
      '06. Exam-Day Error Checklist'
    ],
    excerptTitle: 'Modern Physics — 4 formulas that win 16+ easy marks',
    excerpt: [
      'Modern Physics consistently offers the best marks-per-minute return in JEE Main. Keep Photoelectric stopping potential, de Broglie wavelength, Bohr radius/energy scaling, and nuclear binding energy on instant recall.',
      'Always track units in eV vs Joules using hc ≈ 1240 eV·nm to slash calculation time.'
    ],
    callout: 'E_n = −13.6 (Z² / n²) eV   |   λ ≈ 1240 / E(eV) nm   |   K_max = hν − φ = eV₀',
    drillQ: 'How does the de Broglie wavelength of an electron change if its kinetic energy quadruples?',
    drillA: 'It halves! Since λ = h / √(2mK), multiplying K by 4 divides λ by √4 = 2.'
  },
  {
    id: 'jee-physics-guide',
    title: 'JEE Main Mechanics & Modern Physics',
    coverTitle: 'JEE Physics Concept Guide',
    subtitle: 'Free-body intuition, graph reading & trap-free tricks.',
    author: 'NTA JEE Main',
    category: 'JEE Main',
    tier: 'Concept Guide',
    edition: '₹199 Edition',
    badge: 'Popular',
    pages: 224,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 912,
    priceINR: 199,
    wasINR: 349,
    coverClass: 'cover-systems cover-tint-slate',
    image: 'assets/cover-systems.svg',
    summary: 'Master constraint equations, work-energy shortcuts, rotational rolling, and modern physics numericals without overthinking.',
    toc: [
      '01. Projectile & Relative Motion Tricks',
      '02. Pulley Constraints via Virtual Work',
      '03. Work-Energy & Collisions',
      '04. Moment of Inertia & Pure Rolling',
      '05. Electrostatics Potential Graphs',
      '06. Semiconductors & Logic Drills'
    ],
    excerptTitle: 'Chapter 3 — When Work-Energy beats Newton’s laws',
    excerpt: [
      'Whenever a question gives initial and final positions and asks for speed on a curved track or spring compression, skip acceleration completely. Force balance wastes minutes on curved paths.',
      'Write K_i + U_i + W_other = K_f + U_f once and solve straight for v.'
    ],
    callout: 'Pure rolling without slipping: v_cm = ωR   |   a_cm = αR   |   K_total = ½mv²(1 + k²/R²)',
    drillQ: 'A solid sphere and a ring roll down the same incline without slipping from rest. Which reaches the bottom first?',
    drillA: 'The solid sphere! Its smaller k²/R² (2/5 vs 1) means more potential energy goes into forward motion than spinning.'
  },
  {
    id: 'jee-pcm-mastery',
    title: 'JEE Main Complete PCM + 10-Yr PYQs',
    coverTitle: 'JEE Main PCM + PYQs',
    subtitle: 'Full Physics, Chem & Maths guide with sorted PYQ bank.',
    author: 'Complete JEE Pack',
    category: 'JEE Main',
    tier: 'Complete + PYQs',
    edition: '₹300 Edition',
    badge: 'Bestseller',
    pages: 360,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 1742,
    priceINR: 300,
    wasINR: 499,
    coverClass: 'cover-calculus',
    image: 'assets/cover-calculus.jpg',
    summary: 'Our flagship Session 1 & 2 companion combining visual theory, shortcut elimination tactics, and 10 years of sorted PYQs.',
    toc: [
      '01. Physics High-Yield Theory + PYQs',
      '02. Physical & Inorganic Rapid Drills',
      '03. Organic Mechanism Cheat Tree',
      '04. Maths Coordinate, Algebra & Calc',
      '05. Numerical-Value Accuracy Tactics',
      '06. 10-Year Topic-Wise Solved PYQs'
    ],
    excerptTitle: 'Strategy — The 2-Round Attempt Order for 99+ Percentile',
    excerpt: [
      'Never wrestle with a stubborn 6-minute Maths integral in hour one. Round 1 sweeps fast Chemistry questions and direct Physics formulas across the entire paper in ~85 minutes, locking in safe marks early.',
      'Round 2 returns calmly to medium-length problems with your momentum and confidence already high.'
    ],
    callout: 'Round 1 (Fast & Sure) → Chemistry + Direct Phy/Maths   |   Round 2 → Multi-step numericals',
    drillQ: 'What is the maximum number of elements in the union of two sets if n(A) = 15 and n(B) = 20?',
    drillA: '35 (when the sets are completely disjoint, so n(A ∩ B) = 0). Minimum is 20 (when A ⊆ B).'
  }
];

const BUNDLE = {
  id: 'bundle-all-mastery',
  title: 'All 3 Complete Mastery Packs (10th + 12th + JEE)',
  subtitle: 'All three ₹300 Complete + PYQ editions together',
  category: 'Combo Pack · 3 Ebooks',
  priceINR: 599,
  wasINR: 900,
  image: 'assets/cover-calculus.jpg',
  isBundle: true
};

const state = {
  category: 'All',
  search: '',
  sort: 'featured',
  cart: [],
  promoCode: null,
  drawerView: 'cart', // 'cart' | 'checkout' | 'receipt'
  lastOrder: null
};

// Format helper (INR only)
function formatPrice(inr) {
  return `₹${Math.round(inr).toLocaleString('en-IN')}`;
}

function getItemPrice(item) {
  return item.priceINR;
}

function formatAmount(amount) {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

// DOM refs
const booksGrid = document.getElementById('booksGrid');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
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
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

function isInCart(id) {
  return state.cart.some(item => item.id === id);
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
  renderBooks();
  updateBundleButton();
  showToast(`Added “${item.title}”`);
}

function removeFromCart(id) {
  state.cart = state.cart.filter(item => item.id !== id);
  updateCartUI();
  renderBooks();
  updateBundleButton();
}

function updateBundleButton() {
  bundlePriceEl.textContent = formatPrice(BUNDLE.priceINR);
  bundleWasEl.textContent = formatPrice(BUNDLE.wasINR);
  addBundleBtn.textContent = isInCart(BUNDLE.id) ? 'Combo in Bag ✓' : 'Add Combo to Cart';
}

function getFilteredBooks() {
  const q = state.search.trim().toLowerCase();
  let list = EBOOKS.filter(book => {
    const matchCategory = state.category === 'All' || book.category === state.category;
    const matchSearch =
      !q ||
      book.title.toLowerCase().includes(q) ||
      book.tier.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.category.toLowerCase().includes(q) ||
      book.summary.toLowerCase().includes(q) ||
      String(book.priceINR).includes(q);
    return matchCategory && matchSearch;
  });

  if (state.sort === 'rating') {
    list = [...list].sort((a, b) => b.reviews - a.reviews);
  } else if (state.sort === 'price-asc') {
    list = [...list].sort((a, b) => getItemPrice(a) - getItemPrice(b));
  } else if (state.sort === 'price-desc') {
    list = [...list].sort((a, b) => getItemPrice(b) - getItemPrice(a));
  }
  return list;
}

function renderBooks() {
  const list = getFilteredBooks();
  if (!list.length) {
    booksGrid.innerHTML = '';
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;

  booksGrid.innerHTML = list.map(book => {
    const added = isInCart(book.id);
    return `
      <article class="book-card">
        <div class="book-stage">
          <button type="button" class="book-cover-btn" data-preview="${book.id}" aria-label="Look inside ${book.title}">
            <div class="cover-art ${book.coverClass}">
              <img src="${book.image}" alt="${book.title} cover art" loading="lazy" />
              <div class="cover-overlay">
                ${book.badge ? `<span class="cover-badge">${book.badge}</span>` : ''}
                <span class="cover-kicker">${book.category}</span>
                <strong class="cover-title">${book.coverTitle}</strong>
                <span class="cover-subtitle">${book.subtitle}</span>
                <span class="cover-author">${book.tier}</span>
              </div>
            </div>
            <span class="peek-pill">Look Inside</span>
          </button>
        </div>

        <div class="book-meta-row">
          <span>${book.category} &middot; ${book.tier}</span>
          <span class="rating-inline"><span class="star-gold">★</span> ${book.rating} (${book.reviews.toLocaleString('en-IN')})</span>
        </div>

        <h3 class="book-title">${book.title}</h3>
        <p class="book-desc">${book.summary}</p>

        <div class="book-specs">
          <span class="spec-chip">${book.pages} pages</span>
          <span class="spec-chip">${book.formats.join(' + ')}</span>
          <span class="spec-chip">${book.author}</span>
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

function openPreview(bookId) {
  const book = EBOOKS.find(b => b.id === bookId);
  if (!book) return;
  const added = isInCart(book.id);

  previewContent.innerHTML = `
    <div class="preview-layout">
      <div class="preview-cover-col">
        <div class="cover-art ${book.coverClass}">
          <img src="${book.image}" alt="${book.title} cover art" />
          <div class="cover-overlay">
            <span class="cover-kicker">${book.category}</span>
            <strong class="cover-title">${book.coverTitle}</strong>
            <span class="cover-author">${book.tier}</span>
          </div>
        </div>
        <div class="preview-specs-list">
          <div><strong>Track:</strong> ${book.category}</div>
          <div><strong>Tier:</strong> ${book.tier} (${formatPrice(book.priceINR)})</div>
          <div><strong>Length:</strong> ${book.pages} visual pages</div>
          <div><strong>Formats:</strong> ${book.formats.join(', ')}</div>
        </div>
      </div>

      <div class="preview-copy-col">
        <div class="preview-header">
          <span class="section-kicker">Sample Chapter Preview</span>
          <h2 id="previewTitle">${book.title}</h2>
          <div class="preview-author">${book.category} &middot; ${book.author}</div>
        </div>

        <div class="excerpt-paper">
          <div class="excerpt-label">Look Inside Excerpt</div>
          <h3>${book.excerptTitle}</h3>
          ${book.excerpt.map(p => `<p>${p}</p>`).join('')}
          <div class="excerpt-callout">${book.callout}</div>
        </div>

        <div class="toc-box">
          <h4>Inside This Ebook</h4>
          <ul class="toc-list">
            ${book.toc.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>

        <div class="drill-box">
          <h4>Active-Recall Check</h4>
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
    `Quick Board & JEE Study Checklist:`,
    `1. Review key formulas & diagrams before attempting numericals.`,
    `2. Solve NCERT / PYQ examples without peeking at the solution.`,
    `3. Maintain a short mistake log and revisit every 3 days.`,
    `4. Use the Round 1 (easy/direct) → Round 2 strategy in mocks.`,
    ``,
    `(Note: This file is a lightweight demo download.)`
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const slug = itemTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  a.href = url;
  a.download = `${slug}-demo-notes.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Downloaded demo study sheet!');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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
          Your simulated total was <strong>${order.totalLabel}</strong>. Click below to test instant digital delivery with a sample study sheet.
        </p>
        <div class="receipt-downloads">
          ${order.items.map(item => `
            <div class="download-item">
              <span>${escapeHtml(item.title)}</span>
              <button type="button" class="btn btn-outline btn-sm" data-download="${escapeHtml(item.title)}">Download</button>
            </div>
          `).join('')}
        </div>
        <button type="button" class="btn btn-primary full-width" id="continueBrowsingBtn">Back to Library</button>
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
      <div class="checkout-notice">
        <strong>Demo mode:</strong> Enter any name and email to simulate instant ebook delivery and download sample notes.
      </div>
      <form id="demoCheckoutForm">
        <div class="form-field">
          <label for="buyerName">Full Name</label>
          <input type="text" id="buyerName" placeholder="e.g. Aarav Sharma" required />
        </div>
        <div class="form-field">
          <label for="buyerEmail">Email for Delivery</label>
          <input type="email" id="buyerEmail" placeholder="you@example.com" required />
        </div>
        <div class="summary-box">
          <div class="summary-line"><span>Items (${state.cart.length})</span><span>${formatAmount(subtotal)}</span></div>
          ${discount > 0 ? `<div class="summary-line discount"><span>Promo (${state.promoCode})</span><span>−${formatAmount(discount)}</span></div>` : ''}
          <div class="summary-total"><span>Demo Total</span><span>${formatAmount(total)}</span></div>
          <button type="submit" class="btn btn-accent btn-lg full-width">Complete Demo Order</button>
          <button type="button" class="btn btn-outline full-width" id="backToCartBtn" style="margin-top:8px;">← Back to Bag</button>
        </div>
      </form>
    `;
    document.getElementById('backToCartBtn').addEventListener('click', () => {
      state.drawerView = 'cart';
      updateCartUI();
    });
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
      renderBooks();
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
        <p style="margin:0 0 16px;">Your reading bag is empty. Add any ₹100, ₹199, or ₹300 ebook — or the ₹599 combo pack.</p>
        <button type="button" class="btn btn-primary" id="browseFromCartBtn">Explore Ebooks</button>
      </div>
    `;
    document.getElementById('browseFromCartBtn').addEventListener('click', () => {
      closeCart();
      document.getElementById('library').scrollIntoView({ behavior: 'smooth' });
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
  drawerBody.querySelectorAll('[data-remove]').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.remove));
  });
  document.getElementById('applyPromoBtn').addEventListener('click', () => {
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    if (code === 'CRACK20') {
      state.promoCode = 'CRACK20';
      showToast('CRACK20 applied — 20% off!');
      updateCartUI();
    } else if (!code) {
      state.promoCode = null;
      updateCartUI();
    } else {
      showToast('Try code CRACK20 for 20% off.');
    }
  });
  document.getElementById('proceedCheckoutBtn').addEventListener('click', () => {
    state.drawerView = 'checkout';
    updateCartUI();
  });
}

// Wire Events
document.querySelectorAll('.pill').forEach(pill => {
  pill.addEventListener('click', () => {
    state.category = pill.dataset.category;
    document.querySelectorAll('.pill').forEach(p => {
      const active = p === pill;
      p.classList.toggle('active', active);
      p.setAttribute('aria-selected', String(active));
    });
    renderBooks();
  });
});

searchInput.addEventListener('input', e => {
  state.search = e.target.value;
  renderBooks();
});

sortSelect.addEventListener('change', e => {
  state.sort = e.target.value;
  renderBooks();
});

resetFiltersBtn.addEventListener('click', () => {
  state.category = 'All';
  state.search = '';
  state.sort = 'featured';
  searchInput.value = '';
  sortSelect.value = 'featured';
  document.querySelectorAll('.pill').forEach(p => {
    const active = p.dataset.category === 'All';
    p.classList.toggle('active', active);
    p.setAttribute('aria-selected', String(active));
  });
  renderBooks();
});

booksGrid.addEventListener('click', e => {
  const previewBtn = e.target.closest('[data-preview]');
  if (previewBtn) { openPreview(previewBtn.dataset.preview); return; }
  const addBtn = e.target.closest('[data-add]');
  if (addBtn) {
    const book = EBOOKS.find(b => b.id === addBtn.dataset.add);
    if (book) addToCart(book);
  }
});

document.getElementById('heroBookFan').addEventListener('click', e => {
  const btn = e.target.closest('[data-preview]');
  if (btn) openPreview(btn.dataset.preview);
});

document.getElementById('heroSampleBtn').addEventListener('click', () => openPreview('jee-pcm-mastery'));
addBundleBtn.addEventListener('click', () => addToCart(BUNDLE));

openCartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);

closePreviewBtn.addEventListener('click', closePreview);
previewModal.addEventListener('click', e => {
  if (e.target === previewModal) closePreview();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!previewModal.hidden) closePreview();
    else if (!cartDrawer.hidden) closeCart();
  }
});

// Initial render
renderBooks();
updateBundleButton();
updateCartUI();
