/* =========================================================
   CONFIG · Todo lo que cambia de una cabaña a otra está acá.
   Cambiá estos datos y la página se arma sola.
   ========================================================= */
const CONFIG = {
  nombre: "Niebla Alta",
  ubicacion: "Entre bosques y montañas",
  frase: "Dormí adentro<br><em>del bosque</em>",
  bajada: "Una cabaña de madera, un hogar encendido y el bosque entero para vos.",

  // WhatsApp: número completo sin +, sin espacios ni guiones (ej.: 5492944123456).
  // Este es un número de ejemplo: reemplazalo por el real.
  whatsapp: "5491100000000",
  whatsappVisible: "+54 9 11 0000-0000",
  mensajeGeneral: "Hola! Vi la web de Niebla Alta y quiero hacer una consulta.",

  // Fotos: los archivos van en la carpeta fotos/. Si cambiás una, dejá el mismo nombre.
  fotos: {
    noche:      { archivo: "cabana-noche.webp",     alt: "La cabaña iluminada de noche bajo las estrellas" },
    atardecer:  { archivo: "cabana-atardecer.webp", alt: "La cabaña al atardecer entre los árboles" },
    dia:        { archivo: "cabana-dia.webp",       alt: "La cabaña de día rodeada de bosque" },
  },
  momentos: {
    noche: "Las ventanas encendidas y el cielo lleno de estrellas.",
    atardecer: "La hora dorada entre los pinos, con el mate en el deck.",
    dia: "Luz entre los árboles y el aire más limpio que vas a respirar.",
  },

  galeria: [
    { archivo: "bosque-niebla.webp", titulo: "El bosque a la mañana", texto: "La niebla baja entre los árboles y se va con el primer sol." },
    { archivo: "lago.webp",          titulo: "El lago",               texto: "A 2 km, ideal para una caminata o un chapuzón en verano." },
    { archivo: "deck.webp",          titulo: "El deck",               texto: "Reposeras, mantas y la mejor vista para el atardecer." },
    { archivo: "hot-tub.webp",       titulo: "Hot tub",               texto: "Agua caliente al aire libre, con el cielo de techo." },
    { archivo: "sendero.webp",       titulo: "Senderos",              texto: "Salen desde la puerta: no hace falta usar el auto." },
    { archivo: "montanas.webp",      titulo: "Las montañas",          texto: "De fondo en todas las ventanas, cambiando de color." },
  ],

  adentro: [
    { archivo: "living.webp",     titulo: "El living",          texto: "Sillones hondos, ventanales al bosque y una biblioteca para los días de lluvia." },
    { archivo: "hogar.webp",      titulo: "El hogar a leña",    texto: "La leña ya está cortada y apilada. Vos solo prendé el fuego y mirá cómo cae la noche." },
    { archivo: "dormitorio.webp", titulo: "El dormitorio",      texto: "Cama king, sábanas de algodón, acolchado de plumas y una ventana para despertarte con los pájaros." },
  ],

  comodidades: [
    ["wifi", "Wifi de alta velocidad"], ["fuego", "Hogar a leña (leña incluida)"], ["agua", "Hot tub al aire libre"],
    ["parrilla", "Parrilla techada"], ["auto", "Cochera cubierta"], ["cocina", "Cocina completa equipada"],
    ["cama", "Ropa de cama y toallas"], ["calor", "Calefacción en todos los ambientes"], ["arbol", "Deck con vista al bosque"],
    ["tv", "Smart TV con streaming"], ["taza", "Desayuno de bienvenida"], ["pata", "Mascotas (consultar)"],
  ],
  capacidad: [
    ["Huéspedes", "Hasta 4"], ["Dormitorios", "1 + sofá cama doble"], ["Camas", "1 king · 1 doble"],
    ["Baños", "1 completo"], ["Superficie", "65 m²"], ["Check-in / Check-out", "15 h / 11 h"],
  ],
  maxHuespedes: 4,
  distancias: [
    ["Sendero al mirador", "800 m"], ["Lago", "2 km"], ["Almacén y proveeduría", "3 km"],
    ["Centro del pueblo", "6 km"], ["Cerro y centro de esquí", "18 km"], ["Aeropuerto", "40 km"],
  ],

  // Tarifas por noche para hasta 4 personas. "meses": 1 = enero … 12 = diciembre.
  moneda: "ARS",
  temporadas: [
    { nombre: "Temporada baja",  cuando: "Mayo, junio, agosto y septiembre", meses: [5, 6, 8, 9],        precio: 95000,  minNoches: 2, incluye: ["Mínimo 2 noches", "Leña y desayuno de bienvenida", "Late check-out sujeto a disponibilidad"] },
    { nombre: "Temporada media", cuando: "Marzo, abril, octubre a diciembre", meses: [3, 4, 10, 11, 12], precio: 120000, minNoches: 2, incluye: ["Mínimo 2 noches", "Leña y desayuno de bienvenida", "Hot tub listo a tu llegada"], destacada: "La más elegida" },
    { nombre: "Temporada alta",  cuando: "Enero, febrero y julio",           meses: [1, 2, 7],           precio: 160000, minNoches: 3, incluye: ["Mínimo 3 noches", "Leña y desayuno de bienvenida", "Hot tub listo a tu llegada"] },
  ],
  notaTarifas: "Tarifas de ejemplo por noche para hasta 4 personas. Los fines de semana largos se cobran como temporada alta. Se reserva con una seña del 30%.",

  testimonios: [
    { texto: "Llegamos con lluvia y nos fuimos queriendo volver. El hogar prendido y el silencio del bosque valen el viaje.", autor: "Carolina y Matías", desde: "Rosario" },
    { texto: "El hot tub de noche, con las estrellas arriba, fue lo mejor de las vacaciones. Todo impecable.", autor: "Lucía", desde: "Córdoba" },
    { texto: "Ideal para desconectar. Te reciben con la leña lista y un desayuno riquísimo. Ya reservamos para el invierno.", autor: "Diego", desde: "Buenos Aires" },
  ],

  // Créditos de fotos: aparecen en el pie de página.
  creditos: [
    { foto: "La cabaña de noche", autor: "Markus Trienke", fuente: "Wikimedia Commons", licencia: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Harjaj%C3%A4rvi_cabin_(15856215607).jpg" },
    { foto: "La cabaña al atardecer", autor: "Nuklear1234", fuente: "Wikimedia Commons", licencia: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:CottageNorway.jpg" },
    { foto: "La cabaña de día", autor: "Jules Verne Times Two", fuente: "Wikimedia Commons", licencia: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Cabin_next_to_the_Fr%C3%B8ylandsvatnet,_Sandnes,_Norway_julesvernex2-2.jpg" },
    { foto: "Bosque con niebla", autor: "Ernst Vikne", fuente: "Wikimedia Commons", licencia: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Fog_in_a_forest,_Telemark_2.jpg" },
    { foto: "El lago", autor: "Vyacheslav Argenberg", fuente: "Wikimedia Commons", licencia: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Ergaki,_Artists%27_Lake_and_pine_trees,_Sayan_Mountains,_Russia.jpg" },
    { foto: "El deck", autor: "Theonly1", fuente: "Wikimedia Commons", licencia: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Blockhuette.JPG" },
    { foto: "Hot tub", autor: "Øyvind Holmstad", fuente: "Wikimedia Commons", licencia: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Badestamp_-_Dyssekilde_%C3%B8kolandsby_ecovillage_Denmark.jpg" },
    { foto: "Senderos", autor: "Basile Morin", fuente: "Wikimedia Commons", licencia: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Wooden_staircase_steps_in_the_forest_of_Hallasan_Park_Eorimok_Trail_at_dusk_on_Jeju_Island_in_South_Korea.jpg" },
    { foto: "Las montañas", autor: "Simone Dal Pra'", fuente: "Wikimedia Commons", licencia: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Autumn_in_Pordoi_Pass.jpg" },
    { foto: "El living", autor: "ChrisCaparro", fuente: "Wikimedia Commons", licencia: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Brier_Living_Room.jpg" },
    { foto: "El hogar a leña", autor: "Andrew Fogg", fuente: "Wikimedia Commons", licencia: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Another_fire_(92665439).jpg" },
    { foto: "El dormitorio", autor: "HoffnungstraegerStift", fuente: "Wikimedia Commons", licencia: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Beispiel_Elternschlafzimmer.jpg" },
  ],
};

/* =========================================================
   A partir de acá no hace falta tocar nada.
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isMobile = matchMedia("(max-width: 760px), (pointer: coarse)").matches;
const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const money = new Intl.NumberFormat("es-AR", { style: "currency", currency: CONFIG.moneda, maximumFractionDigits: 0 });
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- contenido desde CONFIG ---------- */
function fillContent() {
  document.title = `${CONFIG.nombre} · Cabaña ${CONFIG.ubicacion.toLowerCase()}`;
  $$("[data-cfg]").forEach((el) => { const v = CONFIG[el.dataset.cfg]; if (v) el.textContent = v; });
  $$("[data-cfg-html]").forEach((el) => { const v = CONFIG[el.dataset.cfgHtml]; if (v) el.innerHTML = v; });

  for (const [key, f] of Object.entries(CONFIG.fotos)) {
    $$(`[data-moment="${key}"]`).forEach((img) => { img.src = `fotos/${f.archivo}`; img.alt = f.alt; });
  }
  const introImg = $("#introPhoto img"); introImg.src = `fotos/${CONFIG.fotos.noche.archivo}`; introImg.alt = CONFIG.fotos.noche.alt;

  $("#galleryTrack").innerHTML = CONFIG.galeria.map((g) => `
    <figure class="g-card">
      <img src="fotos/${g.archivo}" alt="${esc(g.titulo)}" loading="lazy" decoding="async">
      <figcaption><b>${esc(g.titulo)}</b><span>${esc(g.texto)}</span></figcaption>
    </figure>`).join("");

  $("#insideRooms").innerHTML = CONFIG.adentro.map((r, i) => `
    <article class="room">
      <div class="room-media"><img src="fotos/${r.archivo}" alt="${esc(r.titulo)}" loading="lazy" decoding="async"></div>
      <div class="room-shade"></div>
      <div class="room-copy wrap" data-reveal>
        <span class="num">0${i + 1}</span>
        <h3>${esc(r.titulo)}</h3>
        <p>${esc(r.texto)}</p>
      </div>
    </article>`).join("");

  $("#amenityGrid").innerHTML = CONFIG.comodidades.map(([ico, txt]) => `<li class="amenity" data-reveal>${ICONS[ico] || ICONS.arbol}<span>${esc(txt)}</span></li>`).join("");
  $("#capacityList").innerHTML = CONFIG.capacidad.map(([k, v]) => `<li>${esc(k)}<b>${esc(v)}</b></li>`).join("");
  $("#distanceList").innerHTML = CONFIG.distancias.map(([k, v]) => `<li>${esc(k)}<b>${esc(v)}</b></li>`).join("");

  $("#rateGrid").innerHTML = CONFIG.temporadas.map((t) => `
    <article class="rate${t.destacada ? " is-featured" : ""}" data-reveal>
      ${t.destacada ? `<span class="tag">${esc(t.destacada)}</span>` : ""}
      <h3>${esc(t.nombre)}</h3>
      <p class="when">${esc(t.cuando)}</p>
      <p class="price">${money.format(t.precio)}</p>
      <p class="per">por noche, hasta ${CONFIG.maxHuespedes} personas</p>
      <ul>${t.incluye.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
    </article>`).join("");
  $("#ratesNote").textContent = CONFIG.notaTarifas;

  $("#reviewGrid").innerHTML = CONFIG.testimonios.map((t) => `
    <figure class="review" data-reveal>
      <span class="stars" aria-label="5 de 5 estrellas">★★★★★</span>
      <blockquote>“${esc(t.texto)}”</blockquote>
      <p>${esc(t.autor)} · ${esc(t.desde)}</p>
    </figure>`).join("");

  $("#creditList").innerHTML = CONFIG.creditos.length
    ? CONFIG.creditos.map((c) => `<li>${esc(c.foto)}: <a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.autor)}</a> en ${esc(c.fuente)}${c.licencia ? ` (${esc(c.licencia)})` : ""}</li>`).join("")
    : `<li>Fotos de ejemplo</li>`;

  const general = waLink(CONFIG.mensajeGeneral);
  $("#waFloat").href = general; $("#footerWa").href = general;
  $("#bkGuests").innerHTML = Array.from({ length: CONFIG.maxHuespedes }, (_, i) => `<option value="${i + 1}"${i === 1 ? " selected" : ""}>${i + 1} ${i ? "personas" : "persona"}</option>`).join("");
}

/* ---------- íconos de comodidades ---------- */
const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICONS = {
  wifi: svg('<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>'),
  fuego: svg('<path d="M12 22c4 0 7-2.7 7-6.6 0-3.6-2.6-5.8-4-8.4-.6 2-1.6 3-2.7 3.4C12.6 7.6 11 4.6 8.6 2.5 8.7 6.4 5 8.8 5 15.4 5 19.3 8 22 12 22Z"/><path d="M12 22c-1.7 0-3-1.2-3-2.9 0-2 1.6-3 2.4-4.6.6 1 1.2 1.4 1.9 1.6.4-.9.7-1.7.7-2.6 1.3 1.4 1 4 1 5.6 0 1.7-1.3 2.9-3 2.9Z"/>'),
  agua: svg('<path d="M3 13h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-3Z"/><path d="M7 9c0-1.5 1-1.5 1-3s-1-1.5-1-3M12 9c0-1.5 1-1.5 1-3s-1-1.5-1-3M17 9c0-1.5 1-1.5 1-3s-1-1.5-1-3"/>'),
  parrilla: svg('<path d="M4 10h16a8 8 0 0 1-16 0Z"/><path d="M8 17l-2 5M16 17l2 5M12 18v4M8 6l1-3M12 6l1-3M16 6l1-3"/>'),
  auto: svg('<path d="M5 17h14v-4l-2-5H7l-2 5v4Z"/><path d="M3 13h18M5 17v2M19 17v2"/><circle cx="8" cy="14.5" r=".6"/><circle cx="16" cy="14.5" r=".6"/>'),
  cocina: svg('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16"/><circle cx="8.5" cy="6" r=".8"/><circle cx="12" cy="6" r=".8"/><path d="M9 13h6v5H9z"/>'),
  cama: svg('<path d="M3 18V8M21 18v-5a3 3 0 0 0-3-3h-8v6"/><path d="M3 15h18"/><circle cx="7" cy="12" r="2"/>'),
  calor: svg('<path d="M12 14.5V4a2 2 0 1 0-4 0v10.5a4 4 0 1 0 4 0Z" transform="translate(2 0)"/><path d="M10 9h2" transform="translate(2 0)"/>'),
  arbol: svg('<path d="M12 2 5 12h4l-4 6h14l-4-6h4z"/><path d="M12 18v4"/>'),
  tv: svg('<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>'),
  taza: svg('<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2c0 1.5 1 1.5 1 3M12 2c0 1.5 1 1.5 1 3"/>'),
  pata: svg('<circle cx="7" cy="9" r="1.6"/><circle cx="11" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="18.5" cy="9.5" r="1.6"/><path d="M8 17c0-2.5 2-5 4.5-5S17 14.5 17 17c0 2-1.5 3-3 3-1 0-1.5-.5-1.5-.5s-.5.5-1.5.5c-1.5 0-3-1-3-3Z"/>'),
};

/* ---------- momentos: noche, atardecer, día ---------- */
function initMoments() {
  const btns = $$(".moments-switch button");
  btns.forEach((b) => b.addEventListener("click", () => {
    const k = b.dataset.show;
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $$(".moment").forEach((img) => img.classList.toggle("is-on", img.dataset.moment === k));
    $("#momentCaption").textContent = CONFIG.momentos[k] || "";
  }));
}

/* ---------- calendario y consulta ---------- */
function initBooking() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let view = new Date(today.getFullYear(), today.getMonth(), 1);
  let start = null, end = null;
  const fmtMonth = new Intl.DateTimeFormat("es-AR", { month: "long", year: "numeric" });
  const fmtDay = new Intl.DateTimeFormat("es-AR", { weekday: "short", day: "numeric", month: "long" });
  const same = (a, b) => a && b && a.getTime() === b.getTime();
  const season = (d) => CONFIG.temporadas.find((t) => t.meses.includes(d.getMonth() + 1)) || CONFIG.temporadas[0];

  function draw() {
    const mt = fmtMonth.format(view); $("#calMonth").textContent = mt.charAt(0).toUpperCase() + mt.slice(1);
    $("#calPrev").disabled = view <= new Date(today.getFullYear(), today.getMonth(), 1);
    const first = (view.getDay() + 6) % 7; // lunes primero
    const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    let html = "";
    for (let i = 0; i < first; i++) html += "<span></span>";
    for (let d = 1; d <= days; d++) {
      const date = new Date(view.getFullYear(), view.getMonth(), d);
      const cls = ["cal-day"];
      if (same(date, today)) cls.push("is-today");
      if (same(date, start)) cls.push("is-start");
      if (same(date, end)) cls.push("is-end");
      if (start && end && date > start && date < end) cls.push("is-range");
      if (start && !end && same(date, start)) cls.push("is-end");
      html += `<button type="button" class="${cls.join(" ")}" data-t="${date.getTime()}"${date < today ? " disabled" : ""} aria-label="${fmtDay.format(date)}">${d}</button>`;
    }
    $("#calGrid").innerHTML = html;
    summary();
  }

  function summary() {
    $("#bkIn").textContent = start ? fmtDay.format(start) : "Elegí un día";
    $("#bkOut").textContent = end ? fmtDay.format(end) : (start ? "Elegí la salida" : "—");
    const send = $("#bkSend"); const guests = $("#bkGuests").value;
    if (!start || !end) {
      $("#bkTotal").innerHTML = start ? "Ahora tocá el día que te vas." : "Elegí las fechas para ver el estimado.";
      send.setAttribute("aria-disabled", "true"); send.href = "#"; return;
    }
    let total = 0, nights = 0, minN = 0;
    for (let d = new Date(start); d < end; d.setDate(d.getDate() + 1)) { const s = season(d); total += s.precio; nights++; minN = Math.max(minN, s.minNoches); }
    const warn = nights < minN ? `<br>En estas fechas la estadía mínima es de ${minN} noches.` : "";
    $("#bkTotal").innerHTML = `${nights} ${nights === 1 ? "noche" : "noches"} · estimado<b>${money.format(total)}</b>Tarifa de ejemplo, sujeta a disponibilidad.${warn}`;
    const msg = `Hola! Quiero consultar por ${CONFIG.nombre} del ${fmtDay.format(start)} al ${fmtDay.format(end)} (${nights} ${nights === 1 ? "noche" : "noches"}), para ${guests} ${guests === "1" ? "persona" : "personas"}. Vi un estimado de ${money.format(total)}. ¿Está disponible?`;
    send.href = waLink(msg); send.setAttribute("aria-disabled", "false");
  }

  $("#calGrid").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-t]"); if (!b || b.disabled) return;
    const d = new Date(+b.dataset.t);
    if (!start || end || d <= start) { start = d; end = null; } else { end = d; }
    draw();
  });
  $("#calPrev").addEventListener("click", () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); draw(); });
  $("#calNext").addEventListener("click", () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); draw(); });
  $("#bkGuests").addEventListener("change", summary);
  draw();
}

/* ---------- scroll suave + animaciones ---------- */
let lenis = null;
function initMotion() {
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const id = a.getAttribute("href"); if (id.length < 2) return;
    const target = $(id); if (!target) return;
    e.preventDefault();
    lenis ? lenis.scrollTo(target, { offset: 0, duration: 1.6 }) : target.scrollIntoView({ behavior: "smooth" });
  }));

  ScrollTrigger.create({ start: () => innerHeight * 0.5, end: "max", onToggle: (s) => $("#topbar").classList.toggle("is-solid", s.isActive) });

  // aparición de textos y tarjetas
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 90%",
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.08, overwrite: true }),
  });

  // galería horizontal
  const track = $("#galleryTrack");
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  const hScroll = gsap.to(track, {
    x: () => -dist(), ease: "none",
    scrollTrigger: {
      trigger: "#galeria", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true,
      onUpdate: (s) => gsap.set("#galleryBar", { scaleX: s.progress }),
    },
  });
  $$(".g-card img").forEach((img) => gsap.fromTo(img, { xPercent: 6 }, { xPercent: -6, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: hScroll, start: "left right", end: "right left", scrub: true } }));

  // parallax de los ambientes y del cierre
  $$(".room-media").forEach((m) => gsap.fromTo(m, { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: m.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));
  gsap.fromTo(".closing-bg", { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".closing", start: "top bottom", end: "bottom bottom", scrub: true } });
  gsap.fromTo(".moments-stage", { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".moments", start: "top bottom", end: "bottom top", scrub: true } });
}

/* ---------- entrada: bosque nocturno en 3D ---------- */
function hasWebGL() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}

async function initForest() {
  const THREE = await import("three");
  const { gsap, ScrollTrigger } = window;
  const canvas = $("#bosque");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const NIGHT = 0x060b0d;
  scene.background = new THREE.Color(NIGHT);
  scene.fog = new THREE.FogExp2(0x0b1618, 0.034);
  const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 400);

  // luces: luna fría y la luz cálida de la cabaña al fondo
  scene.add(new THREE.HemisphereLight(0x7f9fca, 0x0d1411, 1.05));
  const moon = new THREE.DirectionalLight(0xb4c8ff, 0.8); moon.position.set(-12, 30, 8); scene.add(moon);
  const CABIN_Z = -108;
  const warm = new THREE.PointLight(0xffa45c, 0, 70, 1.6); warm.position.set(0, 4, CABIN_Z + 8); scene.add(warm);

  // suelo
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshLambertMaterial({ color: 0x0b1411 }));
  ground.rotation.x = -Math.PI / 2; scene.add(ground);

  // árboles con instancias (pocos objetos, muchos árboles)
  const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const N = isMobile ? 300 : 560;
  const crown = new THREE.ConeGeometry(1.5, 6.5, 7); crown.translate(0, 5.2, 0);
  const crown2 = new THREE.ConeGeometry(1.15, 4.6, 7); crown2.translate(0, 8.2, 0);
  const trunk = new THREE.CylinderGeometry(0.18, 0.26, 2.4, 6); trunk.translate(0, 1.2, 0);
  const matCrown = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const matTrunk = new THREE.MeshLambertMaterial({ color: 0x1c1410 });
  const iCrown = new THREE.InstancedMesh(crown, matCrown, N);
  const iCrown2 = new THREE.InstancedMesh(crown2, matCrown, N);
  const iTrunk = new THREE.InstancedMesh(trunk, matTrunk, N);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
  const dark = new THREE.Color(0x0c211c), light = new THREE.Color(0x1f3d34);
  for (let i = 0; i < N; i++) {
    const side = i % 2 ? -1 : 1;
    let x = side * (4.6 + Math.pow(rnd(), 1.3) * 26);
    const z = 4 - rnd() * 140;
    if (z < CABIN_Z + 14 && z > CABIN_Z - 10 && Math.abs(x) < 10) x = side * (11 + rnd() * 14); // claro para la cabaña
    const k = 0.75 + rnd() * 0.9;
    p.set(x, 0, z); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6.28); s.set(k, k * (0.85 + rnd() * 0.4), k);
    m.compose(p, q, s);
    iCrown.setMatrixAt(i, m); iCrown2.setMatrixAt(i, m); iTrunk.setMatrixAt(i, m);
    c.copy(dark).lerp(light, rnd()); iCrown.setColorAt(i, c); iCrown2.setColorAt(i, c);
  }
  scene.add(iCrown, iCrown2, iTrunk);

  // la cabaña al final del camino, con ventanas encendidas
  const cabin = new THREE.Group();
  const wood = new THREE.MeshLambertMaterial({ color: 0x2a1d15 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(8, 4, 6), wood); body.position.y = 2; cabin.add(body);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(6.2, 3.4, 4), new THREE.MeshLambertMaterial({ color: 0x1a120d })); roof.position.y = 5.7; roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 0.75); cabin.add(roof);
  const glow = new THREE.MeshBasicMaterial({ color: 0xffb46b });
  [[-2.2, 2.2], [2.2, 2.2], [0, 1.5]].forEach(([x, y], i) => {
    const w = new THREE.Mesh(new THREE.PlaneGeometry(i === 2 ? 1.3 : 1.6, i === 2 ? 2.6 : 1.4), glow); w.position.set(x, y, 3.01); cabin.add(w);
  });
  cabin.position.set(0, 0, CABIN_Z); scene.add(cabin);

  // textura redonda para estrellas y luciérnagas
  const dot = (() => {
    const cv = document.createElement("canvas"); cv.width = cv.height = 64; const g = cv.getContext("2d");
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.35, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(cv);
  })();

  // estrellas
  const SN = isMobile ? 900 : 1800, sp = new Float32Array(SN * 3);
  for (let i = 0; i < SN; i++) {
    const th = rnd() * Math.PI * 2, ph = rnd() * Math.PI * 0.45, r = 190;
    sp[i * 3] = r * Math.sin(ph) * Math.cos(th); sp[i * 3 + 1] = r * Math.cos(ph) * 0.6 + 20; sp[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th) - 60;
  }
  const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xdfe8ff, size: 2.2, sizeAttenuation: false, map: dot, transparent: true, depthWrite: false, fog: false }));
  scene.add(stars);

  // luciérnagas y motas de niebla
  const FN = isMobile ? 160 : 320, fp = new Float32Array(FN * 3), base = [];
  for (let i = 0; i < FN; i++) { const b = [(rnd() - 0.5) * 18, 0.4 + rnd() * 4, 10 - rnd() * 125, rnd() * 6.28]; base.push(b); fp.set(b.slice(0, 3), i * 3); }
  const ffGeo = new THREE.BufferGeometry(); ffGeo.setAttribute("position", new THREE.BufferAttribute(fp, 3));
  const ffMat = new THREE.PointsMaterial({ color: 0xffc27a, size: 0.32, map: dot, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const fireflies = new THREE.Points(ffGeo, ffMat); scene.add(fireflies);

  // bancos de niebla
  const fogTex = (() => {
    const cv = document.createElement("canvas"); cv.width = cv.height = 128; const g = cv.getContext("2d");
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(170,190,200,.35)"); gr.addColorStop(1, "rgba(170,190,200,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(cv);
  })();
  const mists = [];
  for (let i = 0; i < 14; i++) {
    const mm = new THREE.Mesh(new THREE.PlaneGeometry(40, 9), new THREE.MeshBasicMaterial({ map: fogTex, transparent: true, depthWrite: false, opacity: 0.55 }));
    mm.position.set((rnd() - 0.5) * 30, 1.5 + rnd() * 2, 6 - i * 9); mm.userData.ph = rnd() * 6; scene.add(mm); mists.push(mm);
  }

  // tamaño
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = w < h ? 72 : 58; camera.updateProjectionMatrix();
  }
  addEventListener("resize", resize); resize();

  // movimiento sutil con el dedo o el mouse
  const pointer = { x: 0, y: 0 };
  addEventListener("pointermove", (e) => { pointer.x = e.clientX / innerWidth - 0.5; pointer.y = e.clientY / innerHeight - 0.5; }, { passive: true });

  // recorrido con el scroll
  const state = { p: 0 };
  const startEl = $("#introStart"), endEl = $("#introEnd"), photo = $("#introPhoto");
  const seg = (x, a, b) => Math.min(1, Math.max(0, (x - a) / (b - a)));
  ScrollTrigger.create({
    trigger: "#inicio", start: "top top", end: "bottom bottom", scrub: true,
    onUpdate: (st) => {
      const pr = st.progress; state.p = pr;
      gsap.set(startEl, { opacity: 1 - seg(pr, 0.04, 0.18), y: -60 * seg(pr, 0.04, 0.18) });
      const ph = seg(pr, 0.7, 0.88);
      gsap.set(photo, { opacity: ph, scale: 1.18 - 0.18 * ph });
      gsap.set(canvas, { opacity: 1 - seg(pr, 0.84, 0.92) });
      const e = seg(pr, 0.84, 0.95);
      gsap.set(endEl, { opacity: e, y: 40 * (1 - e), visibility: e > 0 ? "visible" : "hidden" });
    },
  });

  let visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe($("#inicio"));
  const clock = new THREE.Clock();
  const ease = (x) => x * x * (3 - 2 * x);
  gsap.ticker.add(() => {
    if (!visible || state.p > 0.93) return;
    const t = clock.getElapsedTime();
    const k = ease(Math.min(1, state.p / 0.86));
    const z = 12 + (CABIN_Z + 22 - 12) * k;
    camera.position.set(Math.sin(t * 0.35) * 0.35 + pointer.x * 1.2, 1.8 + Math.sin(t * 0.5) * 0.08 - pointer.y * 0.5, z);
    camera.lookAt(pointer.x * 0.6, 2.4 + 1.4 * k, z - 14);
    warm.intensity = 40 * Math.pow(k, 2);
    const arr = ffGeo.attributes.position.array;
    for (let i = 0; i < FN; i++) { const b = base[i]; arr[i * 3] = b[0] + Math.sin(t * 0.4 + b[3]) * 0.6; arr[i * 3 + 1] = b[1] + Math.sin(t * 0.9 + b[3] * 2) * 0.35; }
    ffGeo.attributes.position.needsUpdate = true;
    ffMat.opacity = 0.75 + Math.sin(t * 2.2) * 0.25;
    mists.forEach((mm) => { mm.position.x += Math.sin(t * 0.1 + mm.userData.ph) * 0.006; mm.lookAt(camera.position.x, mm.position.y, camera.position.z); });
    stars.rotation.y = t * 0.004;
    renderer.render(scene, camera);
  });
}

/* ---------- arranque ---------- */
fillContent();
initMoments();
initBooking();

const canAnimate = !reduceMotion && window.gsap && window.ScrollTrigger;
if (!canAnimate) root.classList.add("no-motion", "no-3d");
else {
  root.classList.add("js-motion");
  initMotion();
  if (hasWebGL()) {
    initForest().then(() => window.ScrollTrigger.refresh()).catch((err) => {
      console.warn("Sin 3D, se usa la foto:", err);
      root.classList.add("no-3d"); window.ScrollTrigger.refresh();
    });
  } else {
    root.classList.add("no-3d"); window.ScrollTrigger.refresh();
  }
}
