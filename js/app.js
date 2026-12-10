/* ==========================================================================
   LÓGICA PRINCIPAL DE INTERFAZ — RENDERIZADO DINÁMICO DESDE CELIA_DATA
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  let currentPartId = CELIA_DATA.partes[0].id;

  const partsNavList = document.getElementById("parts-nav-list");
  const partTabsEl = document.getElementById("part-tabs");
  const activePartLabelEl = document.getElementById("active-part-label");
  const activePartTitleEl = document.getElementById("active-part-title");
  const activePartDescEl = document.getElementById("active-part-desc");
  const chaptersContainerEl = document.getElementById("chapters-container");
  const partPaginationEl = document.getElementById("part-pagination");

  const book3d = document.getElementById("book-3d");
  const toggleBookBtn = document.getElementById("toggle-book-btn");
  const navToggle = document.getElementById("nav-toggle");
  const mainNav = document.getElementById("main-nav");

  /* ------------------------------------------------------------------------
     1. PORTADA 3D Y MENÚ RESPONSIVE
     ------------------------------------------------------------------------ */
  if (toggleBookBtn && book3d) {
    toggleBookBtn.addEventListener("click", () => {
      book3d.classList.add("is-open");
    });
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mainNav.classList.toggle("open");
    });
  }

  /* ------------------------------------------------------------------------
     2. MENÚ SUPERIOR JERÁRQUICO (3 PARTES + SOLO NÚMERO DE CAPÍTULO)
     ------------------------------------------------------------------------ */
  function buildNavigation() {
    partsNavList.innerHTML = "";
    partTabsEl.innerHTML = "";

    CELIA_DATA.partes.forEach((parte) => {
      const li = document.createElement("li");
      li.className = "nav-item-dropdown";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-part-btn";
      btn.dataset.partId = parte.id;
      btn.innerHTML = `${parte.menuLabel} <span aria-hidden="true">▾</span>`;

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isMobile = window.innerWidth <= 820;
        if (isMobile) {
          li.classList.toggle("open");
        }
        renderPart(parte.id, true);
      });

      const dropdown = document.createElement("div");
      dropdown.className = "chapter-dropdown";

      parte.capitulos.forEach((cap) => {
        const capBtn = document.createElement("button");
        capBtn.type = "button";
        capBtn.textContent = cap.numero;
        capBtn.addEventListener("click", () => {
          renderPart(parte.id, false);
          mainNav.classList.remove("open");
          requestAnimationFrame(() => {
            const target = document.getElementById(cap.id);
            if (target) {
              target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          });
        });
        dropdown.appendChild(capBtn);
      });

      li.appendChild(btn);
      li.appendChild(dropdown);
      partsNavList.appendChild(li);

      const tabBtn = document.createElement("button");
      tabBtn.type = "button";
      tabBtn.className = "part-tab-btn";
      tabBtn.dataset.partId = parte.id;
      tabBtn.textContent = parte.menuLabel;
      tabBtn.addEventListener("click", () => renderPart(parte.id, true));
      partTabsEl.appendChild(tabBtn);
    });
  }

  /* ------------------------------------------------------------------------
     3. RENDERIZADO DE CAPÍTULOS DE LA PARTE ACTIVA
     ------------------------------------------------------------------------ */
  function renderPart(partId, shouldScrollToSection = false) {
    const partIndex = CELIA_DATA.partes.findIndex((p) => p.id === partId);
    if (partIndex === -1) return;

    currentPartId = partId;
    const parte = CELIA_DATA.partes[partIndex];

    document.querySelectorAll(".nav-part-btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.partId === partId);
    });
    document.querySelectorAll(".part-tab-btn").forEach((t) => {
      t.classList.toggle("active", t.dataset.partId === partId);
    });

    activePartLabelEl.textContent = parte.eyebrow;
    activePartTitleEl.textContent = parte.titulo;
    activePartDescEl.textContent = parte.descripcion || "";

    chaptersContainerEl.innerHTML = "";

    parte.capitulos.forEach((cap) => {
      const article = document.createElement("article");
      article.className = "chapter-block";
      article.id = cap.id;

      const h3 = document.createElement("h3");
      h3.className = "chapter-heading";
      h3.textContent = cap.numero;
      article.appendChild(h3);

      cap.parrafos.forEach((texto) => {
        const p = document.createElement("p");
        p.className = "chapter-paragraph";
        p.textContent = texto;
        article.appendChild(p);
      });

      if (cap.notaBorrador) {
        const note = document.createElement("div");
        note.className = "draft-notice";
        note.textContent = cap.notaBorrador;
        article.appendChild(note);
      }

      if (cap.audio) {
        const wrap = document.createElement("div");
        wrap.className = "audio-trigger-wrap";

        const audioBtn = document.createElement("button");
        audioBtn.type = "button";
        audioBtn.className = "btn-audio-testimonial";
        audioBtn.id = cap.audio.id;
        audioBtn.innerHTML = `<span aria-hidden="true">🔊</span> <span>${cap.audio.botonTexto}</span>`;

        audioBtn.addEventListener("click", () => {
          AudioEngine.playTestimonial(cap.audio, audioBtn);
        });

        wrap.appendChild(audioBtn);
        article.appendChild(wrap);
      }

      chaptersContainerEl.appendChild(article);
    });

    partPaginationEl.innerHTML = "";
    if (partIndex > 0) {
      const prevPart = CELIA_DATA.partes[partIndex - 1];
      const prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "btn-secondary-editorial";
      prevBtn.textContent = `← ${prevPart.menuLabel}`;
      prevBtn.addEventListener("click", () => renderPart(prevPart.id, true));
      partPaginationEl.appendChild(prevBtn);
    } else {
      partPaginationEl.appendChild(document.createElement("span"));
    }

    if (partIndex < CELIA_DATA.partes.length - 1) {
      const nextPart = CELIA_DATA.partes[partIndex + 1];
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "btn-primary-editorial";
      nextBtn.textContent = `Continuar a ${nextPart.menuLabel} →`;
      nextBtn.addEventListener("click", () => renderPart(nextPart.id, true));
      partPaginationEl.appendChild(nextBtn);
    }

    if (shouldScrollToSection) {
      const section = document.getElementById("manuscrito");
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  /* ------------------------------------------------------------------------
     4. MAPA INTERACTIVO SOBRE mapa_col.png Y RUTA HILADA ENTRE PUNTOS
     ------------------------------------------------------------------------ */
  function initColombiaMap() {
    const pinsLayer = document.getElementById("map-pins-layer");
    const routePathEl = document.getElementById("journey-route-path");
    const pillsContainer = document.getElementById("map-nav-pills");
    const regionEl = document.getElementById("map-place-region");
    const nameEl = document.getElementById("map-place-name");
    const eraEl = document.getElementById("map-place-era");
    const descEl = document.getElementById("map-place-desc");

    if (!pinsLayer || !pillsContainer) return;

    const svgNS = "http://www.w3.org/2000/svg";
    const lugares = CELIA_DATA.lugaresMapa;

    // Traza la ruta punto a punto según el orden cronológico en CELIA_DATA.lugaresMapa
    if (routePathEl && lugares.length > 1) {
      const segments = [`M ${lugares[0].x},${lugares[0].y}`];
      for (let i = 1; i < lugares.length; i++) {
        const prev = lugares[i - 1];
        const curr = lugares[i];
        // Curva suave hacia la izquierda para el retorno final al norte (La Dorada)
        if (i === lugares.length - 1 && curr.y < prev.y - 40) {
          const ctrlX = Math.min(prev.x, curr.x) - 19;
          const ctrlY = (prev.y + curr.y) / 2;
          segments.push(`Q ${ctrlX},${ctrlY} ${curr.x},${curr.y}`);
        } else {
          segments.push(`L ${curr.x},${curr.y}`);
        }
      }
      routePathEl.setAttribute("d", segments.join(" "));
    }

    function selectPlace(placeId) {
      const lugar = lugares.find((l) => l.id === placeId);
      if (!lugar) return;

      regionEl.textContent = lugar.region;
      nameEl.textContent = lugar.nombre;
      eraEl.textContent = lugar.epoca;
      descEl.textContent = lugar.descripcion;

      pinsLayer.querySelectorAll(".map-pin").forEach((pin) => {
        const active = pin.dataset.placeId === placeId;
        pin.classList.toggle("active", active);
        const dot = pin.querySelector(".pin-dot");
        if (dot) dot.setAttribute("r", active ? "7.5" : "5.5");
      });

      pillsContainer.querySelectorAll(".map-pill-btn").forEach((pill) => {
        pill.classList.toggle("active", pill.dataset.placeId === placeId);
      });
    }

    lugares.forEach((lugar, index) => {
      const g = document.createElementNS(svgNS, "g");
      g.setAttribute("class", "map-pin");
      g.dataset.placeId = lugar.id;

      const pulse = document.createElementNS(svgNS, "circle");
      pulse.setAttribute("cx", lugar.x);
      pulse.setAttribute("cy", lugar.y);
      pulse.setAttribute("r", "10.5");
      pulse.setAttribute("fill", "rgba(143, 61, 38, 0.2)");

      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("class", "pin-dot");
      dot.setAttribute("cx", lugar.x);
      dot.setAttribute("cy", lugar.y);
      dot.setAttribute("r", "5.5");

      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("x", lugar.x + 11);
      label.setAttribute("y", lugar.y + 3.5);
      label.textContent = lugar.nombre.split(" (")[0];

      g.appendChild(pulse);
      g.appendChild(dot);
      g.appendChild(label);
      g.addEventListener("click", () => selectPlace(lugar.id));
      pinsLayer.appendChild(g);

      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "map-pill-btn";
      pill.dataset.placeId = lugar.id;
      pill.textContent = lugar.nombre.split(" (")[0];
      pill.addEventListener("click", () => selectPlace(lugar.id));
      pillsContainer.appendChild(pill);

      if (index === 0) {
        selectPlace(lugar.id);
      }
    });
  }

  // Inicializar todo
  buildNavigation();
  renderPart(currentPartId, false);
  initColombiaMap();
});