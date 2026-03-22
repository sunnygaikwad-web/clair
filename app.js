// ===== CLAIR SKINCARE — Application Logic =====

// ===== UNIQUE IMAGE POOLS PER CATEGORY (Unsplash) =====
const _imgPool = {
  "Serum": [
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1570194065650-d99fb4bb8024?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1617897903246-719242758050?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1567721913486-6585f069b332?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1573461160327-b450ce3d8e7f?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1614859324777-a1a950a37592?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=600&h=600&fit=crop"
  ],
  "Cleanser": [
    "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1631390149884-bd8f73ccbd2b?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1599305090598-fe179d501227?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1556227834-09f1de7a7d14?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1609097434924-fb8e5eb3bcaf?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1556228578-dd539282b964?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1608979048467-6194eab1e943?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1594824476967-48c8b964f91b?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1585232004423-244e0e6904e3?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1622467827417-bbe2237067a9?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1600428877878-1a0fd85beda8?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=600&h=600&fit=crop"
  ],
  "Moisturizer": [
    "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1570194065650-d99fb4bb8024?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1599305090598-fe179d501227?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1619451427882-6aaaded0cc61?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1598452963314-b09f397a5c48?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1556228578-dd539282b964?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1614859324777-a1a950a37592?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1573461160327-b450ce3d8e7f?w=600&h=600&fit=crop"
  ],
  "Sunscreen": [
    "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1532947974358-a218d18d8d24?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1521223344201-d169ee4ad293?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1607602132700-68258e044027?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1617897903246-719242758050?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1609097434924-fb8e5eb3bcaf?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1567721913486-6585f069b332?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1585232004423-244e0e6904e3?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1622467827417-bbe2237067a9?w=600&h=600&fit=crop"
  ],
  "Toner": [
    "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1608979048467-6194eab1e943?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1594824476967-48c8b964f91b?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1600428877878-1a0fd85beda8?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1619451427882-6aaaded0cc61?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1598452963314-b09f397a5c48?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1631390149884-bd8f73ccbd2b?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1614859324777-a1a950a37592?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1573461160327-b450ce3d8e7f?w=600&h=600&fit=crop"
  ],
  "Eye Care": [
    "https://images.unsplash.com/photo-1556228578-dd539282b964?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1567721913486-6585f069b332?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1598452963314-b09f397a5c48?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1599305090598-fe179d501227?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1609097434924-fb8e5eb3bcaf?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1619451427882-6aaaded0cc61?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1600428877878-1a0fd85beda8?w=600&h=600&fit=crop"
  ],
  "Mask": [
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1608979048467-6194eab1e943?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1594824476967-48c8b964f91b?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1622467827417-bbe2237067a9?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1585232004423-244e0e6904e3?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1570194065650-d99fb4bb8024?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1631390149884-bd8f73ccbd2b?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1532947974358-a218d18d8d24?w=600&h=600&fit=crop"
  ]
};

// Track used image index per category so each product is unique
const _imgIdx = {};
function _getImg(cat) {
  if (!_imgIdx[cat]) _imgIdx[cat] = 0;
  const pool = _imgPool[cat] || _imgPool["Serum"];
  const img = pool[_imgIdx[cat] % pool.length];
  _imgIdx[cat]++;
  return img;
}

// ===== INITIAL HAND-CRAFTED PRODUCTS =====
const __initialProducts = [
  { id: 1, name: "Radiance Glow Serum", category: "Serum", price: 48, oldPrice: 62, image: _getImg("Serum"), badge: "best", rating: 4.9, reviews: 287, desc: "A potent vitamin C and niacinamide blend that brightens, evens skin tone, and boosts radiance.", features: ["Vitamin C + Niacinamide", "Brightens & evens tone", "Lightweight & fast-absorbing", "Suitable for all skin types"] },
  { id: 2, name: "Gentle Foam Cleanser", category: "Cleanser", price: 28, oldPrice: null, image: _getImg("Cleanser"), badge: "new", rating: 4.7, reviews: 193, desc: "A cloud-soft foaming cleanser that melts away impurities without stripping moisture.", features: ["Chamomile & Aloe Vera", "pH-balanced formula", "Removes impurities gently", "Non-drying"] },
  { id: 3, name: "Hydra Moisture Cream", category: "Moisturizer", price: 52, oldPrice: 65, image: _getImg("Moisturizer"), badge: "sale", rating: 4.8, reviews: 341, desc: "Ultra-hydrating cream with hyaluronic acid and squalane. Locks in 72-hour moisture for plump, dewy skin.", features: ["72-hour hydration", "Hyaluronic Acid + Squalane", "Non-comedogenic", "Dermatologist tested"] },
  { id: 4, name: "Solar Shield SPF 50+", category: "Sunscreen", price: 35, oldPrice: null, image: _getImg("Sunscreen"), badge: null, rating: 4.6, reviews: 156, desc: "Invisible broad-spectrum SPF 50+ that protects without the white cast.", features: ["SPF 50+ PA++++", "No white cast", "Blue light protection", "Water-resistant 80min"] },
  { id: 5, name: "Rose Petal Toner", category: "Toner", price: 32, oldPrice: 40, image: _getImg("Toner"), badge: "sale", rating: 4.7, reviews: 224, desc: "Alcohol-free toner with real rose petal extract and witch hazel.", features: ["100% real rose extract", "Alcohol-free", "Pore-minimizing", "pH-balancing"] },
  { id: 6, name: "Bright Eyes Cream", category: "Eye Care", price: 42, oldPrice: null, image: _getImg("Eye Care"), badge: "new", rating: 4.5, reviews: 98, desc: "Targeted eye cream with caffeine and peptides to reduce dark circles and puffiness.", features: ["Caffeine + Peptides", "Reduces dark circles", "Firms & smooths", "Fragrance-free"] },
  { id: 7, name: "Purifying Clay Mask", category: "Mask", price: 38, oldPrice: 48, image: _getImg("Mask"), badge: "best", rating: 4.8, reviews: 267, desc: "Deep-cleansing kaolin clay mask with green tea and charcoal.", features: ["Kaolin Clay + Charcoal", "Deep pore cleansing", "Green tea antioxidants", "Weekly treatment"] },
  { id: 8, name: "Vitamin E Night Serum", category: "Serum", price: 55, oldPrice: null, image: _getImg("Serum"), badge: null, rating: 4.9, reviews: 312, desc: "Overnight repair serum with vitamin E, retinol, and botanical oils.", features: ["Vitamin E + Retinol", "Overnight repair", "Anti-aging benefits", "Deeply nourishing"] },
  { id: 9, name: "Micellar Cleansing Water", category: "Cleanser", price: 22, oldPrice: null, image: _getImg("Cleanser"), badge: null, rating: 4.4, reviews: 178, desc: "No-rinse micellar water that gently removes makeup and sunscreen.", features: ["No-rinse formula", "Removes waterproof makeup", "No harsh rubbing", "Travel-friendly"] },
  { id: 10, name: "Barrier Repair Cream", category: "Moisturizer", price: 46, oldPrice: 58, image: _getImg("Moisturizer"), badge: "sale", rating: 4.7, reviews: 201, desc: "Ceramide-rich cream that repairs and strengthens the skin barrier.", features: ["5 types of Ceramides", "Barrier strengthening", "Soothes irritation", "Fragrance-free"] },
  { id: 11, name: "Mineral Glow Sunscreen", category: "Sunscreen", price: 39, oldPrice: null, image: _getImg("Sunscreen"), badge: "new", rating: 4.5, reviews: 134, desc: "100% mineral sunscreen with zinc oxide for reef-safe broad-spectrum protection.", features: ["100% Mineral (Zinc)", "Reef-safe", "Dewy finish", "Fragrance & oil free"] },
  { id: 12, name: "Hydrating Sheet Mask", category: "Mask", price: 8, oldPrice: 12, image: _getImg("Mask"), badge: null, rating: 4.3, reviews: 445, desc: "Single-use sheet mask soaked in hyaluronic acid and centella essence.", features: ["Single-use sheet", "Hyaluronic + Centella", "20-min treatment", "Instant hydration boost"] }
];

// ===== PRODUCT GENERATION ENGINE =====
const _brands = ["Aura", "Luna", "Clair", "Botanica", "Nova", "Zen", "Eden", "Silk", "Pure", "Lumina"];
const _catMeta = {
  "Serum": { prices: [45, 50, 55, 60, 65, 80], adjs: ["Brightening", "Hydrating", "Anti-Aging", "Plumping", "Firming", "Repairing", "Renewal", "Glow", "Retinol", "Peptide", "AHA", "BHA", "Niacinamide"] },
  "Cleanser": { prices: [22, 28, 35, 42, 18], adjs: ["Gentle", "Purifying", "Foaming", "Hydrating", "Exfoliating", "Balancing", "Gel", "Oil", "Cream", "Micellar", "Deep", "Daily", "Charcoal"] },
  "Moisturizer": { prices: [48, 52, 65, 80, 40], adjs: ["Deep", "Lightweight", "Intensive", "Soothing", "Nourishing", "Restorative", "Daily", "Night", "Gel", "Water", "Cloud", "Collagen", "Silk"] },
  "Sunscreen": { prices: [35, 40, 48, 55, 29], adjs: ["Daily", "Mineral", "Invisible", "Tinted", "Defense", "Sport", "Matte", "Dewy", "Aqua", "Ultra", "Shield", "Clear", "Tone-Up"] },
  "Toner": { prices: [28, 32, 38, 45, 24], adjs: ["Rose", "Clarifying", "Hydrating", "Balancing", "Pore-Refining", "Calming", "Essence", "AHA", "Rice", "Green Tea", "Witch Hazel", "Centella", "Aloe"] },
  "Eye Care": { prices: [42, 48, 55, 62, 38], adjs: ["Awakening", "Firming", "Depuffing", "Brightening", "Smoothing", "Peptide", "Lifting", "Retinol", "Caffeine", "Collagen", "Intensive", "Age-Defying", "Cooling"] },
  "Mask": { prices: [25, 30, 38, 45, 15], adjs: ["Clay", "Hydrating", "Sheet", "Overnight", "Enzyme", "Charcoal", "Glow", "Peel-Off", "Bubble", "Honey", "Turmeric", "Volcanic", "Cica"] }
};

const products = [...__initialProducts];
let _currentId = 13;

Object.keys(_catMeta).forEach(category => {
  const meta = _catMeta[category];
  const usedNames = new Set();
  for (let i = 0; i < 13; i++) {
    let name;
    do {
      const brand = _brands[(_currentId + i * 3) % _brands.length];
      const adj = meta.adjs[(i + _currentId) % meta.adjs.length];
      name = `${brand} ${adj} ${category}`;
    } while (usedNames.has(name));
    usedNames.add(name);
    const price = meta.prices[(_currentId + i) % meta.prices.length];
    const hasOld = (i % 3 === 0);
    const oldPrice = hasOld ? price + 8 + (i % 5) * 3 : null;
    const rating = Math.round((4.0 + ((i * 7 + _currentId) % 10) / 10) * 10) / 10;
    const reviews = 30 + ((i * 37 + _currentId * 13) % 470);
    const badges = [null, null, null, "new", null, "best", null, null, "sale", null, "new", null, "best"];
    products.push({
      id: _currentId++,
      name,
      category,
      price,
      oldPrice,
      image: _getImg(category),
      badge: hasOld && badges[i] === null ? "sale" : badges[i],
      rating,
      reviews,
      desc: `Experience the power of our ${name}. Crafted with the finest ingredients for lasting, visible results in your daily skincare routine.`,
      features: ["Cruelty-free & Vegan", "Clean ingredients", "Dermatologist tested", "Suitable for sensitive skin"]
    });
  }
});

const categories = [
  { name: "Serum", icon: "💧", count: products.filter(p => p.category === "Serum").length },
  { name: "Cleanser", icon: "🫧", count: products.filter(p => p.category === "Cleanser").length },
  { name: "Moisturizer", icon: "🧴", count: products.filter(p => p.category === "Moisturizer").length },
  { name: "Sunscreen", icon: "☀️", count: products.filter(p => p.category === "Sunscreen").length },
  { name: "Toner", icon: "🌹", count: products.filter(p => p.category === "Toner").length },
  { name: "Eye Care", icon: "👁️", count: products.filter(p => p.category === "Eye Care").length },
  { name: "Mask", icon: "🎭", count: products.filter(p => p.category === "Mask").length },
  { name: "All", icon: "✨", count: products.length }
];

const testimonials = [
  { name: "Sophia Chen", role: "Verified Buyer", text: "The Radiance Glow Serum completely transformed my skin in 2 weeks. My dark spots faded and my skin looks so luminous now. I can't live without it!", rating: 5, initial: "SC" },
  { name: "Amara Johnson", role: "Skincare Enthusiast", text: "I've tried dozens of moisturizers and the Hydra Moisture Cream is by far the best. My skin stays dewy all day without feeling heavy. Absolute perfection.", rating: 5, initial: "AJ" },
  { name: "Elena Rodriguez", role: "Beauty Blogger", text: "Clair's products are clean, effective, and luxurious. The Purifying Clay Mask is my holy grail — my pores have never looked this refined. 10/10 would recommend!", rating: 5, initial: "ER" }
];

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('clair_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('clair_wishlist')) || [];
let currentUser = JSON.parse(localStorage.getItem('clair_user')) || null;
let currentPage = 'home';
let currentCategory = 'All';
let searchQuery = '';
let detailQty = 1;

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  renderHome();
  renderProducts();
  updateCartBadge();
  updateWishlistBadge();
  updateUserUI();
  setupListeners();
  setupIntersectionObserver();
  applyTheme();
});

// ===== NAVIGATION =====
function navigateTo(page, data) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) {
    target.classList.add('active');
    currentPage = page;
  }
  // Update nav active state
  document.querySelectorAll('.nav a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });
  // Close mobile menu
  document.querySelector('.nav')?.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (page === 'products') renderProductsPage();
  if (page === 'cart') renderCartPage();
  if (page === 'checkout') renderCheckoutPage();
  if (page === 'wishlist') renderWishlistPage();
  if (page === 'detail' && data) renderDetailPage(data);
  if (page === 'login') renderLoginPage();
}

// ===== RENDER HOME PAGE =====
function renderHome() {
  // Categories
  const catGrid = document.getElementById('categories-grid');
  if (catGrid) {
    catGrid.innerHTML = categories.map(c => `
      <div class="category-card fade-in" onclick="navigateTo('products'); filterByCategory('${c.name}')">
        <div class="category-icon">${c.icon}</div>
        <div class="category-name">${c.name}</div>
        <div class="category-count">${c.count} products</div>
      </div>
    `).join('');
  }

  // Featured products
  const featured = products.filter(p => p.badge === 'best' || p.rating >= 4.8).slice(0, 4);
  const featGrid = document.getElementById('featured-grid');
  if (featGrid) {
    featGrid.innerHTML = featured.map(p => renderProductCard(p)).join('');
  }

  // Testimonials
  const testGrid = document.getElementById('testimonials-grid');
  if (testGrid) {
    testGrid.innerHTML = testimonials.map(t => `
      <div class="testimonial-card fade-in">
        <div class="testimonial-stars">${'★'.repeat(t.rating)}</div>
        <div class="testimonial-text">"${t.text}"</div>
        <div class="testimonial-author">
          <div class="testimonial-avatar">${t.initial}</div>
          <div>
            <div class="testimonial-name">${t.name}</div>
            <div class="testimonial-role">${t.role}</div>
          </div>
        </div>
      </div>
    `).join('');
  }
}

// ===== RENDER PRODUCT CARD =====
function renderProductCard(p) {
  const isWishlisted = wishlist.includes(p.id);
  const badgeHTML = p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge === 'best' ? 'Bestseller' : p.badge === 'sale' ? 'Sale' : 'New'}</span>` : '';

  return `
    <div class="product-card fade-in" data-id="${p.id}">
      ${badgeHTML}
      <div class="product-actions-overlay">
        <button class="overlay-btn ${isWishlisted ? 'wishlisted' : ''}" onclick="toggleWishlist(${p.id})" title="Wishlist">
          ${isWishlisted ? '❤️' : '🤍'}
        </button>
        <button class="overlay-btn" onclick="navigateTo('detail', ${p.id})" title="Quick View">👁️</button>
      </div>
      <div class="product-image-wrap" onclick="navigateTo('detail', ${p.id})">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </div>
      <div class="product-info">
        <div class="product-category-tag">${p.category}</div>
        <div class="product-name" onclick="navigateTo('detail', ${p.id})">${p.name}</div>
        <div class="product-price">
          <span class="price-current">$${p.price}</span>
          ${p.oldPrice ? `<span class="price-old">$${p.oldPrice}</span>` : ''}
        </div>
        <div class="product-rating">
          <span class="stars">${'★'.repeat(Math.floor(p.rating))}${p.rating % 1 ? '☆' : ''}</span>
          <span class="rating-count">(${p.reviews})</span>
        </div>
        <button class="add-cart-btn" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>
  `;
}

// ===== PRODUCTS PAGE =====
function renderProductsPage() {
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  let filtered = [...products];

  if (currentCategory !== 'All') {
    filtered = filtered.filter(p => p.category === currentCategory);
  }
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q)
    );
  }

  // Sort
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    const sortVal = sortSelect.value;
    if (sortVal === 'price-low') filtered.sort((a, b) => a.price - b.price);
    else if (sortVal === 'price-high') filtered.sort((a, b) => b.price - a.price);
    else if (sortVal === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    else if (sortVal === 'popular') filtered.sort((a, b) => b.reviews - a.reviews);
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><h3>No products found</h3><p>Try adjusting your filters or search terms.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => renderProductCard(p)).join('');
  setTimeout(() => setupIntersectionObserver(), 100);

  // Update product count
  const countEl = document.getElementById('product-count');
  if (countEl) countEl.textContent = `${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;
}

function filterByCategory(cat) {
  currentCategory = cat;
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.cat === cat);
  });
  renderProducts();
}

// ===== PRODUCT DETAIL =====
function renderDetailPage(productId) {
  const p = products.find(pr => pr.id === productId);
  if (!p) return;
  detailQty = 1;

  const container = document.getElementById('detail-content');
  if (!container) return;

  const isWishlisted = wishlist.includes(p.id);

  container.innerHTML = `
    <div class="product-detail-grid">
      <div class="detail-image-wrap">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="detail-info">
        <div class="detail-breadcrumb">
          <a href="#" onclick="navigateTo('home'); return false;">Home</a> /
          <a href="#" onclick="navigateTo('products'); return false;">Shop</a> /
          <span>${p.name}</span>
        </div>
        <div class="detail-category">${p.category}</div>
        <h1 class="detail-name">${p.name}</h1>
        <div class="product-rating" style="margin-bottom:16px">
          <span class="stars">${'★'.repeat(Math.floor(p.rating))}${p.rating % 1 ? '☆' : ''}</span>
          <span class="rating-count">${p.rating} (${p.reviews} reviews)</span>
        </div>
        <div class="detail-price">
          <span class="price-current">$${p.price}</span>
          ${p.oldPrice ? `<span class="price-old">$${p.oldPrice}</span>` : ''}
          ${p.oldPrice ? `<span style="background:#e85d5d;color:#fff;padding:4px 12px;border-radius:20px;font-size:12px;font-weight:700;">-${Math.round((1 - p.price / p.oldPrice) * 100)}%</span>` : ''}
        </div>
        <p class="detail-desc">${p.desc}</p>
        <ul class="detail-features">
          ${p.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
        <div class="qty-selector">
          <button class="qty-btn" onclick="changeQty(-1)">−</button>
          <div class="qty-display" id="qty-display">${detailQty}</div>
          <button class="qty-btn" onclick="changeQty(1)">+</button>
        </div>
        <div class="detail-actions">
          <button class="btn btn-primary" onclick="addToCart(${p.id}, detailQty)">Add to Cart — $${p.price}</button>
          <button class="btn btn-outline" onclick="toggleWishlist(${p.id})">
            ${isWishlisted ? '❤️ Wishlisted' : '🤍 Add to Wishlist'}
          </button>
        </div>
      </div>
    </div>
  `;
}

function changeQty(delta) {
  detailQty = Math.max(1, Math.min(10, detailQty + delta));
  const el = document.getElementById('qty-display');
  if (el) el.textContent = detailQty;
}

// ===== CART =====
function addToCart(productId, qty = 1) {
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty: qty });
  }
  saveCart();
  updateCartBadge();
  showToast('Added to cart!', 'success');
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartBadge();
  renderCartPage();
  showToast('Removed from cart', 'success');
}

function updateCartQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.qty = Math.max(1, item.qty + delta);
    saveCart();
    renderCartPage();
    updateCartBadge();
  }
}

function saveCart() { localStorage.setItem('clair_cart', JSON.stringify(cart)); }

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  if (badge) {
    badge.textContent = total;
    badge.style.display = total > 0 ? 'flex' : 'none';
  }
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const p = products.find(pr => pr.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function renderCartPage() {
  const container = document.getElementById('cart-content');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div style="font-size:64px;margin-bottom:20px">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Discover our curated collection of premium skincare essentials.</p>
        <button class="btn btn-primary" onclick="navigateTo('products')">Shop Now</button>
      </div>
    `;
    return;
  }

  const subtotal = getCartTotal();
  const shipping = subtotal > 75 ? 0 : 8;
  const total = subtotal + shipping;

  container.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items">
        ${cart.map(item => {
          const p = products.find(pr => pr.id === item.id);
          if (!p) return '';
          return `
            <div class="cart-item">
              <div class="cart-item-image"><img src="${p.image}" alt="${p.name}"></div>
              <div class="cart-item-info">
                <h4>${p.name}</h4>
                <p>${p.category}</p>
                <div class="qty-selector" style="margin-top:12px;margin-bottom:0">
                  <button class="qty-btn" onclick="updateCartQty(${p.id}, -1)">−</button>
                  <div class="qty-display">${item.qty}</div>
                  <button class="qty-btn" onclick="updateCartQty(${p.id}, 1)">+</button>
                </div>
              </div>
              <div class="cart-item-price">$${(p.price * item.qty).toFixed(2)}</div>
              <button class="cart-remove" onclick="removeFromCart(${p.id})" title="Remove">✕</button>
            </div>
          `;
        }).join('')}
      </div>
      <div class="cart-summary">
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
        <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? '<span style="color:var(--accent)">Free</span>' : '$' + shipping.toFixed(2)}</span></div>
        ${shipping > 0 ? `<p style="font-size:12px;color:var(--text-lighter);margin-top:4px">Free shipping on orders over $75</p>` : ''}
        <div class="summary-row total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
        <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:20px" onclick="navigateTo('checkout')">Proceed to Checkout</button>
        <button class="btn btn-outline" style="width:100%;justify-content:center;margin-top:10px" onclick="navigateTo('products')">Continue Shopping</button>
      </div>
    </div>
  `;
}

// ===== WISHLIST =====
function toggleWishlist(productId) {
  const idx = wishlist.indexOf(productId);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast('Removed from wishlist', 'success');
  } else {
    wishlist.push(productId);
    showToast('Added to wishlist!', 'success');
  }
  localStorage.setItem('clair_wishlist', JSON.stringify(wishlist));
  updateWishlistBadge();
  // Re-render current view
  if (currentPage === 'products') renderProducts();
  if (currentPage === 'home') { renderHome(); setTimeout(() => setupIntersectionObserver(), 100); }
  if (currentPage === 'wishlist') renderWishlistPage();
  if (currentPage === 'detail') {
    const detailContent = document.getElementById('detail-content');
    if (detailContent) {
      const cardEl = detailContent.querySelector('.detail-actions .btn-outline');
      if (cardEl) {
        const isW = wishlist.includes(productId);
        cardEl.innerHTML = isW ? '❤️ Wishlisted' : '🤍 Add to Wishlist';
      }
    }
  }
}

function updateWishlistBadge() {
  const badge = document.getElementById('wishlist-badge');
  if (badge) {
    badge.textContent = wishlist.length;
    badge.style.display = wishlist.length > 0 ? 'flex' : 'none';
  }
}

function renderWishlistPage() {
  const container = document.getElementById('wishlist-content');
  if (!container) return;

  if (wishlist.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div style="font-size:64px;margin-bottom:20px">💝</div>
        <h3>Your wishlist is empty</h3>
        <p>Save your favorite products to find them later.</p>
        <button class="btn btn-primary" onclick="navigateTo('products')">Explore Products</button>
      </div>
    `;
    return;
  }

  const wishProducts = products.filter(p => wishlist.includes(p.id));
  container.innerHTML = `
    <div class="products-grid">
      ${wishProducts.map(p => renderProductCard(p)).join('')}
    </div>
  `;
  setTimeout(() => setupIntersectionObserver(), 100);
}

// ===== CHECKOUT =====
function renderCheckoutPage() {
  const container = document.getElementById('checkout-content');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `<div class="empty-state"><h3>Nothing to checkout</h3><p>Your cart is empty.</p><button class="btn btn-primary" onclick="navigateTo('products')">Shop Now</button></div>`;
    return;
  }

  const subtotal = getCartTotal();
  const shipping = subtotal > 75 ? 0 : 8;
  const total = subtotal + shipping;

  container.innerHTML = `
    <div class="checkout-layout">
      <div>
        <div class="form-section">
          <h3>Contact Information</h3>
          <div class="form-grid">
            <div class="form-group"><label>First Name</label><input type="text" id="checkout-fname" placeholder="John" required></div>
            <div class="form-group"><label>Last Name</label><input type="text" id="checkout-lname" placeholder="Doe" required></div>
            <div class="form-group full"><label>Email</label><input type="email" id="checkout-email" placeholder="john@example.com" required></div>
            <div class="form-group full"><label>Phone</label><input type="tel" id="checkout-phone" placeholder="+1 (555) 123-4567"></div>
          </div>
        </div>
        <div class="form-section">
          <h3>Shipping Address</h3>
          <div class="form-grid">
            <div class="form-group full"><label>Address</label><input type="text" id="checkout-address" placeholder="123 Skincare Lane" required></div>
            <div class="form-group"><label>City</label><input type="text" id="checkout-city" placeholder="New York" required></div>
            <div class="form-group"><label>State</label><input type="text" id="checkout-state" placeholder="NY" required></div>
            <div class="form-group"><label>ZIP Code</label><input type="text" id="checkout-zip" placeholder="10001" required></div>
            <div class="form-group"><label>Country</label>
              <select id="checkout-country"><option>United States</option><option>Canada</option><option>United Kingdom</option><option>Australia</option></select>
            </div>
          </div>
        </div>
        <div class="form-section">
          <h3>Payment Method</h3>
          <div class="payment-options">
            <div class="payment-option selected" onclick="selectPayment(this)"><div class="payment-radio"></div><span>💳 Credit / Debit Card</span></div>
            <div class="payment-option" onclick="selectPayment(this)"><div class="payment-radio"></div><span>📱 Digital Wallet</span></div>
            <div class="payment-option" onclick="selectPayment(this)"><div class="payment-radio"></div><span>🏦 Bank Transfer</span></div>
          </div>
        </div>
      </div>
      <div class="cart-summary">
        <h3>Order Summary</h3>
        ${cart.map(item => {
          const p = products.find(pr => pr.id === item.id);
          if (!p) return '';
          return `<div class="summary-row"><span>${p.name} × ${item.qty}</span><span>$${(p.price * item.qty).toFixed(2)}</span></div>`;
        }).join('')}
        <div class="summary-row" style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border)"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
        <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span></div>
        <div class="summary-row total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
        <button class="btn btn-gold" style="width:100%;justify-content:center;margin-top:20px" onclick="placeOrder()">Place Order — $${total.toFixed(2)}</button>
      </div>
    </div>
  `;
}

function selectPayment(el) {
  document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
}

function placeOrder() {
  const fname = document.getElementById('checkout-fname')?.value;
  const email = document.getElementById('checkout-email')?.value;
  const address = document.getElementById('checkout-address')?.value;

  if (!fname || !email || !address) {
    showToast('Please fill in all required fields', 'error');
    return;
  }

  // Clear cart
  cart = [];
  saveCart();
  updateCartBadge();
  navigateTo('success');
}

// ===== LOGIN =====
function renderLoginPage() {
  const container = document.getElementById('login-content');
  if (!container) return;

  container.innerHTML = `
    <div class="login-page">
      <div class="login-card">
        <h2>Welcome Back</h2>
        <p class="login-sub">Sign in to your Clair account</p>
        <div class="form-group"><label>Email</label><input type="email" id="login-email" placeholder="you@example.com"></div>
        <div class="form-group"><label>Password</label><input type="password" id="login-password" placeholder="••••••••"></div>
        <button class="btn btn-primary" style="margin-top:12px" onclick="loginUser()">Sign In</button>
        <div class="login-divider">or</div>
        <button class="btn btn-outline" style="width:100%;justify-content:center" onclick="signupMode()">Create Account</button>
      </div>
    </div>
  `;
}

function loginUser() {
  const email = document.getElementById('login-email')?.value;
  const password = document.getElementById('login-password')?.value;

  if (!email || !password) {
    showToast('Please enter email and password', 'error');
    return;
  }

  currentUser = { email: email, name: email.split('@')[0] };
  localStorage.setItem('clair_user', JSON.stringify(currentUser));
  updateUserUI();
  showToast(`Welcome back, ${currentUser.name}!`, 'success');
  navigateTo('home');
}

function signupMode() {
  const container = document.getElementById('login-content');
  if (!container) return;

  container.innerHTML = `
    <div class="login-page">
      <div class="login-card">
        <h2>Create Account</h2>
        <p class="login-sub">Join the Clair skincare family</p>
        <div class="form-group"><label>Full Name</label><input type="text" id="signup-name" placeholder="Your name"></div>
        <div class="form-group"><label>Email</label><input type="email" id="signup-email" placeholder="you@example.com"></div>
        <div class="form-group"><label>Password</label><input type="password" id="signup-password" placeholder="••••••••"></div>
        <button class="btn btn-primary" style="margin-top:12px" onclick="signupUser()">Create Account</button>
        <div class="login-divider">or</div>
        <button class="btn btn-outline" style="width:100%;justify-content:center" onclick="renderLoginPage()">Sign In Instead</button>
      </div>
    </div>
  `;
}

function signupUser() {
  const name = document.getElementById('signup-name')?.value;
  const email = document.getElementById('signup-email')?.value;
  const password = document.getElementById('signup-password')?.value;

  if (!name || !email || !password) {
    showToast('Please fill in all fields', 'error');
    return;
  }

  currentUser = { email, name };
  localStorage.setItem('clair_user', JSON.stringify(currentUser));
  updateUserUI();
  showToast(`Welcome to Clair, ${name}!`, 'success');
  navigateTo('home');
}

function logoutUser() {
  currentUser = null;
  localStorage.removeItem('clair_user');
  updateUserUI();
  showToast('Logged out successfully', 'success');
}

function updateUserUI() {
  const userBtn = document.getElementById('user-btn');
  if (userBtn) {
    if (currentUser) {
      userBtn.innerHTML = `<span style="font-size:13px;font-weight:600">${currentUser.name.charAt(0).toUpperCase()}</span>`;
      userBtn.title = `Logged in as ${currentUser.name} — Click to logout`;
      userBtn.onclick = () => logoutUser();
    } else {
      userBtn.innerHTML = '👤';
      userBtn.title = 'Sign In';
      userBtn.onclick = () => navigateTo('login');
    }
  }
}

// ===== SEARCH =====
function handleSearch(e) {
  searchQuery = e.target.value;
  if (currentPage !== 'products') navigateTo('products');
  renderProducts();
}

// ===== DARK MODE =====
function toggleDarkMode() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  localStorage.setItem('clair_theme', isDark ? 'light' : 'dark');
  const btn = document.getElementById('theme-btn');
  if (btn) btn.innerHTML = isDark ? '🌙' : '☀️';
}

function applyTheme() {
  const saved = localStorage.getItem('clair_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  const btn = document.getElementById('theme-btn');
  if (btn) btn.innerHTML = saved === 'dark' ? '☀️' : '🌙';
}

// ===== TOAST =====
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✓' : '⚠'}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(100%)'; toast.style.transition = '0.4s ease'; setTimeout(() => toast.remove(), 400); }, 3000);
}

// ===== INTERSECTION OBSERVER =====
function setupIntersectionObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in:not(.visible)').forEach(el => observer.observe(el));
}

// ===== EVENT LISTENERS =====
function setupListeners() {
  // Hamburger
  document.getElementById('hamburger')?.addEventListener('click', () => {
    document.querySelector('.nav')?.classList.toggle('open');
  });

  // Search
  document.getElementById('search-input')?.addEventListener('input', handleSearch);

  // Sort
  document.getElementById('sort-select')?.addEventListener('change', renderProducts);

  // Newsletter
  document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Subscribed successfully! Welcome to Clair.', 'success');
    e.target.reset();
  });

  // ===== INTERACTIVE: Back to Top =====
  const backBtn = document.createElement('button');
  backBtn.className = 'back-to-top';
  backBtn.innerHTML = '↑';
  backBtn.title = 'Back to Top';
  backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(backBtn);

  window.addEventListener('scroll', () => {
    backBtn.classList.toggle('visible', window.scrollY > 400);
  });

  // ===== INTERACTIVE: Floating Particles in Hero =====
  createHeroParticles();

  // ===== INTERACTIVE: Product Card 3D Tilt =====
  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.product-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    card.classList.add('tilting');
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  document.addEventListener('mouseleave', (e) => {
    const card = e.target.closest?.('.product-card');
    if (card) {
      card.classList.remove('tilting');
      card.style.transform = '';
    }
  }, true);

  // Reset tilt on mouseout from card
  document.addEventListener('mouseout', (e) => {
    if (e.target.classList?.contains('product-card')) {
      e.target.classList.remove('tilting');
      e.target.style.transform = '';
    }
  });

  // ===== INTERACTIVE: Add to Cart Pulse Animation =====
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-cart-btn')) {
      e.target.classList.remove('pulsing');
      void e.target.offsetWidth; // reflow
      e.target.classList.add('pulsing');
      setTimeout(() => e.target.classList.remove('pulsing'), 600);
    }
  });

  // ===== INTERACTIVE: Quick View Modal on Overlay Eye Button =====
  document.addEventListener('click', (e) => {
    const eyeBtn = e.target.closest('.overlay-btn[title="Quick View"]');
    if (eyeBtn) {
      e.stopPropagation();
      e.preventDefault();
      const card = eyeBtn.closest('.product-card');
      const productId = parseInt(card?.dataset.id);
      if (productId) openQuickView(productId);
    }
  });

  // ===== INTERACTIVE: Animated Stats Counter =====
  setupStatsObserver();
}

// ===== HERO PARTICLES =====
function createHeroParticles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const container = document.createElement('div');
  container.className = 'hero-particles';
  hero.appendChild(container);

  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = 4 + Math.random() * 8;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (8 + Math.random() * 12) + 's';
    p.style.animationDelay = Math.random() * 8 + 's';
    container.appendChild(p);
  }
}

// ===== QUICK VIEW MODAL =====
function openQuickView(productId) {
  const p = products.find(pr => pr.id === productId);
  if (!p) return;

  // Remove any existing modal
  document.querySelector('.modal-overlay')?.remove();

  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  const isWishlisted = wishlist.includes(p.id);

  modal.innerHTML = `
    <div class="modal-content" style="position:relative">
      <button class="modal-close" onclick="closeQuickView()">✕</button>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:start">
        <div style="border-radius:var(--radius);overflow:hidden;aspect-ratio:1/1;background:var(--bg-alt)">
          <img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover">
        </div>
        <div>
          <div style="font-size:12px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:var(--accent);margin-bottom:8px">${p.category}</div>
          <h2 style="font-family:var(--font-heading);font-size:28px;margin-bottom:12px">${p.name}</h2>
          <div class="product-rating" style="margin-bottom:12px">
            <span class="stars">${'★'.repeat(Math.floor(p.rating))}${p.rating % 1 ? '☆' : ''}</span>
            <span class="rating-count">${p.rating} (${p.reviews} reviews)</span>
          </div>
          <div style="display:flex;align-items:center;gap:14px;margin-bottom:16px">
            <span class="price-current" style="font-size:24px">$${p.price}</span>
            ${p.oldPrice ? `<span class="price-old">$${p.oldPrice}</span>` : ''}
          </div>
          <p style="font-size:14px;color:var(--text-light);line-height:1.8;margin-bottom:24px">${p.desc}</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id}); closeQuickView();">Add to Cart</button>
            <button class="btn btn-outline btn-sm" onclick="toggleWishlist(${p.id}); closeQuickView();">${isWishlisted ? '❤️ Wishlisted' : '🤍 Wishlist'}</button>
            <button class="btn btn-outline btn-sm" onclick="closeQuickView(); navigateTo('detail', ${p.id});">View Full Details</button>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  // Click outside to close
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeQuickView();
  });
  // Animate in
  requestAnimationFrame(() => modal.classList.add('active'));
}

function closeQuickView() {
  const modal = document.querySelector('.modal-overlay');
  if (modal) {
    modal.classList.remove('active');
    setTimeout(() => modal.remove(), 350);
  }
}

// ===== ANIMATED STATS =====
function setupStatsObserver() {
  const statsSection = document.getElementById('stats-bar');
  if (!statsSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(statsSection);
}

function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const increment = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current.toLocaleString() + suffix;
    }, 25);
  });
}
