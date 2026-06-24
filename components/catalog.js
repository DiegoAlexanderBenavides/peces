// ================================================
//  catalog.js — Datos y renderizado de productos
//  Para agregar nuevos productos o categorías:
//  1. Agrega un objeto al array correspondiente
//  2. Crea una nueva sección en index.html con un id único
//  3. Llama a renderProducts(nuevaData, 'nuevo-grid')
// ================================================

import { addToCart } from './cart.js';

// ============ BASE DE DATOS DE PRODUCTOS ============
// 💡 ESCALABLE: Solo edita estos arrays para agregar / quitar productos.

export const PRODUCTS = {

  frescos: [
    {
      id: 'fresh-001',
      category: 'fresco',
      name: 'Tilapia Fresca Entera',
      desc: 'Tilapia fresca de crianza controlada. Lista para preparar a tu gusto.',
      price: 15000,
      unit: 'kg',
      badge: 'Popular',
      image: 'assets/peces_frescos.png',
      emoji: '🐟'
    },
    {
      id: 'fresh-002',
      category: 'fresco',
      name: 'Trucha Arcoíris Fresca',
      desc: 'Trucha de aguas frías de alta montaña, capturada en el día.',
      price: 22000,
      unit: 'kg',
      badge: 'Premium',
      image: null,
      emoji: '🐠'
    },
    {
      id: 'fresh-003',
      category: 'fresco',
      name: 'Cachama Fresca',
      desc: 'Cachama blanca fresca, ideal para sancochos y frituras. Sabor inigualable.',
      price: 13000,
      unit: 'kg',
      badge: null,
      image: null,
      emoji: '🐡'
    },
    {
      id: 'fresh-004',
      category: 'fresco',
      name: 'Filete de Bagre',
      desc: 'Filete limpio de bagre, sin espinas, listo para cocinar. Textura firme.',
      price: 28000,
      unit: 'kg',
      badge: 'Sin Espinas',
      image: null,
      emoji: '🐟'
    },
  ],

  ahumados: [
    {
      id: 'smoked-001',
      category: 'ahumado',
      name: 'Tilapia Ahumada Entera',
      desc: 'Ahumado artesanal con leña de manzano. Sabor profundo y textura perfecta.',
      price: 32000,
      unit: 'unidad',
      badge: 'Artesanal',
      image: 'assets/peces_ahumados.png',
      emoji: '💨'
    },
    {
      id: 'smoked-002',
      category: 'ahumado',
      name: 'Trucha Ahumada Premium',
      desc: 'Trucha ahumada en frío por 12 horas. Loncheada y lista para disfrutar.',
      price: 45000,
      unit: 'paquete 300g',
      badge: 'Premium',
      image: null,
      emoji: '🥩'
    },
    {
      id: 'smoked-003',
      category: 'ahumado',
      name: 'Filete de Bagre Ahumado',
      desc: 'Filete sin espinas, ahumado con madera de nogal. Ideal para pastas y ensaladas.',
      price: 38000,
      unit: 'paquete 250g',
      badge: null,
      image: null,
      emoji: '🍽️'
    },
    {
      id: 'smoked-004',
      category: 'ahumado',
      name: 'Combo Ahumados Mix',
      desc: 'Selección de 3 tipos de peces ahumados en un único empaque regalo. Perfecto para compartir.',
      price: 75000,
      unit: 'combo',
      badge: '🔥 Más Vendido',
      image: null,
      emoji: '🎁'
    },
  ],

  comederos: [
    {
      id: 'feed-001',
      category: 'comedero',
      name: 'Comedero Automático Basic',
      desc: 'Temporizador digital con 4 raciones diarias. Capacidad 200g de alimento. Ideal para estanques pequeños.',
      price: 85000,
      unit: 'unidad',
      badge: 'Más Económico',
      image: 'assets/comedero.png',
      emoji: '⏰'
    },
    {
      id: 'feed-002',
      category: 'comedero',
      name: 'Comedero Smart WiFi Pro',
      desc: 'Conectado a app móvil. Hasta 6 raciones diarias. Control de porciones exacto. Capacidad 500g.',
      price: 195000,
      unit: 'unidad',
      badge: 'SmartTech',
      image: null,
      emoji: '📱'
    },
    {
      id: 'feed-003',
      category: 'comedero',
      name: 'Dispensador Industrial 5kg',
      desc: 'Para granjas y estanques grandes. Motor silencioso de alta durabilidad. IP67. Programable por semana.',
      price: 480000,
      unit: 'unidad',
      badge: 'Industrial',
      image: null,
      emoji: '🏭'
    },
  ]

};

// ============ RENDERIZADOR DE TARJETAS ============
function formatPrice(price) {
  return '$' + price.toLocaleString('es-CO');
}

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card reveal';
  card.setAttribute('data-id', product.id);

  const imgContent = product.image
    ? `<img src="${product.image}" alt="${product.name}" loading="lazy" />`
    : `<div class="img-placeholder">
         <span>${product.emoji}</span>
         <span>Tu imagen aquí</span>
       </div>`;

  const badgeHTML = product.badge
    ? `<span class="product-card__badge">${product.badge}</span>`
    : '';

  card.innerHTML = `
    <div class="product-card__img-wrap">
      ${imgContent}
      ${badgeHTML}
    </div>
    <div class="product-card__body">
      <h3 class="product-card__name">${product.name}</h3>
      <p class="product-card__desc">${product.desc}</p>
      <div class="product-card__price">
        ${formatPrice(product.price)}
        <small>/ ${product.unit}</small>
      </div>
      <button class="product-card__add-btn" id="add-${product.id}" aria-label="Agregar ${product.name} al carrito">
        🛒 Agregar al Carrito
      </button>
    </div>
  `;

  card.querySelector('.product-card__add-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    addToCart(product);
  });

  return card;
}

export function renderProducts(products, gridId) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  grid.innerHTML = '';
  products.forEach(product => {
    grid.appendChild(createProductCard(product));
  });
}

export function initCatalog() {
  renderProducts(PRODUCTS.frescos, 'frescos-grid');
  renderProducts(PRODUCTS.ahumados, 'ahumados-grid');
  renderProducts(PRODUCTS.comederos, 'comederos-grid');
}
