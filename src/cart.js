// Cart state management and WhatsApp Checkout integration

let cart = JSON.parse(localStorage.getItem('cherie_cart')) || [];

export function getCart() {
  return cart;
}

export function saveCart() {
  localStorage.setItem('cherie_cart', JSON.stringify(cart));
  updateCartUI();
}

export function addToCart(product, selectedColor = '') {
  const existingItemIndex = cart.findIndex(
    item => item.id === product.id && item.selectedColor === selectedColor
  );

  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += 1;
  } else {
    let defaultColor = '';
    const colorDetail = product.details.find(d => d.startsWith('Warna:'));
    if (colorDetail) {
      defaultColor = colorDetail.replace('Warna: ', '').split(', ')[0];
    }
    cart.push({
      ...product,
      quantity: 1,
      selectedColor: selectedColor || defaultColor
    });
  }
  
  saveCart();
  showToast(`${product.name} berhasil ditambahkan! ✨`);
}

export function removeFromCart(productId, selectedColor) {
  cart = cart.filter(item => !(item.id === productId && item.selectedColor === selectedColor));
  saveCart();
}

export function updateQuantity(productId, selectedColor, delta) {
  const itemIndex = cart.findIndex(
    item => item.id === productId && item.selectedColor === selectedColor
  );

  if (itemIndex > -1) {
    cart[itemIndex].quantity += delta;
    if (cart[itemIndex].quantity <= 0) {
      cart.splice(itemIndex, 1);
    }
    saveCart();
  }
}

export function clearCart() {
  cart = [];
  saveCart();
}

export function getCartTotal() {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

export function getCartCount() {
  return cart.reduce((count, item) => count + item.quantity, 0);
}

// Visual Toast notification helper
export function showToast(message) {
  const existingToast = document.querySelector('.cherie-toast');
  if (existingToast) {
    existingToast.remove();
  }

  const toast = document.createElement('div');
  toast.className = 'cherie-toast';
  toast.innerHTML = message;
  document.body.appendChild(toast);

  // Trigger animation reflow
  setTimeout(() => toast.classList.add('show'), 10);

  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// Function to compile order details and open WhatsApp
export function checkoutViaWhatsApp(customerInfo) {
  if (cart.length === 0) {
    alert('Keranjang belanja Anda masih kosong.');
    return;
  }

  let message = `*Halo Chérie Accs!* ✨\n\nSaya ingin memesan aksesoris cantik berikut:\n\n`;

  cart.forEach((item, index) => {
    const colorStr = item.selectedColor ? ` (${item.selectedColor})` : '';
    const formattedItemPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.price);
    const formattedItemTotal = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.price * item.quantity);
    
    message += `${index + 1}. *${item.name}*${colorStr}\n`;
    message += `   Qty: ${item.quantity} x ${formattedItemPrice} = *${formattedItemTotal}*\n\n`;
  });

  const formattedGrandTotal = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(getCartTotal());
  message += `*Total Pesanan:* ${formattedGrandTotal}\n\n`;
  message += `*Data Pengiriman:*\n`;
  message += `- *Nama:* ${customerInfo.name}\n`;
  message += `- *No. HP/WA:* ${customerInfo.phone}\n`;
  message += `- *Alamat Lengkap:* ${customerInfo.address}\n`;
  message += `- *Ekspedisi Pilihan:* ${customerInfo.courier}\n\n`;
  message += `Terima kasih! Ditunggu konfirmasi pembayarannya 💕`;

  const encodedMessage = encodeURIComponent(message);
  // Using Chérie Accs WhatsApp number (e.g. dummy Indonesian mobile business number: +628123456789)
  const whatsappNumber = '628123456789'; 
  const waUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  
  // Open WhatsApp in a new tab
  window.open(waUrl, '_blank');
}

// Callback for UI updates, set in main.js
let uiUpdateCallback = () => {};
export function registerUIUpdateCallback(callback) {
  uiUpdateCallback = callback;
}

function updateCartUI() {
  uiUpdateCallback();
}
