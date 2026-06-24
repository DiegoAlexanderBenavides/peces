// ================================================
//  app.js — Punto de entrada principal
//  Inicializa todos los módulos y eventos globales
// ================================================

import { initCatalog } from './components/catalog.js';
import { initCart, sendWhatsApp } from './components/cart.js';

// ============ TOAST NOTIFICATION ============
export function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ============ NAVBAR ============
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger-btn');
  const nav = document.getElementById('main-nav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  }, { passive: true });

  hamburger?.addEventListener('click', () => {
    nav?.classList.toggle('open');
  });

  // Cierra el menú móvil al hacer click en un link
  nav?.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

// ============ CARRITO PANEL ============
function initCartPanel() {
  const toggleBtn = document.getElementById('cart-toggle-btn');
  const closeBtn = document.getElementById('cart-close-btn');
  const panel = document.getElementById('cart-panel');
  const overlay = document.getElementById('cart-overlay');
  const emptyLink = document.getElementById('cart-empty-link');
  const whatsappBtn = document.getElementById('cart-whatsapp-btn');

  function openCart() {
    panel?.classList.add('open');
    overlay?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    panel?.classList.remove('open');
    overlay?.classList.remove('active');
    document.body.style.overflow = '';
  }

  toggleBtn?.addEventListener('click', openCart);
  closeBtn?.addEventListener('click', closeCart);
  overlay?.addEventListener('click', closeCart);
  whatsappBtn?.addEventListener('click', sendWhatsApp);

  emptyLink?.addEventListener('click', closeCart);

  // Cierra con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCart();
  });
}

// ============ FORMULARIO DE ASESORÍA ============
function initAsesoriaForm() {
  const form = document.getElementById('asesoria-form');
  const successEl = document.getElementById('form-success');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name')?.value.trim();
    const phone = document.getElementById('form-phone')?.value.trim();
    const email = document.getElementById('form-email')?.value.trim();

    if (!name || !phone || !email) {
      showToast('⚠️ Por favor completa los campos requeridos.');
      return;
    }

    // Construir mensaje de WhatsApp para la solicitud de asesoría
    const type = document.getElementById('form-type')?.value || 'No especificado';
    const message = document.getElementById('form-message')?.value || '';
    const PHONE = '573000000000'; // ← Cambia este número por el tuyo

    const waMsg = `🐟 *Solicitud de Asesoría - AquaRed*\n\n👤 *Nombre:* ${name}\n📞 *Teléfono:* ${phone}\n📧 *Email:* ${email}\n🐠 *Tipo de crianza:* ${type}\n\n📝 *Consulta:*\n${message}`;

    // Muestra el mensaje de éxito
    if (successEl) successEl.hidden = false;
    form.reset();
    showToast('✅ Solicitud enviada con éxito');

    // Abre WhatsApp después de un breve delay
    setTimeout(() => {
      window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(waMsg)}`, '_blank');
    }, 800);
  });
}

// ============ SCROLL REVEAL ANIMATION ============
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  // Observar nuevos elementos después de que el catálogo se renderice
  function observeRevealElements() {
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
      observer.observe(el);
    });
  }

  // Observar elementos del DOM inicial
  observeRevealElements();

  // Re-observar después de que los productos se rendericen
  setTimeout(observeRevealElements, 300);
}

// ============ PARTÍCULAS DEL HERO ============
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      --dur: ${4 + Math.random() * 8}s;
      --delay: ${Math.random() * 6}s;
      width: ${1 + Math.random() * 3}px;
      height: ${1 + Math.random() * 3}px;
      opacity: ${0.2 + Math.random() * 0.5};
    `;
    container.appendChild(p);
  }
}

// ============ SMOOTH ACTIVE NAV LINKS ============
function initActiveLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => observer.observe(s));
}

// ============ ARRANQUE ============
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initCartPanel();
  initAsesoriaForm();
  initCatalog();       // Renderiza todos los productos
  initCart();          // Inicializa carrito desde localStorage
  initScrollReveal();
  initParticles();
  initActiveLinks();

  console.log('🐟 AquaRed - Tienda iniciada correctamente.');
  console.log('💡 Para agregar productos, edita: components/catalog.js');
});
