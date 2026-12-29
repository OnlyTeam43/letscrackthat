/* ==========================================================
   Let's Crack That — Interactive Demo Ebook Storefront Logic
   ========================================================== */

const EBOOKS = [
  {
    id: 'calculus',
    title: 'Calculus Without the Dread',
    coverTitle: 'Calculus Without the Dread',
    subtitle: 'Limits, derivatives, and integrals drawn visually.',
    author: 'Arjun Rao',
    category: 'Math & Logic',
    edition: '2026 Ed.',
    badge: 'Bestseller',
    pages: 214,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 1284,
    priceUSD: 14,
    wasUSD: 24,
    priceINR: 349,
    wasINR: 599,
    coverClass: 'cover-calculus',
    image: 'assets/cover-calculus.jpg',
    summary: 'Turns scary symbol manipulation into crisp geometric pictures you can sketch in seconds.',
    toc: [
      '01. Zooming In: What Limits Really Mean',
      '02. Derivatives as Instant Speed',
      '03. The Chain Rule, Visualized',
      '04. Integrals & Area Under Stories',
      '05. Optimization Without Guessing',
      '06. Exam Night Formula Sheet'
    ],
    excerptTitle: 'Chapter 2 — Why the derivative feels like zooming in',
    excerpt: [
      'Take any curved hill on a map and keep zooming in until the screen covers just one meter of trail. The curve vanishes and turns into a straight ramp.',
      'Differentiation is simply the habit of measuring the tilt of that tiny straight ramp — without needing to squint at infinity.'
    ],
    callout: 'f\'(x) = lim(h→0) [ f(x + h) − f(x) ] / h   →   "Rise over run on an impossibly tiny step"',
    drillQ: 'If a ball’s height is h(t) = 20t − 5t², at what time does it momentarily stop climbing?',
    drillA: 'Set the slope h\'(t) = 20 − 10t = 0, so t = 2 seconds. Zero slope means the curve flattens right at the peak.'
  },
  {
    id: 'algorithms',
    title: 'Algorithms for Calm Interviews',
    coverTitle: 'Algorithms for Calm Interviews',
    subtitle: '14 reusable patterns with annotated diagrams.',
    author: 'Daniel Okafor',
    category: 'Computer Science',
    edition: '2026 Ed.',
    badge: 'Popular',
    pages: 238,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 942,
    priceUSD: 18,
    wasUSD: 29,
    priceINR: 449,
    wasINR: 799,
    coverClass: 'cover-algorithms',
    image: 'assets/cover-algorithms.jpg',
    summary: 'Skip memorizing 500 random solutions. Master the 14 thinking patterns behind most coding rounds.',
    toc: [
      '01. Sliding Window & Two Pointers',
      '02. Binary Search on Answers',
      '03. Trees, DFS & State Passing',
      '04. Graphs & Shortest Paths',
      '05. Dynamic Programming in 4 Steps',
      '06. Big-O Pocket Decision Map'
    ],
    excerptTitle: 'Chapter 1 — Spotting the Sliding Window in 15 seconds',
    excerpt: [
      'Whenever a prompt asks for the longest, shortest, or best contiguous subarray or substring, picture two bookmarks sliding along a ribbon of tape.',
      'Instead of recalculating the sum from scratch each time, you add the new tile on the right and drop the old tile on the left — turning O(n²) into effortless O(n).'
    ],
    callout: 'Expand right → update state → while invalid, shrink left → record best window.',
    drillQ: 'Which algorithm finds the shortest path in an unweighted graph in O(V + E) time?',
    drillA: 'Breadth-First Search (BFS). Because it explores nodes ring by ring, the first time it touches the target is guaranteed to be shortest.'
  },
  {
    id: 'chemistry',
    title: 'Organic Chemistry Visualized',
    coverTitle: 'Organic Chemistry Visualized',
    subtitle: 'Color-coded mechanisms and reaction maps.',
    author: 'Dr. Meera Iyer',
    category: 'Exams & Prep',
    edition: '2026 Ed.',
    badge: 'New',
    pages: 196,
    formats: ['PDF', 'EPUB'],
    rating: 4.8,
    reviews: 716,
    priceUSD: 15,
    wasUSD: 25,
    priceINR: 399,
    wasINR: 699,
    coverClass: 'cover-chemistry',
    image: 'assets/cover-chemistry.jpg',
    summary: 'Follow electron arrows like a transit map instead of rote-memorizing hundreds of disconnected reactions.',
    toc: [
      '01. Electron-Rich vs Electron-Poor',
      '02. Resonance Stability Shortcuts',
      '03. SN1, SN2, E1, E2 Matrix',
      '04. Carbonyl Chemistry Flowcharts',
      '05. Aromatic Substitution Rules',
      '06. Named Reactions Wall Chart'
    ],
    excerptTitle: 'Chapter 3 — Choosing SN2 vs SN1 without second-guessing',
    excerpt: [
      'Nucleophiles behave like shoppers looking for an open lane. If the carbon is uncrowded (methyl or primary) and the solvent stays out of the way, the nucleophile sneaks in from the back in a single crisp step: SN2.',
      'When the carbon is crowded (tertiary), the leaving group steps out first to leave a stable carbocation waiting room — SN1.'
    ],
    callout: 'Primary + Polar Aprotic → SN2   |   Tertiary + Weak Nucleophile → SN1',
    drillQ: 'Why does a tertiary alkyl halide almost never undergo an SN2 reaction?',
    drillA: 'Steric hindrance! The three attached carbon groups physically shield the backside carbon, blocking the nucleophile from attacking.'
  },
  {
    id: 'systems',
    title: 'System Design Field Notes',
    coverTitle: 'System Design Field Notes',
    subtitle: 'Clean blueprints for scalable web apps.',
    author: 'Hannah Lin',
    category: 'Computer Science',
    edition: '2026 Ed.',
    badge: '',
    pages: 192,
    formats: ['PDF', 'EPUB'],
    rating: 4.9,
    reviews: 608,
    priceUSD: 17,
    wasUSD: 28,
    priceINR: 429,
    wasINR: 749,
    coverClass: 'cover-systems',
    image: 'assets/cover-systems.svg',
    summary: 'Caching, queues, sharding, and real-world architecture tradeoffs drawn on single-page blueprints.',
    toc: [
      '01. Reading Latency Budgets',
      '02. Caching & Invalidation Strategies',
      '03. Databases: SQL vs NoSQL Tradeoffs',
      '04. Queues, Retries & Idempotency',
      '05. Rate Limiting & Edge Protection',
      '06. 8 Annotated Case Studies'
    ],
    excerptTitle: 'Chapter 2 — The simplest rule before adding a cache',
    excerpt: [
      'Caching shines when data is read ten to a hundred times more often than it changes. Before adding Redis, measure whether a clean database index already cuts the query from 400ms to 4ms.',
      'Every cache adds a second source of truth — so always write down your expiration and invalidation rule on day one.'
    ],
    callout: 'Read-heavy + stale-tolerant → Cache-Aside with TTL + explicit write invalidation.',
    drillQ: 'What makes a payment or webhook queue consumer safe against duplicate message delivery?',
    drillA: 'Idempotency keys! Store a unique request ID so processing the exact same event twice produces the exact same final state.'
  },
  {
    id: 'focus',
    title: 'The Deep Focus Study Method',
    coverTitle: 'The Deep Focus Study Method',
    subtitle: 'Build a calm 3-hour study block that sticks.',
    author: 'Kabir Sen',
    category: 'Career & Study',
    edition: '2026 Ed.',
    badge: '',
    pages: 148,
    formats: ['PDF', 'EPUB'],
    rating: 4.8,
    reviews: 534,
    priceUSD: 12,
    wasUSD: 19,
    priceINR: 299,
    wasINR: 499,
    coverClass: 'cover-focus',
    image: 'assets/cover-focus.jpg',
    summary: 'Practical weekly planning, spaced-repetition templates, and anti-burnout routines for busy learners.',
    toc: [
      '01. Energy Audits Over Rigid Schedules',
      '02. The 50/10 Deep Recall Loop',
      '03. Building a Living Mistake Log',
      '04. Spaced Repetition in 15 Minutes',
      '05. Calm Exam-Week Taper Plan',
      '06. Printable Weekly Study Planner'
    ],
    excerptTitle: 'Chapter 3 — Your Mistake Log beats highlighting',
    excerpt: [
      'Re-reading highlighted sentences tricks your brain into confusing familiarity with mastery. Instead, keep one plain page tracking every problem you got wrong, why you missed it, and the single cue that would have saved you.',
      'Reviewing that tiny list before mocks produces more score growth per hour than any marathon chapter re-read.'
    ],
    callout: 'Mistake → Root cause (concept / rush / misread) → 1-line trigger cue → Re-test in 3 days.',
    drillQ: 'Which study habit consistently beats massed cramming for long-term recall?',
    drillA: 'Spaced active recall — testing yourself on a topic across widening gaps (Day 1, Day 3, Day 7, Day 21) rather than re-reading passively.'
  },
  {
    id: 'quant',
    title: 'Quantitative Aptitude Playbook',
    coverTitle: 'Quantitative Aptitude Playbook',
    subtitle: 'Fast mental math, ratios, and probability.',
    author: 'Vikram Deshmukh',
    category: 'Exams & Prep',
    edition: '2026 Ed.',
    badge: 'Exam Fav',
    pages: 224,
    formats: ['PDF', 'EPUB'],
    rating: 4.8,
    reviews: 889,
    priceUSD: 14,
    wasUSD: 22,
    priceINR: 349,
    wasINR: 599,
    coverClass: 'cover-quant',
    image: 'assets/cover-quant.jpg',
    summary: 'Shortcut heuristics, percentage intuition, and probability trees tailored for timed aptitude exams.',
    toc: [
      '01. Fraction–Percentage Fluency Grid',
      '02. Ratios, Mixtures & Alligation',
      '03. Time, Speed & Relative Motion',
      '04. Permutations Without Overcounting',
      '05. Probability Trees & Bayes Lite',
      '06. 40 Timed Drill Sets'
    ],
    excerptTitle: 'Chapter 1 — Stop multiplying decimals for percentages',
    excerpt: [
      'Knowing that 12.5% is simply 1/8 and 16.66% is 1/6 saves precious seconds on every single quantitative question.',
      'Whenever an exam asks for a percentage change on messy numbers, check if the ratio collapses into a clean fraction first.'
    ],
    callout: '1/6 ≈ 16.67%   |   1/7 ≈ 14.28%   |   1/8 = 12.5%   |   1/12 ≈ 8.33%',
    drillQ: 'A price rises by 25% and then drops by 20%. What is the net percentage change?',
    drillA: '0% (no change)! Multiply 1.25 × 0.80 = 1.00. Rising by +1/4 and falling by −1/5 always lands right back where you started.'
  }
];

const BUNDLE = {
  id: 'bundle-starter',
  title: 'Complete Crack-It Starter Bundle',
  subtitle: 'Calculus + Algorithms + System Design + 18 Cheat Sheets',
  category: 'Bundle · 3 Ebooks',
  priceUSD: 29,
  wasUSD: 49,
  priceINR: 699,
  wasINR: 1297,
  image: 'assets/cover-calculus.jpg',
  isBundle: true
};

const state = {
  currency: 'USD',
  category: 'All',
  search: '',
  sort: 'featured',
  cart: [],
  promoCode: null,
  drawerView: 'cart', // 'cart' | 'checkout' | 'receipt'
  lastOrder: null
};

// Format helper
function formatPrice(usd, inr) {
  if (state.currency === 'INR') {
    return `₹${inr.toLocaleString('en-IN')}`;
  }
  return `$${usd}`;
}

function getItemPrice(item) {
  return state.currency === 'INR' ? item.priceINR : item.priceUSD;
}

function formatAmount(amount) {
  if (state.currency === 'INR') {
    return `₹${Math.round(amount).toLocaleString('en-IN')}`;
  }
  return `$${amount.toFixed(2).replace(/\.00$/, '')}`;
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
  bundlePriceEl.textContent = formatPrice(BUNDLE.priceUSD, BUNDLE.priceINR);
  bundleWasEl.textContent = formatPrice(BUNDLE.wasUSD, BUNDLE.wasINR);
  if (isInCart(BUNDLE.id)) {
    addBundleBtn.textContent = 'Bundle in Bag ✓';
  } else {
    addBundleBtn.textContent = 'Add Bundle to Cart';
  }
}

// Render filtered/sorted books
function getFilteredBooks() {
  const q = state.search.trim().toLowerCase();
  let list = EBOOKS.filter(book => {
    const matchCategory = state.category === 'All' || book.category === state.category;
    const matchSearch =
      !q ||
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.category.toLowerCase().includes(q) ||
      book.summary.toLowerCase().includes(q);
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
                <span class="cover-author">${book.author}</span>
              </div>
            </div>
            <span class="peek-pill">Look Inside</span>
          </button>
        </div>

        <div class="book-meta-row">
          <span>${book.edition} &middot; ${book.category}</span>
          <span class="rating-inline"><span class="star-gold">★</span> ${book.rating} (${book.reviews.toLocaleString()})</span>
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
            <span class="price-now">${formatPrice(book.priceUSD, book.priceINR)}</span>
            <span class="price-old">${formatPrice(book.wasUSD, book.wasINR)}</span>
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

// Preview Modal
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
            <span class="cover-author">${book.author}</span>
          </div>
        </div>
        <div class="preview-specs-list">
          <div><strong>Edition:</strong> ${book.edition}</div>
          <div><strong>Length:</strong> ${book.pages} visual pages</div>
          <div><strong>Formats:</strong> ${book.formats.join(', ')}</div>
          <div><strong>Rating:</strong> ★ ${book.rating} (${book.reviews.toLocaleString()})</div>
        </div>
      </div>

      <div class="preview-copy-col">
        <div class="preview-header">
          <span class="section-kicker">Sample Chapter Preview</span>
          <h2 id="previewTitle">${book.title}</h2>
          <div class="preview-author">By ${book.author} &middot; ${book.category}</div>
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
            <span class="price-now">${formatPrice(book.priceUSD, book.priceINR)}</span>
            <span class="price-old">${formatPrice(book.wasUSD, book.wasINR)}</span>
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
    if (isInCart(book.id)) {
      closePreview();
      openCart();
    } else {
      addToCart(book);
      closePreview();
      openCart();
    }
  });
}

function closePreview() {
  previewModal.hidden = true;
  if (cartDrawer.hidden) document.body.style.overflow = '';
}

// Cart & Demo Checkout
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
    `1. Skim the visual diagram before reading formulas.`,
    `2. Close the page and recall the 1-line summary.`,
    `3. Attempt the chapter drill before checking the hint.`,
    `4. Revisit mistakes on Day 3 and Day 7.`,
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
    drawerSub.textContent = 'No card required · Simulated order';
    const { subtotal, discount, total } = computeTotals();

    drawerBody.innerHTML = `
      <div class="checkout-notice">
        <strong>Demo mode:</strong> Enter any name and email to simulate instant ebook delivery and download sample notes.
      </div>
      <form id="demoCheckoutForm">
        <div class="form-field">
          <label for="buyerName">Full Name</label>
          <input type="text" id="buyerName" placeholder="e.g. Aarav Patel" required />
        </div>
        <div class="form-field">
          <label for="buyerEmail">Email for Delivery</label>
          <input type="email" id="buyerEmail" placeholder="you@example.com" required />
        </div>

        <div class="summary-box">
          <div class="summary-line">
            <span>Items (${state.cart.length})</span>
            <span>${formatAmount(subtotal)}</span>
          </div>
          ${discount > 0 ? `
            <div class="summary-line discount">
              <span>Promo (${state.promoCode})</span>
              <span>−${formatAmount(discount)}</span>
            </div>` : ''}
          <div class="summary-total">
            <span>Demo Total</span>
            <span>${formatAmount(total)}</span>
          </div>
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
      state.lastOrder = {
        id: orderId,
        name,
        email,
        totalLabel: formatAmount(total),
        items: [...state.cart]
      };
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

  // Default Cart View
  drawerTitle.textContent = 'Your Reading Bag';
  drawerSub.textContent = 'Instant PDF & EPUB demo delivery';

  if (!state.cart.length) {
    drawerBody.innerHTML = `
      <div class="cart-empty">
        <p style="margin:0 0 16px;">Your reading bag is empty. Add an ebook or the 40%-off starter bundle to try checkout.</p>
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
          <div class="cart-thumb">
            <img src="${item.image}" alt="${escapeHtml(item.title)}" />
          </div>
          <div>
            <div class="cart-item-title">${escapeHtml(item.title)}</div>
            <div class="cart-item-meta">${escapeHtml(item.category)} &middot; PDF + EPUB</div>
          </div>
          <div class="cart-item-right">
            <span class="cart-item-price">${formatPrice(item.priceUSD, item.priceINR)}</span>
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
      <div class="summary-line">
        <span>Subtotal</span>
        <span>${formatAmount(subtotal)}</span>
      </div>
      ${discount > 0 ? `
        <div class="summary-line discount">
          <span>Promo (${state.promoCode} · 20%)</span>
          <span>−${formatAmount(discount)}</span>
        </div>` : ''}
      <div class="summary-total">
        <span>Total</span>
        <span>${formatAmount(total)}</span>
      </div>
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

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Wire Events
document.querySelectorAll('.currency-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.currency = btn.dataset.currency;
    document.querySelectorAll('.currency-btn').forEach(b => {
      const active = b.dataset.currency === state.currency;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderBooks();
    updateBundleButton();
    updateCartUI();
  });
});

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

// Delegated clicks for books grid & hero fan
booksGrid.addEventListener('click', e => {
  const previewBtn = e.target.closest('[data-preview]');
  if (previewBtn) {
    openPreview(previewBtn.dataset.preview);
    return;
  }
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

document.getElementById('heroSampleBtn').addEventListener('click', () => openPreview('calculus'));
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
