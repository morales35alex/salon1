// ── Esperanza Beauty Salon ──

const WHATSAPP = '50489081794';
const WA_BASE = `https://wa.me/${WHATSAPP}`;

// ── DATA: Servicios ──
const SERVICIOS = [
  {
    id: 1, nombre: "Corte de Cabello",
    descripcion: "Corte profesional personalizado según tu estilo y tipo de cabello. Incluye lavado y secado.",
    precio: "L. 250", duracion: "45 min", imagen: "images/service_hair.png", categoria: "cabello"
  },
  {
    id: 2, nombre: "Coloración Completa",
    descripcion: "Cambio de color, mechas, balayage o técnicas de iluminación para renovar tu look.",
    precio: "L. 800", duracion: "2 horas", imagen: "images/service_color.png", categoria: "cabello"
  },
  {
    id: 3, nombre: "Manicure & Pedicure",
    descripcion: "Servicio completo de uñas con esmaltado, diseño y cuidado de cutículas.",
    precio: "L. 350", duracion: "1 hora", imagen: "images/service_nails.png", categoria: "uñas"
  },
  {
    id: 4, nombre: "Tratamiento Facial",
    descripcion: "Limpieza profunda, hidratación y rejuvenecimiento facial con productos premium.",
    precio: "L. 500", duracion: "1 hora", imagen: "images/service_facial.png", categoria: "facial"
  },
  {
    id: 5, nombre: "Maquillaje Profesional",
    descripcion: "Maquillaje para eventos especiales, bodas, quinceañeras y sesiones fotográficas.",
    precio: "L. 600", duracion: "1.5 horas", imagen: "images/service_hair.png", categoria: "maquillaje"
  },
  {
    id: 6, nombre: "Alisado Keratina",
    descripcion: "Tratamiento de keratina para un cabello liso, brillante y libre de frizz por hasta 3 meses.",
    precio: "L. 1,200", duracion: "3 horas", imagen: "images/service_color.png", categoria: "cabello"
  },
  {
    id: 7, nombre: "Uñas Acrílicas",
    descripcion: "Aplicación de uñas acrílicas con diseño personalizado y acabado de alta calidad.",
    precio: "L. 450", duracion: "1.5 horas", imagen: "images/service_nails.png", categoria: "uñas"
  },
  {
    id: 8, nombre: "Depilación con Cera",
    descripcion: "Depilación profesional con cera de alta calidad para diferentes zonas del cuerpo.",
    precio: "L. 200", duracion: "30 min", imagen: "images/service_facial.png", categoria: "corporal"
  }
];

// ── DATA: Artículos / Productos ──
const ARTICULOS = [
  {
    id: 1, nombre: "Shampoo Reparador Profesional",
    descripcion: "Shampoo con keratina y aceite de argán para cabello dañado. Repara y fortalece desde la raíz.",
    precio: "L. 320", marca: "L'Oréal Professionnel", imagen: "images/product_haircare.png",
    categoria: "cabello", disponible: true
  },
  {
    id: 2, nombre: "Acondicionador Hidratante",
    descripcion: "Acondicionador de hidratación profunda que deja el cabello suave, sedoso y manejable.",
    precio: "L. 280", marca: "L'Oréal Professionnel", imagen: "images/product_haircare.png",
    categoria: "cabello", disponible: true
  },
  {
    id: 3, nombre: "Sérum Capilar Anti-Frizz",
    descripcion: "Sérum de alta potencia que controla el frizz y aporta brillo espejo al cabello.",
    precio: "L. 450", marca: "Moroccanoil", imagen: "images/product_haircare.png",
    categoria: "cabello", disponible: true
  },
  {
    id: 4, nombre: "Mascarilla Capilar Nutritiva",
    descripcion: "Tratamiento intensivo con vitaminas y proteínas para restaurar la vitalidad del cabello.",
    precio: "L. 380", marca: "Kérastase", imagen: "images/product_haircare.png",
    categoria: "cabello", disponible: true
  },
  {
    id: 5, nombre: "Esmalte Semi-permanente",
    descripcion: "Esmalte de larga duración con acabado gel. Disponible en más de 30 colores vibrantes.",
    precio: "L. 180", marca: "OPI", imagen: "images/service_nails.png",
    categoria: "uñas", disponible: true
  },
  {
    id: 6, nombre: "Crema Facial Hidratante",
    descripcion: "Crema de día con protección SPF 30 y ácido hialurónico para una piel radiante.",
    precio: "L. 520", marca: "La Roche-Posay", imagen: "images/service_facial.png",
    categoria: "facial", disponible: true
  },
  {
    id: 7, nombre: "Aceite de Argán Puro",
    descripcion: "Aceite 100% orgánico para cabello y piel. Hidrata, nutre y protege contra el calor.",
    precio: "L. 350", marca: "Moroccanoil", imagen: "images/product_haircare.png",
    categoria: "cabello", disponible: true
  },
  {
    id: 8, nombre: "Kit de Brochas Profesionales",
    descripcion: "Set de 12 brochas de maquillaje profesional con estuche de cuero sintético premium.",
    precio: "L. 650", marca: "MAC Cosmetics", imagen: "images/service_facial.png",
    categoria: "maquillaje", disponible: false
  }
];

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  renderServices(SERVICIOS);
  initFilters(SERVICIOS);
  renderProducts(ARTICULOS);
  initNav();
  initScrollAnimations();
});

// ── RENDER SERVICES ──
function renderServices(data) {
  const grid = document.getElementById('services-grid');
  if (!grid) return;
  grid.innerHTML = data.map(s => `
    <div class="service-card fade-in" data-cat="${s.categoria}">
      <div class="card-img"><img src="${s.imagen}" alt="${s.nombre}" loading="lazy"></div>
      <div class="card-body">
        <h3>${s.nombre}</h3>
        <p>${s.descripcion}</p>
        <div class="card-meta">
          <span class="card-price">${s.precio}</span>
          <span class="card-duration"><i class="fas fa-clock"></i> ${s.duracion}</span>
        </div>
        <button class="card-btn" onclick="agendarServicio('${s.nombre}','${s.precio}')">
          <i class="fab fa-whatsapp"></i> Agendar Cita
        </button>
      </div>
    </div>
  `).join('');
  initScrollAnimations();
}

function initFilters(data) {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      const filtered = cat === 'todos' ? data : data.filter(s => s.categoria === cat);
      renderServices(filtered);
    });
  });
}

// ── RENDER PRODUCTS ──
function renderProducts(data) {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  grid.innerHTML = data.map(p => `
    <div class="product-card fade-in">
      <div class="card-img"><img src="${p.imagen}" alt="${p.nombre}" loading="lazy"></div>
      <div class="card-body">
        <div class="card-brand">${p.marca}</div>
        <h3>${p.nombre}</h3>
        <p>${p.descripcion}</p>
        <div class="card-footer">
          <span class="card-price">${p.precio}</span>
          <span class="badge-stock ${p.disponible ? 'in' : 'out'}">${p.disponible ? 'Disponible' : 'Agotado'}</span>
        </div>
        <button class="card-btn" onclick="consultarProducto('${p.nombre}','${p.precio}')" ${!p.disponible ? 'disabled style="opacity:.4;pointer-events:none"' : ''}>
          <i class="fab fa-whatsapp"></i> Consultar
        </button>
      </div>
    </div>
  `).join('');
  initScrollAnimations();
}

// ── WHATSAPP FUNCTIONS ──
function agendarServicio(nombre, precio) {
  const msg = encodeURIComponent(`¡Hola! 💅 Me gustaría agendar una cita para el servicio de *${nombre}* (${precio}). ¿Tienen disponibilidad?`);
  window.open(`${WA_BASE}?text=${msg}`, '_blank');
}

function consultarProducto(nombre, precio) {
  const msg = encodeURIComponent(`¡Hola! ✨ Estoy interesada en el producto *${nombre}* (${precio}). ¿Está disponible?`);
  window.open(`${WA_BASE}?text=${msg}`, '_blank');
}

function agendarGeneral() {
  const msg = encodeURIComponent('¡Hola! 💅 Me gustaría agendar una cita en Esperanza Beauty Salon. ¿Cuál es la disponibilidad?');
  window.open(`${WA_BASE}?text=${msg}`, '_blank');
}

// ── NAVIGATION ──
function initNav() {
  const hamburger = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');
  if (hamburger) {
    hamburger.addEventListener('click', () => links.classList.toggle('open'));
  }
  if (links) {
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => links.classList.remove('open'));
    });
  }

  // Active link highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const h = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) {
        if (scrollY >= top && scrollY < top + h) link.classList.add('active');
        else link.classList.remove('active');
      }
    });
  });
}

// ── SCROLL ANIMATIONS ──
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in:not(.visible)').forEach(el => observer.observe(el));
}
