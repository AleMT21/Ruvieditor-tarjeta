"use strict";

(() => {
  /* ==========================================================================
     1. CONFIGURACIÓN ESTÁTICA
     ========================================================================== */

  const FUENTE = "Barlow";
  const fuente = (px) => `bold ${px}px ${FUENTE}`;
  const PLACEHOLDER = "placeHolder.png";

  const HEROES = [
    "Ana", "Anran", "Ashe", "Baptiste", "Bastion", "Brigitte", "Cassidy", "Doctrine",
    "D.Mon", "D.Va", "Domina", "Doomfist", "Echo", "Emre", "Freja", "Genji", "Hanzo",
    "Hazard", "Hudson", "Illari", "Jetpack Cat", "JQ", "Junkrat", "Juno", "Kiriko",
    "Lifeweaver", "Lúcio", "Mauga", "Mei", "Mercy", "Mizuki", "Moira", "Orisa",
    "Pharah", "Ramattra","Reaper", "Reinhardt", "Roadhog", "Shion", "Sierra", "Sigma",
    "Sojourn", "Soldado 76", "Sombra", "Symmetra", "Torbjörn", "Tracer", "Vendetta",
    "Venture", "Widow", "Winston", "WB", "Wuyang", "Zarya", "Zenyatta",
  ];

  const MODOS = [
    { id: "TOTAL",        color: "#FFFFFF", x: 300, y: 1660 },
    { id: "RÁPIDAS",      color: "#0078FD", x: 225, y: 1543 },
    { id: "COMPETITIVAS", color: "#E50225", x: 225, y: 1599 },
    { id: "ARCADE",       color: "#5BCB0D", x: 463, y: 1543 },
    { id: "CUSTOM",       color: "#9100FF", x: 463, y: 1599 },
  ];

  const NIVELES = ["main", "puedojugar", "necesidad", "practicando", "nunca"];

  /** Campos de texto de la plantilla (la clave coincide con `data-field` del HTML). */
  const CAMPOS_TEXTO = {
    btag:        { x: 221, y: 313, px: 24, mayusculas: true },
    genero:      { x: 169, y: 360 },
    prons:       { x: 248, y: 405 },
    cumpleanyos: { x: 254, y: 451 },
    anyo:        { x: 268, y: 497 },
    plataforma:  { x: 250, y: 543 },
    pais:        { x: 127, y: 589 },
    heroeFav:    { x: 255, y: 740 },
    heroeOdiado: { x: 255, y: 791 },
    mapaFav:     { x: 255, y: 842 },
    mapaOdiado:  { x: 255, y: 891 },
    skinFav:     { x: 255, y: 943 },
    modoFav:     { x: 255, y: 993 },
  };

  const HORAS_ROLES = { x: 99, y: 1379, salto: 174 };

  const LISTAS = {
    topMas:   { xIcono: 1445, xNivel: 1529, xHoras: 1620, y: 337,  salto: 64 },
    topMenos: { xIcono: 1445, xNivel: 1529, xHoras: 1620, y: 1074, salto: 64 },
  };
  const TOTAL_POR_LISTA = 10;

  /* --- Honor ------------------------------------------------------------- */
  const HONOR = [72, 167, 270, 370, 462].map((x, i) => ({ id: i + 1, x, y: 1145, r: 22 }));

  /* --- Competitivo ------------------------------------------------------- */
  const RANGO_X = [630, 686, 739, 794, 848, 903, 964, 1032, 1109, 1183];
  const TAM_RANGO = 35;

  const ROLES = [
    { id: "tanque",      etiqueta: "Tanque",       icono: { x: 560, y: 296, w: 40, h: 40 }, rangoY: 303, peak: { x: 1288, y: 336 } },
    { id: "dps",         etiqueta: "DPS",          icono: { x: 560, y: 371, w: 40, h: 40 }, rangoY: 375, peak: { x: 1288, y: 411 } },
    { id: "apoyo",       etiqueta: "Apoyo",        icono: { x: 560, y: 445, w: 40, h: 40 }, rangoY: 450, peak: { x: 1288, y: 485 } },
    { id: "filaAbierta", etiqueta: "Fila Abierta", icono: { x: 560, y: 520, w: 40, h: 40 }, rangoY: 525, peak: { x: 1288, y: 555 } },
  ].map((rol) => ({
    ...rol,
    rangos: RANGO_X.map((x, i) => ({ id: i + 1, x, y: rol.rangoY, w: TAM_RANGO, h: TAM_RANGO })),
  }));

  const RANGOS_PEAK = [
    "Bronce", "Plata", "Oro", "Platino", "Esmeralda",
    "Diamante", "Master", "Granmaster", "Champion",
  ];

  /** Los rangos más altos se dibujan más anchos; mismo alto que el resto. */
  const RANGOS_ANCHOS = new Set(["Master", "Granmaster", "Champion", "Top500"]);
  const PEAK_TAM = {
    normal: { w: 37, h: 37, dx: 18, dy: 32 },
    ancho:  { w: 50, h: 37, dx: 25, dy: 32 },
  };

  /* --- Héroes clicables en la plantilla ---------------------------------- */
  const fila = (y, items) => items.map(([nombre, x]) => ({ nombre, x, y }));

  const GRID_HEROES = [
    // Tanques
    ...fila(853.5, [["D.Mon", 591], ["D.Va", 680], ["Domina", 769], ["Doomfist", 858], ["Hazard", 947], ["JQ", 1036], ["Mauga", 1125], ["Orisa", 1214], ["Ramattra", 1303]]),
    ...fila(949, [["Reinhardt", 724.5], ["Roadhog", 813.5], ["Sigma", 901.5], ["Winston", 989.5], ["WB", 1078.5], ["Zarya", 1167.5]]),
    // DPS
    ...fila(1117, [["Anran", 591.5], ["Ashe", 680], ["Bastion", 770], ["Cassidy", 858], ["Echo", 947], ["Emre", 1036], ["Freja", 1124], ["Genji", 1212], ["Hanzo", 1301]]),
    ...fila(1212, [["Hudson", 591.5], ["Junkrat", 680], ["Mei", 769], ["Pharah", 858], ["Reaper", 948], ["Shion", 1037], ["Sierra", 1124], ["Sojourn", 1212.5], ["Soldado 76", 1302]]),
    ...fila(1306, [["Symmetra", 721.5], ["Torbjörn", 814.5], ["Tracer", 903.5], ["Vendetta", 993], ["Venture", 1082], ["Widow", 1172]]),
    // Apoyo
    ...fila(1496, [["Ana", 596], ["Baptiste", 684], ["Brigitte", 772], ["Doctrine", 861], ["Illari", 949], ["Jetpack Cat", 1038], ["Juno", 1125], ["Kiriko", 1214], ["Lifeweaver", 1301]]),
    ...fila(1589, [["Lúcio", 683.5], ["Mercy", 773], ["Mizuki", 862.5], ["Moira", 950], ["Sombra", 1038], ["Wuyang", 1128], ["Zenyatta", 1214]]),
  ];
  const HEROE_POR_NOMBRE = new Map(GRID_HEROES.map((h) => [h.nombre, h]));

  const RADIO_CLIC_HEROE = 30;
  const TAM_MARCA_NIVEL = 85;
  const ALTO_DROPDOWN = 200;

  /* ==========================================================================
     2. ESTADO
     ========================================================================== */

  const filaHeroeVacia = () => ({ heroe: null, nivel: "", horas: "" });

  const estado = {
    campos: {
      btag: "USUARIO#1234", genero: "", prons: "", cumpleanyos: "DD-MM-YYYY",
      anyo: "", plataforma: "", pais: "",
      heroeFav: "", heroeOdiado: "", mapaFav: "", mapaOdiado: "", skinFav: "", modoFav: "",
    },
    horasRoles: ["", "", ""],
    horasModos: Object.fromEntries(MODOS.map((m) => [m.id, ""])),
    honor: 1,
    competitivo: Object.fromEntries(
      ROLES.map((r) => [r.id, { rango: null, x: false, peak: "" }]),
    ),
    topMas: Array.from({ length: TOTAL_POR_LISTA }, filaHeroeVacia),
    topMenos: Array.from({ length: TOTAL_POR_LISTA }, filaHeroeVacia),
    habilidades: {}, // { nombreHeroe: nivel }
  };

  /* ==========================================================================
     3. UTILIDADES
     ========================================================================== */

  const normalizar = (texto) =>
    texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const escaparAttr = (texto) =>
    String(texto).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

  const rutaIcono = (nombre, carpeta = "iconos") =>
    nombre ? `${carpeta}/${normalizar(nombre).replace(/[\s.]/g, "")}.png` : PLACEHOLDER;

  const estaDentro = (x, y, caja) =>
    x >= caja.x && x <= caja.x + caja.w && y >= caja.y && y <= caja.y + caja.h;

  const cargarImagen = (src) =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = img.onerror = () => resolve(img);
      img.src = src;
    });

  /* ==========================================================================
     4. CANVAS
     ========================================================================== */

  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");

  let plantilla = null;
  let marcasNivel = {};
  let listo = false;
  let renderPendiente = false;

  /** Agrupa varias peticiones de redibujado en un único frame. */
  function requestRender() {
    if (renderPendiente) return;
    renderPendiente = true;
    requestAnimationFrame(() => {
      renderPendiente = false;
      render();
    });
  }

  /* Iconos cargados bajo demanda: se redibuja cuando terminan de cargar. */
  const cacheIconos = new Map();

  function dibujarIcono(src, x, y, w, h) {
    let img = cacheIconos.get(src);
    if (!img) {
      img = new Image();
      img.onload = requestRender;
      img.src = src;
      cacheIconos.set(src, img);
    }
    if (img.complete && img.naturalWidth > 0) ctx.drawImage(img, x, y, w, h);
  }

  function dibujarTexto(texto, x, y, { px = 22, align = "left", color = "white" } = {}) {
    if (!texto) return;
    ctx.font = fuente(px);
    ctx.textAlign = align;
    ctx.fillStyle = color;
    ctx.fillText(texto, x, y);
  }

  function dibujarCirculo(caja) {
    const esCirculo = caja.r !== undefined;
    const cx = esCirculo ? caja.x : caja.x + caja.w / 2;
    const cy = esCirculo ? caja.y : caja.y + caja.h / 2;
    const radio = (esCirculo ? caja.r : caja.w / 2) + 5;

    ctx.strokeStyle = "#ff1901";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, radio, 0, Math.PI * 2);
    ctx.stroke();
  }

  function dibujarEquis({ x, y, w, h }) {
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y + h);
    ctx.moveTo(x + w, y);
    ctx.lineTo(x, y + h);
    ctx.stroke();
  }

  function dibujarCampos() {
    for (const [clave, cfg] of Object.entries(CAMPOS_TEXTO)) {
      const valor = estado.campos[clave];
      dibujarTexto(cfg.mayusculas ? valor.toUpperCase() : valor, cfg.x, cfg.y, { px: cfg.px });
    }
  }

  function dibujarHorasRoles() {
    estado.horasRoles.forEach((horas, i) => {
      dibujarTexto(horas, HORAS_ROLES.x + i * HORAS_ROLES.salto, HORAS_ROLES.y, { align: "center" });
    });
  }

  function dibujarHorasModos() {
    for (const modo of MODOS) {
      dibujarTexto(estado.horasModos[modo.id], modo.x, modo.y, { align: "center", color: modo.color });
    }
  }

  function dibujarListaHeroes(items, cfg) {
    items.forEach(({ heroe, nivel, horas }, i) => {
      if (!heroe) return;
      const y = cfg.y + i * cfg.salto;
      dibujarIcono(rutaIcono(heroe, "iconos_blancos"), cfg.xIcono - 26, y - 35, 52, 52);
      dibujarTexto(nivel, cfg.xNivel, y + 8, { align: "center" });
      dibujarTexto(horas, cfg.xHoras, y + 8, { align: "center" });
    });
  }

  function dibujarPeak(rol, peak) {
    const tam = RANGOS_ANCHOS.has(peak) ? PEAK_TAM.ancho : PEAK_TAM.normal;
    dibujarIcono(rutaIcono(peak), rol.peak.x - tam.dx, rol.peak.y - tam.dy, tam.w, tam.h);
  }

  function dibujarCompetitivo() {
    for (const rol of ROLES) {
      const datos = estado.competitivo[rol.id];

      if (datos.x) dibujarEquis(rol.icono);
      if (datos.rango) {
        const caja = rol.rangos.find((r) => r.id === datos.rango);
        if (caja) dibujarCirculo(caja);
      }
      if (datos.peak) dibujarPeak(rol, datos.peak);
    }
  }

  function dibujarHabilidades() {
    for (const [nombre, nivel] of Object.entries(estado.habilidades)) {
      const heroe = HEROE_POR_NOMBRE.get(nombre);
      const marca = marcasNivel[nivel];
      if (!heroe || !marca) continue;
      ctx.drawImage(
        marca,
        heroe.x - TAM_MARCA_NIVEL / 2,
        heroe.y - TAM_MARCA_NIVEL / 2,
        TAM_MARCA_NIVEL,
        TAM_MARCA_NIVEL,
      );
    }
  }

  function render() {
    if (!listo) return;

    ctx.drawImage(plantilla, 0, 0);

    dibujarCampos();
    dibujarHorasRoles();
    dibujarHorasModos();
    dibujarListaHeroes(estado.topMas, LISTAS.topMas);
    dibujarListaHeroes(estado.topMenos, LISTAS.topMenos);

    const honor = HONOR.find((h) => h.id === estado.honor);
    if (honor) dibujarCirculo(honor);

    dibujarCompetitivo();
    dibujarHabilidades();
  }

  /* ==========================================================================
     5. INTERACCIÓN CON EL CANVAS
     ========================================================================== */

  const menuNivel = document.getElementById("mini-menu");
  let heroeSeleccionado = null;

  function posicionEnCanvas(evento) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: Math.round((evento.clientX - rect.left) * (canvas.width / rect.width)),
      y: Math.round((evento.clientY - rect.top) * (canvas.height / rect.height)),
    };
  }

  function abrirMenuNivel(evento, nombreHeroe) {
    heroeSeleccionado = nombreHeroe;

    // Se muestra invisible para poder medirlo y evitar que se salga de la ventana.
    menuNivel.style.visibility = "hidden";
    menuNivel.hidden = false;

    let left = evento.pageX;
    let top = evento.pageY;
    if (evento.clientX + menuNivel.offsetWidth > window.innerWidth) left -= menuNivel.offsetWidth;
    if (evento.clientY + menuNivel.offsetHeight > window.innerHeight) top -= menuNivel.offsetHeight;

    menuNivel.style.left = `${left}px`;
    menuNivel.style.top = `${top}px`;
    menuNivel.style.visibility = "";
  }

  const ocultarMenuNivel = () => {
    menuNivel.hidden = true;
  };

  function aplicarNivel(nivel) {
    if (!heroeSeleccionado) return;
    if (nivel === "none") delete estado.habilidades[heroeSeleccionado];
    else estado.habilidades[heroeSeleccionado] = nivel;
    ocultarMenuNivel();
    requestRender();
  }

  function procesarClicCompetitivo(x, y) {
    for (const rol of ROLES) {
      const datos = estado.competitivo[rol.id];

      if (estaDentro(x, y, rol.icono)) {
        datos.x = !datos.x;
        if (datos.x) datos.rango = null;
      }
      for (const caja of rol.rangos) {
        if (estaDentro(x, y, caja)) {
          datos.rango = caja.id;
          datos.x = false;
        }
      }
    }
  }

  canvas.addEventListener("click", (e) => {
    const { x, y } = posicionEnCanvas(e);

    const heroe = GRID_HEROES.find((h) => Math.hypot(x - h.x, y - h.y) < RADIO_CLIC_HEROE);
    if (heroe) {
      abrirMenuNivel(e, heroe.nombre);
      return;
    }

    ocultarMenuNivel();

    const honor = HONOR.find((h) => Math.hypot(x - h.x, y - h.y) < h.r);
    if (honor) estado.honor = honor.id;

    procesarClicCompetitivo(x, y);
    requestRender();
  });

  /* ==========================================================================
     6. PANEL DE CONTROLES
     ========================================================================== */

  const panel = document.getElementById("controls");

  /* --- Plantillas HTML --------------------------------------------------- */

  // Se construye una sola vez y se reutiliza en las 20 filas de héroes.
  const HTML_OPCIONES_HEROES = HEROES.map(
    (h) => `
      <button type="button" class="opcion-heroe" data-action="select-hero"
              data-heroe="${h}" data-busqueda="${normalizar(h)}">
        <img class="icon-ui" src="${rutaIcono(h)}" alt="" loading="lazy">
        <span>${h}</span>
      </button>`,
  ).join("");

  const htmlFilaHeroe = (lista, i) => {
    const { heroe, nivel, horas } = estado[lista][i];
    return `
      <div class="hero-row dropdown" data-lista="${lista}" data-index="${i}">
        <button type="button" class="select-box" data-action="toggle-dropdown">
          <img class="icon-ui" src="${rutaIcono(heroe)}" alt="">
          <span class="hero-name">${heroe ?? "- Héroe -"}</span>
        </button>
        <input type="text" data-lista="${lista}" data-index="${i}" data-campo="nivel"
               value="${escaparAttr(nivel)}" placeholder="Nvl" aria-label="Nivel">
        <input type="text" data-lista="${lista}" data-index="${i}" data-campo="horas"
               value="${escaparAttr(horas)}" placeholder="Hrs" aria-label="Horas">
        <div class="select-items">
          <input type="text" class="search-bar" data-filtro placeholder="Buscar héroe...">
          <div class="heroes-list">${HTML_OPCIONES_HEROES}</div>
        </div>
      </div>`;
  };

  const htmlFilaPeak = (rol) => `
    <span>${rol.etiqueta}</span>
    <div class="peak-cell dropdown" data-rol="${rol.id}">
      <button type="button" class="select-box peak-box" data-action="toggle-dropdown"
              aria-label="Peak ${rol.etiqueta}">
        <img alt="" hidden>
      </button>
      <div class="select-items peak-drop">
        <button type="button" class="opcion-heroe" data-action="select-peak" data-rango="">
          <span>--</span>
        </button>
        ${RANGOS_PEAK.map(
          (r) => `
        <button type="button" class="opcion-heroe" data-action="select-peak" data-rango="${r}">
          <img class="icon-ui" src="${rutaIcono(r)}" alt="${r}">
        </button>`,
        ).join("")}
      </div>
    </div>`;

  /* --- Render inicial ---------------------------------------------------- */

  function renderPanel() {
    for (const lista of Object.keys(LISTAS)) {
      document.getElementById(`cont-${lista}`).innerHTML = estado[lista]
        .map((_, i) => htmlFilaHeroe(lista, i))
        .join("");
    }

    document.getElementById("grid-competitivo").innerHTML =
      "<span>Rol</span><span>Peak</span>" + ROLES.map(htmlFilaPeak).join("");

    document.getElementById("lista-modos").innerHTML = MODOS.map(
      (m, i) => `
      <div class="modo-row">
        <label for="horas-modo-${i}">${m.id}</label>
        <input type="text" id="horas-modo-${i}" data-modo="${m.id}"
               value="${escaparAttr(estado.horasModos[m.id])}">
      </div>`,
    ).join("");
  }

  /* --- Desplegables ------------------------------------------------------ */

  function filtrarHeroes(input) {
    const consulta = normalizar(input.value.trim());
    input
      .closest(".select-items")
      .querySelectorAll(".opcion-heroe")
      .forEach((opcion) => {
        opcion.hidden = !opcion.dataset.busqueda.includes(consulta);
      });
  }

  function cerrarDropdowns() {
    document.querySelectorAll(".select-items.abierto").forEach((drop) => {
      drop.classList.remove("abierto", "hacia-arriba");
      const buscador = drop.querySelector(".search-bar");
      if (buscador && buscador.value) {
        buscador.value = "";
        filtrarHeroes(buscador);
      }
    });
  }

  function alternarDropdown(contenedor) {
    const drop = contenedor.querySelector(".select-items");
    const estabaAbierto = drop.classList.contains("abierto");

    cerrarDropdowns();
    if (estabaAbierto) return;

    drop.classList.add("abierto");
    const espacioDebajo = window.innerHeight - contenedor.getBoundingClientRect().bottom;
    drop.classList.toggle("hacia-arriba", espacioDebajo < ALTO_DROPDOWN);
  }

  function fijarImagen(img, src) {
    delete img.dataset.fallback;
    img.src = src;
  }

  function seleccionarHeroe(contenedor, heroe) {
    const { lista, index } = contenedor.dataset;
    estado[lista][index].heroe = heroe;
    contenedor.querySelector(".hero-name").textContent = heroe;
    fijarImagen(contenedor.querySelector(".select-box img"), rutaIcono(heroe));
    cerrarDropdowns();
    requestRender();
  }

  function seleccionarPeak(contenedor, rango) {
    estado.competitivo[contenedor.dataset.rol].peak = rango;

    const img = contenedor.querySelector(".peak-box img");
    if (rango) {
      fijarImagen(img, rutaIcono(rango));
      img.hidden = false;
    } else {
      img.removeAttribute("src");
      img.hidden = true;
    }
    cerrarDropdowns();
    requestRender();
  }

  /* --- Eventos delegados ------------------------------------------------- */

  // Entradas de texto del panel.
  panel.addEventListener("input", (e) => {
    const el = e.target;
    const { field, modo, rolHoras, lista, index, campo } = el.dataset;

    if (el.dataset.filtro !== undefined) return filtrarHeroes(el);

    if (field) estado.campos[field] = el.value;
    else if (modo) estado.horasModos[modo] = el.value;
    else if (rolHoras !== undefined) estado.horasRoles[Number(rolHoras)] = el.value;
    else if (lista) estado[lista][Number(index)][campo] = el.value;
    else return;

    requestRender();
  });

  // Si un icono no existe se muestra el placeholder (el evento `error` no burbujea: captura).
  panel.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (img instanceof HTMLImageElement && !img.dataset.fallback) {
        img.dataset.fallback = "1";
        img.src = PLACEHOLDER;
      }
    },
    true,
  );

  // Acciones declaradas con `data-action` (desplegables y menú de nivel).
  document.addEventListener("click", (e) => {
    const accion = e.target.closest("[data-action]");

    if (accion) {
      const contenedor = accion.closest(".dropdown");
      switch (accion.dataset.action) {
        case "toggle-dropdown": return alternarDropdown(contenedor);
        case "select-hero":     return seleccionarHeroe(contenedor, accion.dataset.heroe);
        case "select-peak":     return seleccionarPeak(contenedor, accion.dataset.rango);
        case "set-nivel":       return aplicarNivel(accion.dataset.nivel);
      }
      return;
    }

    // Clic fuera: cerrar lo que esté abierto.
    if (!e.target.closest(".dropdown")) cerrarDropdowns();
    if (e.target !== canvas && !e.target.closest("#mini-menu")) ocultarMenuNivel();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    cerrarDropdowns();
    ocultarMenuNivel();
  });

  /* --- Guía y descarga --------------------------------------------------- */

  const modalGuia = document.getElementById("modal-guia");
  document.getElementById("btn-guia").addEventListener("click", () => modalGuia.showModal());
  modalGuia.addEventListener("click", (e) => {
    if (e.target === modalGuia) modalGuia.close(); // clic en el fondo
  });

  const btnDescargar = document.getElementById("btn-descargar");
  const etiquetaDescargar = btnDescargar.textContent;

  /** Espera a los iconos que aún se estén cargando para que ninguno falte en el PNG. */
  const esperarIconosPendientes = () =>
    Promise.all(
      [...cacheIconos.values()]
        .filter((img) => !img.complete)
        .map(
          (img) =>
            new Promise((resolve) => {
              img.addEventListener("load", resolve, { once: true });
              img.addEventListener("error", resolve, { once: true });
            }),
        ),
    );

  const nombreArchivo = () => {
    const btag = estado.campos.btag.trim().replace(/[^\w-]+/g, "-").replace(/^-|-$/g, "");
    return btag ? `tarjeta_${btag}.png` : "tarjeta_ow.png";
  };

  const canvasABlob = () =>
    new Promise((resolve, reject) =>
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("toBlob devolvió null"))), "image/png"),
    );

  btnDescargar.addEventListener("click", async () => {
    btnDescargar.disabled = true;
    btnDescargar.textContent = "Generando...";

    try {
      render();                          // dispara la carga de cualquier icono que falte
      await esperarIconosPendientes();
      render();                          // dibujo definitivo con todo cargado

      const url = URL.createObjectURL(await canvasABlob());
      const enlace = document.createElement("a");
      enlace.href = url;
      enlace.download = nombreArchivo();
      enlace.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error("No se pudo generar la imagen:", error);
    } finally {
      btnDescargar.textContent = etiquetaDescargar;
      btnDescargar.disabled = false;
    }
  });

  /* ==========================================================================
     7. ARRANQUE
     ========================================================================== */

  async function iniciar() {
    renderPanel();

    const [imgPlantilla, imgsNivel] = await Promise.all([
      cargarImagen("Plantilla.png"),
      Promise.all(NIVELES.map((nivel) => cargarImagen(`${nivel}.png`))),
      document.fonts.load(fuente(24)).catch(() => {}),
    ]);

    plantilla = imgPlantilla;
    marcasNivel = Object.fromEntries(NIVELES.map((nivel, i) => [nivel, imgsNivel[i]]));

    canvas.width = plantilla.naturalWidth;
    canvas.height = plantilla.naturalHeight;
    listo = true;

    render();
    document.fonts.ready.then(requestRender);
  }

  iniciar();
})();