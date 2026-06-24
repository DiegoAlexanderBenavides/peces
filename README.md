# AquaRed 🐟 — Tienda Premium de Peces

Sitio web de venta de peces frescos, peces ahumados, comederos automáticos y asesoría para crianza de peces.

## 🚀 Estructura del Proyecto

```
peces/
├── index.html              # Página principal
├── styles.css              # Estilos (Negro brillante + Rojo)
├── app.js                  # Punto de entrada JS (ES6 Modules)
├── README.md
├── assets/
│   ├── peces_frescos.png
│   ├── peces_ahumados.png
│   ├── comedero.png
│   └── asesoria.png
└── components/
    ├── catalog.js          # Catálogo de productos y renderizado
    └── cart.js             # Lógica del carrito de compras
```

## 🎨 Diseño

- **Colores**: Negro brillante `#080808` + Rojo vibrante `#e50914`
- **Fuentes**: Outfit + Space Grotesk (Google Fonts)
- **Efectos**: Glassmorphism, glow rojo, animaciones suaves, partículas flotantes

## 🛒 Funcionalidades

- ✅ Catálogo de **Peces Frescos** con 4 productos
- ✅ Catálogo de **Peces Ahumados** con 4 productos
- ✅ Sección de **Comederos Automáticos** con características
- ✅ **Asesoría para crianza** con formulario de contacto
- ✅ **Carrito lateral deslizante** con persistencia en localStorage
- ✅ **Integración con WhatsApp** para enviar pedidos y consultas
- ✅ Diseño **100% responsivo** (móvil, tablet, escritorio)
- ✅ Animaciones al hacer scroll (IntersectionObserver)

## ➕ Cómo Agregar Nuevos Productos

Edita el archivo `components/catalog.js` y agrega un objeto al array correspondiente:

```js
{
  id: 'fresh-005',          // ID único
  category: 'fresco',       // fresco | ahumado | comedero
  name: 'Nuevo Pez',
  desc: 'Descripción breve',
  price: 20000,             // Precio en COP
  unit: 'kg',
  badge: 'Nuevo',           // o null para sin badge
  image: 'assets/mi-foto.png',  // o null para placeholder
  emoji: '🐟'
}
```

## 📱 Configurar WhatsApp

En `app.js` y `components/cart.js`, cambia el número:
```js
const PHONE = '573001234567'; // Tu número con código de país sin +
```

## 🌐 Ver Localmente

Abre `index.html` directamente en tu navegador. Para módulos ES6, usa un servidor local:
```bash
npx serve .
```
