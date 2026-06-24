// ================================================
//  cart.js — Carrito de compras
//  Gestiona estado, localStorage y renderizado del panel.
// ================================================

import { showToast } from '../app.js';

// ============ ESTADO DEL CARRITO ============
const STORAGE_KEY = 'aquared_cart';

let cartItems = loadCartFromStorage();

function loadCartFromStorage() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
}

// ============ OPERACIONES DEL CARRITO ============
export function addToCart(product) {
  const existing = cartItems.find(i => i.id === product.id);
  if (existing) {
    existing.qty++;
  } else {
    cartItems.push({ ...product, qty: 1 });
  }
  saveCart();
  renderCart();
  updateCartCount();
  showToast(`✅ ${product.name} agregado`);

  // Animación del botón
  const btn = document.getElementById(`add-${product.id}`);
  if (btn) {
    btn.textContent = '✅ Agregado!';
    btn.style.background = 'linear-gradient(135deg, #16a34a, #15803d)';
    setTimeout(() => {
      btn.textContent = '🛒 Agregar al Carrito';
      btn.style.background = '';
    }, 1500);
  }
}

export function removeFromCart(productId) {
  cartItems = cartItems.filter(i => i.id !== productId);
  saveCart();
  renderCart();
  updateCartCount();
}

export function changeQty(productId, delta) {
  const item = cartItems.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
    renderCart();
    updateCartCount();
  }
}

export function getCartTotal() {
  return cartItems.reduce((total, item) => total + item.price * item.qty, 0);
}

export function getCartCount() {
  return cartItems.reduce((total, item) => total + item.qty, 0);
}

// ============ RENDERIZADO DEL CARRITO ============
export function renderCart() {
  const container = document.getElementById('cart-items');
  const emptyEl = document.getElementById('cart-empty');
  const footerEl = document.getElementById('cart-footer');
  const totalEl = document.getElementById('cart-total-price');

  if (!container) return;

  if (cartItems.length === 0) {
    if (emptyEl) emptyEl.hidden = false;
    if (footerEl) footerEl.hidden = true;
    // Limpia ítems previos excepto el empty state
    Array.from(container.children).forEach(child => {
      if (!child.id || child.id !== 'cart-empty') child.remove();
    });
    return;
  }

  if (emptyEl) emptyEl.hidden = true;
  if (footerEl) footerEl.hidden = false;

  // Limpiar y re-renderizar
  container.innerHTML = '';

  cartItems.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <img class="cart-item__img" 
           src="${item.image || ''}" 
           alt="${item.name}"
           onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'"
           ${item.image ? '' : 'style="display:none"'}
      />
      <div class="cart-item__img" style="display:${item.image ? 'none' : 'flex'}; align-items:center; justify-content:center; font-size:2rem; background:var(--black-5); border-radius:8px;">
        ${item.emoji}
      </div>
      <div class="cart-item__info">
        <div class="cart-item__name" title="${item.name}">${item.name}</div>
        <div class="cart-item__price">$${(item.price * item.qty).toLocaleString('es-CO')}</div>
        <div class="cart-item__controls">
          <button class="qty-btn" id="qty-minus-${item.id}" aria-label="Reducir cantidad">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" id="qty-plus-${item.id}" aria-label="Aumentar cantidad">+</button>
        </div>
      </div>
      <button class="cart-item__remove" id="remove-${item.id}" title="Eliminar" aria-label="Eliminar ${item.name}">✕</button>
    `;

    el.querySelector(`#qty-minus-${item.id}`).addEventListener('click', () => changeQty(item.id, -1));
    el.querySelector(`#qty-plus-${item.id}`).addEventListener('click', () => changeQty(item.id, 1));
    el.querySelector(`#remove-${item.id}`).addEventListener('click', () => removeFromCart(item.id));

    container.appendChild(el);
  });

  if (totalEl) {
    totalEl.textContent = '$' + getCartTotal().toLocaleString('es-CO');
  }
}

// ============ CONTADOR DEL ICONO ============
export function updateCartCount() {
  const countEl = document.getElementById('cart-count');
  if (!countEl) return;
  const count = getCartCount();
  countEl.textContent = count;
  if (count > 0) {
    countEl.classList.add('visible');
  } else {
    countEl.classList.remove('visible');
  }
}

// ============ WHATSAPP ============
export function sendWhatsApp() {
  if (cartItems.length === 0) return;

  const PHONE = '573000000000'; // ← Cambia este número por el tuyo

  let message = '🐟 *Pedido AquaRed*\n\n';
  cartItems.forEach(item => {
    message += `• ${item.name} x${item.qty} — $${(item.price * item.qty).toLocaleString('es-CO')}\n`;
  });
  message += `\n💰 *Total: $${getCartTotal().toLocaleString('es-CO')}*\n\n¡Hola! Me gustaría confirmar este pedido. 🙌`;

  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

// ============ INICIALIZACIÓN ============
export function initCart() {
  renderCart();
  updateCartCount();
}
