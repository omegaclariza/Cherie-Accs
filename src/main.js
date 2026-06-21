import { products } from './products.js';
import { 
  getCart, 
  addToCart, 
  removeFromCart, 
  updateQuantity, 
  getCartTotal, 
  getCartCount, 
  registerUIUpdateCallback, 
  checkoutViaWhatsApp,
  showToast
} from './cart.js';
import { getStylistRecommendation } from './widget.js';

// DOM Elements
const mainHeader = document.getElementById('main-header');
const openCartBtn = document.getElementById('open-cart-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartOverlay = document.getElementById('cart-overlay');
const cartDrawer = document.getElementById('cart-drawer');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalAmount = document.getElementById('cart-total-amount');
const cartBadgeCount = document.getElementById('cart-badge-count');
const checkoutBtn = document.getElementById('checkout-btn');
const cartFooterSection = document.getElementById('cart-footer-section');

// Gated Auth & Profile Elements
const appWrapper = document.getElementById('app-wrapper');
const authPage = document.getElementById('auth-page');

const loginNavBtn = document.getElementById('login-nav-btn');
const userDropdown = document.getElementById('user-dropdown');
const profileAvatarBtn = document.getElementById('profile-avatar-btn');
const avatarInitial = document.getElementById('avatar-initial');
const userNameDisplay = document.getElementById('user-name-display');
const userEmailDisplay = document.getElementById('user-email-display');
const logoutBtn = document.getElementById('logout-btn');

const authTabLoginBtn = document.getElementById('auth-tab-login-btn');
const authTabRegisterBtn = document.getElementById('auth-tab-register-btn');
const authLoginForm = document.getElementById('auth-login-form');
const authRegisterForm = document.getElementById('auth-register-form');

const authLEmailInput = document.getElementById('auth-l-email');
const authLPasswordInput = document.getElementById('auth-l-password');
const authRNameInput = document.getElementById('auth-r-name');
const authREmailInput = document.getElementById('auth-r-email');
const authRPasswordInput = document.getElementById('auth-r-password');
const authRConfirmPasswordInput = document.getElementById('auth-r-confirm-password');

// Product Detail Modal Elements
const productModal = document.getElementById('product-modal');
const closeProductModalBtn = document.getElementById('close-product-modal-btn');
const pModalImg = document.getElementById('p-modal-img');
const pModalTitle = document.getElementById('p-modal-title');
const pModalPrice = document.getElementById('p-modal-price');
const pModalColorSelector = document.getElementById('p-modal-color-selector');
const pModalColorOptions = document.getElementById('p-modal-color-options');
const pModalDesc = document.getElementById('p-modal-desc');
const pModalSpecsList = document.getElementById('p-modal-specs-list');
const pModalAddBtn = document.getElementById('p-modal-add-btn');

// Checkout Form Modal Elements
const checkoutModal = document.getElementById('checkout-modal');
const closeCheckoutModalBtn = document.getElementById('close-checkout-modal-btn');
const checkoutForm = document.getElementById('checkout-form');

// Catalog & Filters
const categoryTabs = document.getElementById('category-tabs');
const productsCatalogGrid = document.getElementById('products-catalog-grid');

// Stylist Widget
const hairOptions = document.getElementById('hair-options');
const occasionOptions = document.getElementById('occasion-options');
const stylistRecommendation = document.getElementById('stylist-recommendation');
const recTitle = document.getElementById('rec-title');
const recDesc = document.getElementById('rec-desc');
const recProductsList = document.getElementById('rec-products-list');

// Active Product for Modal
let currentProduct = null;
let currentSelectedColor = '';

// Initialize Web App
document.addEventListener('DOMContentLoaded', () => {
  renderProducts('all');
  initFilters();
  initStylistWidget();
  initCartListeners();
  initScrollHeader();
  initLoginListeners();
  checkUserSession();
  
  // Register cart UI updater callback
  registerUIUpdateCallback(updateCartUI);
  
  // Perform initial UI render of cart
  updateCartUI();
});

// Header Scroll styling
function initScrollHeader() {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      mainHeader.classList.add('scrolled');
    } else {
      mainHeader.classList.remove('scrolled');
    }
  });
}

// Product Grid Rendering
function renderProducts(filter = 'all') {
  productsCatalogGrid.innerHTML = '';
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  
  filtered.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.id = `card-${product.id}`;
    
    const formattedPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(product.price);
    
    card.innerHTML = `
      <div class="product-img-container">
        <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
        <span class="product-badge">${product.category}</span>
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-footer">
          <span class="product-price">${formattedPrice}</span>
          <button class="add-cart-btn" aria-label="Tambah ${product.name} ke keranjang" data-id="${product.id}">
            <svg viewBox="0 0 24 24">
              <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    `;
    
    // Clicking anywhere on card except add button triggers detailed view modal
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.add-cart-btn')) {
        openProductDetails(product);
      }
    });
    
    // Add to cart click event
    card.querySelector('.add-cart-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(product);
    });
    
    productsCatalogGrid.appendChild(card);
  });
}

// Initialize Catalog Category Tabs
function initFilters() {
  categoryTabs.addEventListener('click', (e) => {
    const tab = e.target.closest('.tab-btn');
    if (!tab) return;
    
    // Set active tab styling
    categoryTabs.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    tab.classList.add('active');
    
    // Filter items
    const filterValue = tab.getAttribute('data-filter');
    renderProducts(filterValue);
  });
}

// Product Details Modal Logic
function openProductDetails(product) {
  currentProduct = product;
  currentSelectedColor = '';
  
  pModalImg.src = product.image;
  pModalImg.alt = product.name;
  pModalTitle.textContent = product.name;
  pModalPrice.textContent = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(product.price);
  pModalDesc.textContent = product.description;
  
  // Spec List
  pModalSpecsList.innerHTML = '';
  product.details.forEach(detail => {
    const li = document.createElement('li');
    li.className = 'specs-item';
    li.textContent = detail;
    pModalSpecsList.appendChild(li);
  });
  
  // Parse colors if available (expected line in details: "Warna: Muted Cream, Soft Sage, Terracotta, Dusty Pink" or similar)
  const colorDetail = product.details.find(d => d.startsWith('Warna:'));
  if (colorDetail) {
    pModalColorSelector.style.display = 'flex';
    pModalColorOptions.innerHTML = '';
    
    const colors = colorDetail.replace('Warna: ', '').split(', ');
    currentSelectedColor = colors[0]; // default selection
    
    colors.forEach((color, idx) => {
      const btn = document.createElement('button');
      btn.className = `color-option-btn ${idx === 0 ? 'active' : ''}`;
      btn.textContent = color;
      
      btn.addEventListener('click', () => {
        pModalColorOptions.querySelectorAll('.color-option-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentSelectedColor = color;
      });
      
      pModalColorOptions.appendChild(btn);
    });
  } else {
    pModalColorSelector.style.display = 'none';
  }
  
  productModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProductDetails() {
  productModal.classList.remove('active');
  document.body.style.overflow = '';
}

// Add to cart from Modal
pModalAddBtn.addEventListener('click', () => {
  if (currentProduct) {
    addToCart(currentProduct, currentSelectedColor);
    closeProductDetails();
  }
});

closeProductModalBtn.addEventListener('click', closeProductDetails);
productModal.addEventListener('click', (e) => {
  if (e.target === productModal) closeProductDetails();
});

// Interactive Stylist Widget Logic
function initStylistWidget() {
  const handleWidgetChange = () => {
    const hairLength = hairOptions.querySelector('.option-btn.active').getAttribute('data-value');
    const occasion = occasionOptions.querySelector('.option-btn.active').getAttribute('data-value');
    
    const recommendation = getStylistRecommendation(hairLength, occasion);
    
    // Display Recommendation
    recTitle.textContent = recommendation.title;
    recDesc.textContent = recommendation.description;
    
    // Display products
    recProductsList.innerHTML = '';
    const recProducts = products.filter(p => recommendation.recommendedProductIds.includes(p.id));
    
    recProducts.forEach(product => {
      const recCard = document.createElement('div');
      recCard.className = 'product-card';
      recCard.style.padding = '12px';
      
      const formattedPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(product.price);
      
      recCard.innerHTML = `
        <div class="product-img-container" style="border-radius: 8px;">
          <img src="${product.image}" alt="${product.name}" class="product-img">
        </div>
        <div class="product-info" style="padding: 12px 4px 4px;">
          <h4 class="product-name" style="font-size: 15px; height: 42px;">${product.name}</h4>
          <div class="product-footer" style="padding-top: 8px;">
            <span class="product-price" style="font-size: 14px;">${formattedPrice}</span>
            <button class="add-cart-btn rec-add-btn" aria-label="Tambah ke keranjang" data-id="${product.id}" style="width: 30px; height: 30px;">
              <svg viewBox="0 0 24 24" style="width: 14px; height: 14px;">
                <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      `;
      
      recCard.addEventListener('click', (e) => {
        if (!e.target.closest('.add-cart-btn')) {
          openProductDetails(product);
        }
      });
      
      recCard.querySelector('.rec-add-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(product);
      });
      
      recProductsList.appendChild(recCard);
    });
    
    stylistRecommendation.classList.add('show');
  };

  // Add click listeners to option buttons
  hairOptions.addEventListener('click', (e) => {
    const btn = e.target.closest('.option-btn');
    if (!btn) return;
    hairOptions.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    handleWidgetChange();
  });

  occasionOptions.addEventListener('click', (e) => {
    const btn = e.target.closest('.option-btn');
    if (!btn) return;
    occasionOptions.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    handleWidgetChange();
  });

  // Run once on load to show initial recommendation
  handleWidgetChange();
}

// Shopping Cart UI & Drawer Logic
function initCartListeners() {
  openCartBtn.addEventListener('click', () => {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  const closeCart = () => {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  closeCartBtn.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  // Open Checkout Form Modal
  checkoutBtn.addEventListener('click', () => {
    if (getCart().length === 0) return;
    closeCart();
    
    // Autofill name if user is logged in
    const activeUser = JSON.parse(localStorage.getItem('cherie_active_user')) || JSON.parse(sessionStorage.getItem('cherie_active_user'));
    if (activeUser) {
      document.getElementById('c-name').value = activeUser.name;
    }
    
    checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  // Close Checkout Modal
  const closeCheckout = () => {
    checkoutModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  closeCheckoutModalBtn.addEventListener('click', closeCheckout);
  checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) closeCheckout();
  });

  // Submit order form
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const customerInfo = {
      name: document.getElementById('c-name').value,
      phone: document.getElementById('c-phone').value,
      address: document.getElementById('c-address').value,
      courier: document.getElementById('c-courier').value
    };
    
    checkoutViaWhatsApp(customerInfo);
    closeCheckout();
  });
}

function updateCartUI() {
  const cart = getCart();
  const count = getCartCount();
  
  // Badge count animation
  cartBadgeCount.textContent = count;
  cartBadgeCount.classList.remove('bounce');
  void cartBadgeCount.offsetWidth; // Trigger DOM reflow
  cartBadgeCount.classList.add('bounce');

  cartItemsContainer.innerHTML = '';
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty-message">
        <span class="cart-empty-icon">🛍️</span>
        <p>Keranjang belanja kamu masih kosong.<br>Ayo cari aksesoris favoritmu!</p>
      </div>
    `;
    cartFooterSection.style.display = 'none';
    return;
  }
  
  cartFooterSection.style.display = 'flex';
  const total = getCartTotal();
  cartTotalAmount.textContent = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(total);
  
  cart.forEach(item => {
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    
    const colorBadge = item.selectedColor ? `<span class="cart-item-meta">Warna: ${item.selectedColor}</span>` : '';
    const formattedPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.price);
    
    itemEl.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-info">
        <h4 class="cart-item-name">${item.name}</h4>
        ${colorBadge}
        <span class="cart-item-price">${formattedPrice}</span>
      </div>
      <div class="cart-item-actions">
        <div class="qty-control">
          <button class="qty-btn minus-btn" aria-label="Kurangi jumlah" data-id="${item.id}" data-color="${item.selectedColor}">-</button>
          <span class="qty-num">${item.quantity}</span>
          <button class="qty-btn plus-btn" aria-label="Tambah jumlah" data-id="${item.id}" data-color="${item.selectedColor}">+</button>
        </div>
        <button class="remove-item-btn" aria-label="Hapus barang" data-id="${item.id}" data-color="${item.selectedColor}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    `;
    
    // Plus button click
    itemEl.querySelector('.plus-btn').addEventListener('click', () => {
      updateQuantity(item.id, item.selectedColor, 1);
    });
    
    // Minus button click
    itemEl.querySelector('.minus-btn').addEventListener('click', () => {
      updateQuantity(item.id, item.selectedColor, -1);
    });
    
    // Remove button click
    itemEl.querySelector('.remove-item-btn').addEventListener('click', () => {
      removeFromCart(item.id, item.selectedColor);
    });
    
    cartItemsContainer.appendChild(itemEl);
  });
}

// Database simulation: Initialize default users if not present
function getSimulatedUsers() {
  let users = JSON.parse(localStorage.getItem('cherie_users'));
  if (!users) {
    users = [
      { name: "Amelia S.", email: "amelia@example.com", password: "password123" },
      { name: "Clara D.", email: "clara@example.com", password: "password123" }
    ];
    localStorage.setItem('cherie_users', JSON.stringify(users));
  }
  return users;
}

// Check session on load
function checkUserSession() {
  const activeUser = JSON.parse(localStorage.getItem('cherie_active_user')) || JSON.parse(sessionStorage.getItem('cherie_active_user'));
  if (activeUser) {
    setLoggedInState(activeUser);
    appWrapper.style.display = 'block';
    authPage.style.display = 'none';
    document.body.style.overflow = '';
  } else {
    setLoggedOutState();
    appWrapper.style.display = 'none';
    authPage.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

// Set UI to logged in state
function setLoggedInState(user) {
  loginNavBtn.style.display = 'none';
  userDropdown.style.display = 'block';
  avatarInitial.textContent = user.name ? user.name.charAt(0).toUpperCase() : 'U';
  userNameDisplay.textContent = user.name || 'User';
  userEmailDisplay.textContent = user.email || '';
}

// Set UI to logged out state
function setLoggedOutState() {
  loginNavBtn.style.display = 'block';
  userDropdown.style.display = 'none';
}

function initLoginListeners() {
  // Ensure default users exist
  getSimulatedUsers();

  // Mobile/click toggle for user dropdown
  profileAvatarBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    userDropdown.classList.toggle('active');
  });

  document.addEventListener('click', () => {
    userDropdown.classList.remove('active');
  });

  // Tab switcher
  authTabLoginBtn.addEventListener('click', () => switchToTab('login'));
  authTabRegisterBtn.addEventListener('click', () => switchToTab('register'));

  function switchToTab(tab) {
    if (tab === 'login') {
      authTabLoginBtn.classList.add('active');
      authTabRegisterBtn.classList.remove('active');
      authLoginForm.classList.add('active');
      authRegisterForm.classList.remove('active');
    } else {
      authTabLoginBtn.classList.remove('active');
      authTabRegisterBtn.classList.add('active');
      authLoginForm.classList.remove('active');
      authRegisterForm.classList.add('active');
    }
  }

  // Handle Login form submit
  authLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = authLEmailInput.value.trim().toLowerCase();
    const password = authLPasswordInput.value;
    const rememberMe = document.getElementById('auth-l-remember').checked;

    const users = getSimulatedUsers();
    const foundUser = users.find(u => u.email.toLowerCase() === email && u.password === password);

    if (foundUser) {
      // Save session
      const userSession = { name: foundUser.name, email: foundUser.email };
      if (rememberMe) {
        localStorage.setItem('cherie_active_user', JSON.stringify(userSession));
      } else {
        sessionStorage.setItem('cherie_active_user', JSON.stringify(userSession));
      }

      checkUserSession();
      showToast(`Selamat datang kembali, ${foundUser.name}! 💕`);
    } else {
      showToast("Email atau kata sandi salah. ❌");
    }
  });

  // Handle Register form submit
  authRegisterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = authRNameInput.value.trim();
    const email = authREmailInput.value.trim().toLowerCase();
    const password = authRPasswordInput.value;
    const confirmPassword = authRConfirmPasswordInput.value;

    // Validation
    if (password !== confirmPassword) {
      showToast("Konfirmasi kata sandi tidak cocok. ❌");
      return;
    }

    const users = getSimulatedUsers();
    const emailExists = users.some(u => u.email.toLowerCase() === email);

    if (emailExists) {
      showToast("Email sudah terdaftar. Gunakan email lain atau silakan masuk. ❌");
      return;
    }

    // Save new user
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('cherie_users', JSON.stringify(users));

    showToast("Pendaftaran berhasil! Silakan masuk dengan akun baru Anda. ✨");
    
    // Switch to login tab and prefill email
    authRegisterForm.reset();
    switchToTab('login');
    authLEmailInput.value = email;
    authLPasswordInput.focus();
  });

  // Handle Logout
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('cherie_active_user');
    sessionStorage.removeItem('cherie_active_user');
    checkUserSession();
    showToast("Anda telah keluar. Sampai jumpa lagi! 👋");
  });
}
