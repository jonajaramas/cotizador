/* =====================================================================
   CONFIGURACIÓN DE dtocho
   La usan las dos páginas: index.html (cotizador para clientes)
   y admin.html (verificador para ti). Edita aquí y sube este archivo.
   =====================================================================
   - whatsapp: 52 + tus 10 dígitos, sin espacios ni signos.
   - precios[servicio][tinta][tamaño] = opciones según lo que lleva la hoja.
     Precio POR CARA impresa. Lista vacía [] = se cotiza por WhatsApp.
     icono: texto | textoimg | oscuro | retrato | poco | dibujos |
            diagrama | varias | fondo | mapa
   - acomodos: cómo se acomodan las imágenes en la hoja (solo impresiones).
       porHoja: cuántas imágenes caben en una hoja
       precio:  costo extra por concepto (0 = sin costo)
       cols/rows/margen/ajuste: cómo se dibuja ("contain" = entera, "cover" = llena el espacio)
   - umbrales: "llenado" de la hoja (%) que usa el verificador para sugerir
     el precio. Llenado = promedio entre la tinta usada y la parte de la
     hoja que tiene algo impreso. "hasta" = límite superior.
     Ajústalos con tu experiencia.
   ===================================================================== */
window.CONFIG = {
  negocio: "Dtocho Morocho",
  whatsapp: "528713843693",

  precios: {
    impresion: {
      bn: {
        carta: [
          { id:"texto",    nombre:"Solo texto",             ejemplo:"Tareas, lecturas, documentos",       icono:"texto",    precio:2 },
          { id:"imagenes", nombre:"Texto con imágenes",     ejemplo:"Dibujos, recortables, ilustraciones", icono:"textoimg", precio:4 },
          { id:"oscuro",   nombre:"Fondo oscuro",           ejemplo:"Capturas de pantalla en modo oscuro", icono:"oscuro",   precio:5 },
          { id:"foto",     nombre:"Imagen a hoja completa", ejemplo:"Retratos, láminas",                   icono:"retrato",  precio:5 }
        ],
        oficio: [
          { id:"texto",    nombre:"Solo texto",             ejemplo:"Documentos tamaño oficio",            icono:"texto",    precio:4 }
        ]
      },
      color: {
        carta: [
          { id:"poco",     nombre:"Texto con poco color",           ejemplo:"Sumas, ejercicios sencillos",               icono:"poco",     precio:5  },
          { id:"dibujos",  nombre:"Texto con dibujos chicos",       ejemplo:"Actividades para relacionar",               icono:"dibujos",  precio:6  },
          { id:"diagrama", nombre:"Diagrama o ilustración",         ejemplo:"Cuerpo humano, esquemas",                   icono:"diagrama", precio:8  },
          { id:"lleno",    nombre:"Hoja llena de color",            ejemplo:"Actividades completas, muchas imágenes",    icono:"varias",   precio:10 },
          { id:"fondo",    nombre:"Mucha imagen o fondo de color",  ejemplo:"CV con foto, reglamentos, hojas con marco", icono:"fondo",    precio:12 },
          { id:"mapa",     nombre:"Mapa o lámina",                  ejemplo:"Mapas, láminas escolares",                  icono:"mapa",     precio:15 },
          { id:"foto",     nombre:"Foto o pintura a hoja completa", ejemplo:"Retratos, fotografías",                     icono:"retrato",  precio:20 }
        ],
        oficio: []
      }
    },
    copia: {
      bn: {
        carta:  [{ id:"texto", nombre:"Blanco y negro", ejemplo:"", icono:"texto", precio:1 }],
        oficio: [{ id:"texto", nombre:"Blanco y negro", ejemplo:"", icono:"texto", precio:4 }]
      },
      color: {
        carta: [
          { id:"texto",  nombre:"Solo texto",     ejemplo:"Documentos a color",        icono:"poco",    precio:5  },
          { id:"imagen", nombre:"Texto e imagen", ejemplo:"Hojas con fotos o dibujos", icono:"dibujos", precio:10 }
        ],
        oficio: [
          { id:"texto",  nombre:"Solo texto",     ejemplo:"Documentos a color",        icono:"poco",    precio:6  },
          { id:"imagen", nombre:"Texto e imagen", ejemplo:"Hojas con fotos o dibujos", icono:"dibujos", precio:12 }
        ]
      }
    }
  },

  acomodos: [
    { id:"original", nombre:"Tal cual mi archivo", detalle:"Sin cambios",           porHoja:1, cols:1, rows:1, margen:0.03,  ajuste:"contain", precio:0 },
    { id:"centrada", nombre:"Centrada",            detalle:"1 por hoja con margen", porHoja:1, cols:1, rows:1, margen:0.15,  ajuste:"contain", precio:0 },
    { id:"completa", nombre:"Hoja completa",       detalle:"Llena toda la hoja",    porHoja:1, cols:1, rows:1, margen:0,     ajuste:"cover",   precio:0 },
    { id:"mitad",    nombre:"Mitad y mitad",       detalle:"2 por hoja",            porHoja:2, cols:1, rows:2, margen:0.04,  ajuste:"contain", precio:0 },
    { id:"esquinas", nombre:"4 esquinas",          detalle:"4 por hoja",            porHoja:4, cols:2, rows:2, margen:0.04,  ajuste:"contain", precio:0 },
    { id:"seis",     nombre:"6 por hoja",          detalle:"Tamaño tarjeta",        porHoja:6, cols:2, rows:3, margen:0.04,  ajuste:"contain", precio:0 },
    { id:"nueve",    nombre:"9 por hoja",          detalle:"Tamaño estampa",        porHoja:9, cols:3, rows:3, margen:0.035, ajuste:"contain", precio:0 }
  ],

  extras: [
    { id:"credencial", nombre:"Copia de credencial de elector (B/N)", precio:1, unidad:"pieza" }
  ],

  notas: [
    "Precios de referencia: el precio final puede cambiar según la imagen.",
    "Papeles especiales y acomodo de archivos se cobran aparte."
  ],

  umbrales: {
    bnOscuro: 45,   // % de la hoja casi negra para considerarla "fondo oscuro"
    bn: [
      { hasta:15,  id:"texto" },
      { hasta:35,  id:"imagenes" },
      { hasta:101, id:"foto" }
    ],
    color: [
      { hasta:8,   id:"poco" },
      { hasta:14,  id:"dibujos" },
      { hasta:22,  id:"diagrama" },
      { hasta:35,  id:"lleno" },
      { hasta:50,  id:"fondo" },
      { hasta:70,  id:"mapa" },
      { hasta:101, id:"foto" }
    ]
  }
};

/* ============ Ayudantes compartidos (no hace falta editarlos) ============ */

/* Espacios donde va cada imagen dentro de una hoja de W×H */
window.celdasAcomodo = function(a, W, H){
  const m = a.margen * W;
  const gap = a.porHoja > 1 ? Math.max(m, W * 0.03) : 0;
  const cw = (W - 2 * m - (a.cols - 1) * gap) / a.cols;
  const ch = (H - 2 * m - (a.rows - 1) * gap) / a.rows;
  const celdas = [];
  for (let f = 0; f < a.rows; f++)
    for (let k = 0; k < a.cols; k++)
      celdas.push({ x: m + k * (cw + gap), y: m + f * (ch + gap), w: cw, h: ch });
  return celdas;
};

/* Ícono de hoja según cuánto ocupa la imagen */
window.iconoHoja = function(tipo, color){
  const P = color ? ["#ff5fc1", "#2f8fe0", "#ffb020", "#22b573"] : ["#4a4650", "#8d8994", "#4a4650", "#8d8994"];
  const L = "#c4c0ca";
  const r = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
  const c = (x, y, rad, f) => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}"/>`;
  const ln = (x, y, w) => r(x, y, w, 1.6, L);
  let fondo = "#fff", d = "";
  switch (tipo){
    case "texto":
      for (let y = 6; y <= 34; y += 4) d += ln(5, y, y % 8 ? 20 : 16);
      break;
    case "textoimg":
      for (let i = 0; i < 3; i++) d += c(10, 9 + i * 11, 4, P[i % 2 ? 1 : 0]) + ln(16, 7 + i * 11, 9) + ln(16, 11 + i * 11, 7);
      break;
    case "oscuro":
      fondo = "#1d1b20";
      d = c(15, 9, 2.5, "#e8b400") + r(7, 14, 16, 1.6, "#8d8994") + r(9, 18, 12, 1.6, "#8d8994") + r(8, 24, 14, 4, "#4a6fd0");
      break;
    case "retrato": {
      const piel = color ? "#e2b48f" : "#bdb8c2", ropa = color ? "#2b2b2b" : "#4a4650", bg = color ? "#7a5236" : "#8d8994";
      d = r(4, 4, 22, 32, bg) + c(15, 15, 6, piel) + `<path d="M5 36 Q15 20 25 36Z" fill="${ropa}"/>`;
      break;
    }
    case "poco":
      for (let i = 0; i < 8; i++) d += r(5, 5 + i * 4, 3, 2.4, P[i % 4]) + ln(10, 5.4 + i * 4, 15);
      break;
    case "dibujos":
      for (let i = 0; i < 4; i++) d += r(5, 5 + i * 8, 12, 6, color ? "#e3effc" : "#ecebee") + c(21.5, 8 + i * 8, 3, P[i % 4]);
      break;
    case "diagrama":
      d = c(15, 8, 2.6, P[0]) + r(13.2, 10.5, 3.6, 12, P[0]) + r(11, 11, 2, 9, P[0]) + r(17, 11, 2, 9, P[0]) + r(13.2, 22.5, 1.6, 11, P[0]) + r(15.2, 22.5, 1.6, 11, P[0]);
      for (let i = 0; i < 5; i++) d += r(3.5, 9 + i * 5.5, 6, 2.6, P[1]) + r(20.5, 9 + i * 5.5, 6, 2.6, P[1]);
      break;
    case "varias":
      for (let f = 0; f < 4; f++) for (let k = 0; k < 3; k++) d += c(8 + k * 7, 8.5 + f * 7.6, 3, P[(f + k) % 4]);
      break;
    case "fondo":
      d = r(3, 3, 24, 34, color ? "#b78bf0" : "#8d8994") + r(6, 6, 18, 28, "#fff");
      for (let y = 9; y < 34; y += 4) d += r(6, y, 18, 0.7, L);
      for (let x = 9; x < 24; x += 4) d += r(x, 6, 0.7, 28, L);
      break;
    case "mapa":
      d = r(4, 4, 22, 32, color ? "#bfe3f5" : "#dcdadf")
        + `<path d="M9 6 L18 8 L20 15 L16 21 L19 28 L14 34 L10 27 L11 19 L7 12Z" fill="${color ? "#8fd18a" : "#8d8994"}"/>`
        + `<path d="M9 11 L17 14 L13 22 L16 30" stroke="${color ? "#e05050" : "#4a4650"}" stroke-width="1.2" fill="none"/>`;
      break;
  }
  return `<svg viewBox="0 0 30 40" aria-hidden="true"><rect x="1" y="1" width="28" height="38" fill="${fondo}" stroke="#1d1b20" stroke-width="2"/>${d}</svg>`;
};

/* Ícono de acomodo: cómo quedan las imágenes en la hoja */
window.iconoAcomodo = function(a){
  let d = "";
  if (a.id === "original"){
    for (let y = 7; y <= 33; y += 4.5) d += `<rect x="6" y="${y}" width="${y % 9 ? 18 : 14}" height="1.6" fill="#c4c0ca"/>`;
  } else {
    const W = 26, H = 36;
    for (const c of window.celdasAcomodo(a, W, H))
      d += `<rect x="${2 + c.x}" y="${2 + c.y}" width="${c.w}" height="${c.h}" rx="0.8" fill="#b78bf0"/>`;
  }
  return `<svg viewBox="0 0 30 40" aria-hidden="true"><rect x="1" y="1" width="28" height="38" fill="#fff" stroke="#1d1b20" stroke-width="2"/>${d}</svg>`;
};
