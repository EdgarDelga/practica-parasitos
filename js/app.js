/* ==========================================================================
   Motor interactivo: Diapositivas, Guía Completa, Popovers de Glosario y Citas,
   Comparador de Amebas de Vida Libre, Lightbox CDC y Capítulos de Video
   ========================================================================== */
(function () {
  const PARASITES = window.PARASITES;
  const REFERENCES = window.REFERENCES;
  const GLOSSARY = window.GLOSSARY;
  const SCHEMATICS = window.SCHEMATICS;

  // Estructura de diapositivas:
  // 0: Portada
  // 1: Índice / Mapa General
  // 2..18: 17 parásitos (index 0..16)
  // 19: Video Explicativo (Hyperframes)
  // 20: Referencias Bibliográficas y Glosario
  const TOTAL_SLIDES = 2 + PARASITES.length + 2; // 21
  const VIDEO_SLIDE_IDX = 2 + PARASITES.length;  // 19
  const REFS_SLIDE_IDX = VIDEO_SLIDE_IDX + 1;    // 20

  const state = {
    mode: 'slides', // 'slides' | 'guide'
    slideIndex: 0,
    direction: 'next',
    activeTabById: {},        // 'info' | 'lifecycle'
    activeImgById: {},        // image index per parasite/subspecies
    activeSubById: { 'amebas-vida-libre': 0 },
    guideGroup: 'all',
    guideQuery: '',
    popoverPinned: false,
    popoverAnchor: null,
    pendingVideoSeek: null
  };

  // Referencias DOM
  const els = {
    slidesViewport: document.getElementById('slides-viewport'),
    slideStage: document.getElementById('slide-stage'),
    slideDock: document.getElementById('slide-dock'),
    progressRail: document.getElementById('progress-rail'),
    progressBar: document.getElementById('progress-bar'),
    guideViewport: document.getElementById('guide-viewport'),
    guideContent: document.getElementById('guide-content'),
    guideFilters: document.getElementById('guide-filters'),
    guideSearch: document.getElementById('guide-search'),
    btnPrev: document.getElementById('btn-prev'),
    btnNext: document.getElementById('btn-next'),
    slideNum: document.getElementById('slide-num'),
    slideTotal: document.getElementById('slide-total'),
    slideLabel: document.getElementById('slide-label'),
    modeSlides: document.getElementById('mode-slides'),
    modeGuide: document.getElementById('mode-guide'),
    btnHome: document.getElementById('btn-home'),
    btnJumpVideo: document.getElementById('btn-jump-video'),
    btnOpenDrawer: document.getElementById('btn-open-drawer'),
    btnCloseDrawer: document.getElementById('btn-close-drawer'),
    dockCounter: document.getElementById('dock-counter'),
    drawer: document.getElementById('nav-drawer'),
    drawerBackdrop: document.getElementById('drawer-backdrop'),
    drawerList: document.getElementById('drawer-list'),
    btnFullscreen: document.getElementById('btn-fullscreen'),
    popover: document.getElementById('smart-popover'),
    popoverBadge: document.getElementById('popover-badge'),
    popoverTitle: document.getElementById('popover-title'),
    popoverBody: document.getElementById('popover-body'),
    popoverFooter: document.getElementById('popover-footer'),
    popoverClose: document.getElementById('popover-close'),
    lightbox: document.getElementById('lightbox'),
    lightboxTitle: document.getElementById('lightbox-title'),
    lightboxImg: document.getElementById('lightbox-img'),
    lightboxCaption: document.getElementById('lightbox-caption'),
    lightboxLink: document.getElementById('lightbox-link'),
    lightboxClose: document.getElementById('lightbox-close')
  };

  // Utilidad: formatea texto enriquecido (negritas, cursivas, {{término|texto}}, [[ref]])
  function formatRichText(text) {
    if (!text) return '';
    let html = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Negritas **...** y cursivas *...*
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

    // Términos del glosario {{clave|texto visible}}
    html = html.replace(/\{\{([^|}]+)\|([^}]+)\}\}/g, (_, key, label) => {
      const k = key.trim();
      return `<button type="button" class="glossary-term" data-term="${escapeAttr(k)}">${label}</button>`;
    });

    // Referencias bibliográficas [[id]]
    html = html.replace(/\[\[(\d+)\]\]/g, (_, refId) => {
      return `<button type="button" class="cite-btn" data-ref="${refId}" aria-label="Ver referencia ${refId}">[${refId}]</button>`;
    });

    return html;
  }

  function escapeAttr(str) {
    return String(str).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, '0')}`;
  }

  function groupAccentColor(groupKey) {
    const map = {
      protozoario: '#0F766E',
      nematodo: '#C2410C',
      cestodo: '#4338CA',
      trematodo: '#15803D'
    };
    return map[groupKey] || '#111827';
  }

  // =========================================================================
  // RENDERIZADO DE DIAPOSITIVAS
  // =========================================================================
  function renderCoverSlide() {
    return `
      <article class="slide-card hero-slide">
        <div class="group-stripe"></div>
        <div class="hero-eyebrow anim-stagger">Guía Interactiva de Parasitología Médica · CDC DPDx</div>
        <h1 class="hero-title anim-stagger anim-d1">Atlas de Parásitos de Importancia Médica</h1>
        <p class="hero-subtitle anim-stagger anim-d2">
          ${formatRichText('Explora los **17 agentes etiológicos** organizados por grupo taxonómico con su descripción general, tamaño exacto, evaluación de {{dimorfismo sexual|dimorfismo sexual}}, **esquemas anatómicos vectoriales**, **micrografías reales del CDC**, morfologías de su ciclo biológico y video explicativo integrado.')}
        </p>

        <div class="hero-stats anim-stagger anim-d2">
          <div class="stat-box"><strong>17</strong><span>Secciones dedicadas (19 especies)</span></div>
          <div class="stat-box"><strong>42</strong><span>Micrografías reales CDC DPDx</span></div>
          <div class="stat-box"><strong>19</strong><span>Esquemas anatómicos etiquetados</span></div>
          <div class="stat-box"><strong>100%</strong><span>Con referencias y glosario interactivo</span></div>
        </div>

        <div class="hero-groups anim-stagger anim-d3">
          <span class="group-badge badge-protozoario">Protozoarios · 11 secciones</span>
          <span class="group-badge badge-nematodo">Nematodos · 2 secciones</span>
          <span class="group-badge badge-cestodo">Cestodos · 2 secciones</span>
          <span class="group-badge badge-trematodo">Trematodos · 2 secciones</span>
        </div>

        <div class="hero-actions anim-stagger anim-d4">
          <button type="button" class="btn-primary-lg" data-go-slide="1">
            Comenzar Presentación &rarr;
          </button>
          <button type="button" class="btn-secondary-lg" data-go-slide="${VIDEO_SLIDE_IDX}">
            &#9654; Ver Video Explicativo
          </button>
          <button type="button" class="btn-outline-lg" id="hero-switch-guide">
            Abrir en Modo Guía Completa
          </button>
        </div>

        <div class="hero-hint anim-stagger anim-d4">
          <strong>Tip interactivo:</strong> Pasa el ratón o haz clic sobre cualquier
          <button type="button" class="glossary-term" data-term="trofozoíto">término resaltado</button>
          o cita <button type="button" class="cite-btn" data-ref="1">[1]</button> para ver su definición científica y referencia bibliográfica. Usa las flechas <strong>&larr; &rarr;</strong> del teclado para avanzar.
        </div>
      </article>
    `;
  }

  function renderRoadmapSlide() {
    const itemsHtml = PARASITES.map((p, idx) => `
      <button type="button" class="roadmap-item g-${p.groupKey}" data-go-slide="${idx + 2}">
        <span class="roadmap-num">${String(p.index).padStart(2, '0')}</span>
        <span class="roadmap-meta">
          <strong>${p.name}</strong>
          <span>${p.group} · ${p.cystStatusBadge}</span>
        </span>
      </button>
    `).join('');

    return `
      <article class="slide-card">
        <div class="group-stripe"></div>
        <div class="parasite-header">
          <div>
            <div class="parasite-title-row">
              <span class="parasite-index">MAPA GENERAL</span>
              <span class="group-badge badge-protozoario">17 Agentes Etiológicos</span>
            </div>
            <h2 class="parasite-name" style="font-style: normal;">Índice Interactivo de Parásitos</h2>
            <p class="parasite-subtitle">Selecciona cualquier organismo para ir directamente a su diapositiva, esquema y micrografía real del CDC.</p>
          </div>
          <div class="parasite-header-actions">
            <button type="button" class="video-jump-pill" data-go-slide="${VIDEO_SLIDE_IDX}">&#9654; Ir al Video Resumen</button>
          </div>
        </div>
        <div class="roadmap-grid anim-stagger">${itemsHtml}</div>
      </article>
    `;
  }

  function renderVisualLabForItem(itemKey, schematicKey, images) {
    const activeImgIdx = state.activeImgById[itemKey] || 0;
    const currentImg = images[activeImgIdx] || images[0];
    const ref = REFERENCES[currentImg.refId];

    const imgTabs = images.length > 1
      ? `<div class="cdc-gallery-bar">
          ${images.map((im, i) => `
            <button type="button" class="cdc-img-tab ${i === activeImgIdx ? 'active' : ''}" data-img-key="${itemKey}" data-img-idx="${i}">
              ${im.label}
            </button>
          `).join('')}
        </div>`
      : '';

    return `
      <div class="visual-lab">
        <div class="lab-panel">
          <div class="lab-panel-head">
            <span>Esquema Descriptivo Anatómico</span>
            <span>Vector Didáctico</span>
          </div>
          <div class="lab-panel-body">
            ${SCHEMATICS[schematicKey] || ''}
          </div>
        </div>

        <div class="lab-panel">
          <div class="lab-panel-head">
            <span>Micrografía Real al Microscopio — CDC DPDx</span>
            <span>Clic para ampliar</span>
          </div>
          <div class="lab-panel-body">
            ${imgTabs}
            <figure class="cdc-figure">
              <button type="button" class="cdc-thumb-btn" data-zoom-src="${currentImg.src}" data-zoom-title="${escapeAttr(currentImg.label)}" data-zoom-caption="${escapeAttr(currentImg.caption)}" data-zoom-url="${ref ? ref.url : '#'}">
                <img src="${currentImg.src}" alt="${escapeAttr(currentImg.label)}" loading="lazy" />
                <span class="cdc-zoom-tag">ZOOM +</span>
              </button>
              <figcaption class="cdc-caption">
                <strong>${currentImg.label}</strong>
                ${currentImg.caption}
                ${ref && ref.url ? `<br><a class="cdc-source-link" href="${ref.url}" target="_blank" rel="noopener noreferrer">Fuente oficial CDC DPDx &rarr;</a>` : ''}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    `;
  }

  function renderLifecycleHtml(p) {
    const noteClass = p.hasMultipleMorphologies ? 'lifecycle-note' : 'lifecycle-note single-morph';
    return `
      <div class="${noteClass}">
        ${p.hasMultipleMorphologies ? '<strong>Morfologías a lo largo del ciclo de vida:</strong> ' : '<strong>Morfología única (sin cambios morfológicos):</strong> '}
        ${formatRichText(p.lifeCycleNote)}
      </div>
      <div class="stages-grid">
        ${p.stages.map((st, idx) => `
          <div class="stage-card anim-stagger" style="animation-delay: ${idx * 0.06}s">
            <div class="stage-step">
              <span class="stage-num">ESTADIO ${idx + 1}</span>
              <span class="stage-size">${st.size}</span>
            </div>
            <h4>${st.name}</h4>
            <div class="stage-where">Ubicación: ${st.where}</div>
            <p class="stage-desc">${formatRichText(st.desc)}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderParasiteCard(p, isGuideMode = false) {
    const activeTab = state.activeTabById[p.id] || 'info';
    const refsChips = p.refs.map(id => `<button type="button" class="cite-btn" data-ref="${id}">[${id}]</button>`).join('');

    // Contenido principal (Manejo especial para Amebas de Vida Libre multi-especie)
    let mainContentHtml = '';
    if (p.isMultiSpecies) {
      const subIdx = state.activeSubById[p.id] || 0;
      const sub = p.subSpecies[subIdx];
      const subButtons = p.subSpecies.map((s, i) => `
        <button type="button" class="subspecies-btn ${i === subIdx ? 'active' : ''}" data-sub-parent="${p.id}" data-sub-idx="${i}">
          ${s.name}
        </button>
      `).join('');

      mainContentHtml = `
        <div class="parasite-grid">
          <div class="info-stack">
            <div class="info-block">
              <h3>Descripción general del grupo</h3>
              <p>${formatRichText(p.generalDescription)}</p>
            </div>
            <div class="info-block">
              <h3>Selector de especie (compara sus 3 quistes)</h3>
              <div class="subspecies-bar">${subButtons}</div>
              <p><strong>${sub.name}</strong> — <em>${sub.clinical}</em></p>
              <p style="margin-top:6px;"><strong>Dimensiones:</strong> ${sub.sizes}</p>
              <p style="margin-top:8px;">${formatRichText(sub.cystDesc)}</p>
            </div>
            <div class="info-block dimorphism-callout type-${p.dimorphismType}">
              <h3>Dimorfismo sexual y reproducción</h3>
              <p>${formatRichText(p.dimorphismDetail)}</p>
            </div>
          </div>
          ${renderVisualLabForItem(`${p.id}-${sub.key}`, sub.schematicKey, sub.images)}
        </div>
      `;
    } else {
      mainContentHtml = `
        <div class="parasite-grid">
          <div class="info-stack">
            <div class="info-block">
              <h3>Descripción general</h3>
              <p>${formatRichText(p.generalDescription)}</p>
            </div>
            <div class="info-block">
              <h3>${p.cystTitle}</h3>
              <p>${formatRichText(p.cystDescription)}</p>
            </div>
            <div class="info-block dimorphism-callout type-${p.dimorphismType}">
              <h3>Dimorfismo sexual</h3>
              <p>${formatRichText(p.dimorphismDetail)}</p>
            </div>
          </div>
          ${renderVisualLabForItem(p.id, p.schematicKey, p.images)}
        </div>
      `;
    }

    const tabsOrBoth = isGuideMode
      ? `
        ${mainContentHtml}
        <div class="guide-section-divider">
          ${renderLifecycleHtml(p)}
        </div>
      `
      : `
        <div class="slide-tabs" role="tablist">
          <button type="button" class="slide-tab-btn ${activeTab === 'info' ? 'active' : ''}" data-tab-parent="${p.id}" data-tab="info">
            1. Descripción, Quiste y Microscopía CDC
          </button>
          <button type="button" class="slide-tab-btn ${activeTab === 'lifecycle' ? 'active' : ''}" data-tab-parent="${p.id}" data-tab="lifecycle">
            2. Morfologías en el Ciclo de Vida (${p.stages.length} ${p.stages.length === 1 ? 'estadio' : 'estadios'})
          </button>
        </div>
        ${activeTab === 'info' ? mainContentHtml : renderLifecycleHtml(p)}
      `;

    return `
      <article class="slide-card group-${p.groupKey}" id="sec-${p.id}">
        <div class="group-stripe"></div>
        <header class="parasite-header">
          <div>
            <div class="parasite-title-row">
              <span class="parasite-index">${String(p.index).padStart(2, '0')} / 17</span>
              <span class="group-badge badge-${p.groupKey}">${p.group}</span>
              <span style="font-size:12px; color: var(--text-muted); font-weight:700;">Fuentes: ${refsChips}</span>
            </div>
            <h2 class="parasite-name">${p.name}</h2>
            <p class="parasite-subtitle">${p.subtitle ? p.subtitle + ' · ' : ''}${p.disease}</p>
          </div>
          <div class="parasite-header-actions">
            <button type="button" class="video-jump-pill" data-video-seek="${p.videoStart}" title="Saltar a este parásito en el video explicativo">
              &#9654; Ver en video (${formatTime(p.videoStart)})
            </button>
          </div>
        </header>

        <div class="kpi-strip">
          <div class="kpi-card">
            <span class="kpi-label">Tamaño de referencia</span>
            <div class="kpi-value">${p.sizeSummary}</div>
          </div>
          <div class="kpi-card">
            <span class="kpi-label">Dimorfismo sexual</span>
            <div class="kpi-value"><span class="status-pill status-${p.dimorphismType}">${p.dimorphismBadge}</span></div>
          </div>
          <div class="kpi-card">
            <span class="kpi-label">Quiste / Forma de resistencia</span>
            <div class="kpi-value"><span class="status-pill status-${p.cystStatusType}">${p.cystStatusBadge}</span></div>
          </div>
        </div>

        ${tabsOrBoth}
      </article>
    `;
  }

  function renderVideoSection() {
    const chaptersHtml = PARASITES.map((p) => `
      <button type="button" class="chapter-btn" data-chapter-start="${p.videoStart}" data-chapter-id="${p.id}">
        <span><strong style="font-family:var(--font-mono); font-size:11px; margin-right:6px;">${String(p.index).padStart(2, '0')}</strong><span class="ch-name">${p.name}</span></span>
        <span class="ch-time">${formatTime(p.videoStart)}</span>
      </button>
    `).join('');

    return `
      <article class="slide-card" id="sec-video">
        <div class="group-stripe" style="background-color: var(--accent-cobalt);"></div>
        <header class="parasite-header">
          <div>
            <div class="parasite-title-row">
              <span class="parasite-index">APARTADO MULTIMEDIA</span>
              <span class="group-badge" style="background:var(--accent-cobalt-soft); color:var(--accent-cobalt); border:1.5px solid var(--accent-cobalt);">Hyperframes HD · Narrado en Español</span>
            </div>
            <h2 class="parasite-name" style="font-style:normal;">Video Explicativo de los 17 Parásitos</h2>
            <p class="parasite-subtitle">Resumen audiovisual rápido y fácil de memorizar con las micrografías del CDC y capítulos interactivos por especie.</p>
          </div>
        </header>

        <div class="video-layout">
          <div class="video-frame">
            <video id="explainer-video" controls preload="metadata" playsinline poster="assets/video-poster.png">
              <source src="video/parasitos-guia.mp4" type="video/mp4" />
              Tu navegador no soporta la reproducción de video HTML5.
            </video>
            <div class="video-bar-info">
              <span id="video-now-playing"><strong>Capítulo actual:</strong> Introducción General</span>
              <span style="font-family:var(--font-mono); opacity:0.85;">Generado con Hyperframes</span>
            </div>
          </div>

          <div class="video-chapters-panel">
            <h3>Capítulos por parásito (clic para saltar)</h3>
            <div class="chapter-list" id="video-chapter-list">
              <button type="button" class="chapter-btn active" data-chapter-start="0" data-chapter-id="intro">
                <span><strong>00</strong> Introducción al Atlas</span>
                <span class="ch-time">0:00</span>
              </button>
              ${chaptersHtml}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderReferencesSection() {
    const refCards = Object.values(REFERENCES).map(r => `
      <div class="ref-card">
        <strong>[${r.id}]</strong>${r.full}
        ${r.url ? `<br><a href="${r.url}" target="_blank" rel="noopener noreferrer">${r.url}</a>` : ''}
      </div>
    `).join('');

    return `
      <article class="slide-card" id="sec-referencias">
        <div class="group-stripe"></div>
        <header class="parasite-header">
          <div>
            <div class="parasite-title-row">
              <span class="parasite-index">BIBLIOGRAFÍA VERIFICADA</span>
              <span class="group-badge badge-protozoario">${Object.keys(REFERENCES).length} Fuentes Primarias</span>
            </div>
            <h2 class="parasite-name" style="font-style:normal;">Referencias Bibliográficas y Créditos CDC</h2>
            <p class="parasite-subtitle">Todas las medidas morfológicas, ciclos biológicos y micrografías provienen directamente del portal DPDx de los CDC y literatura académica de parasitología médica.</p>
          </div>
        </header>
        <div class="refs-grid">${refCards}</div>
      </article>
    `;
  }

  // =========================================================================
  // CONTROLADOR DE DIAPOSITIVAS Y GUÍA COMPLETA
  // =========================================================================
  function getSlideMeta(idx) {
    if (idx === 0) return { label: 'Portada', color: '#111827' };
    if (idx === 1) return { label: 'Índice General', color: '#111827' };
    if (idx >= 2 && idx < VIDEO_SLIDE_IDX) {
      const p = PARASITES[idx - 2];
      return { label: p.name, color: groupAccentColor(p.groupKey) };
    }
    if (idx === VIDEO_SLIDE_IDX) return { label: 'Video Explicativo', color: '#1D4ED8' };
    return { label: 'Referencias', color: '#111827' };
  }

  function renderCurrentSlide() {
    const idx = state.slideIndex;
    let html = '';
    if (idx === 0) html = renderCoverSlide();
    else if (idx === 1) html = renderRoadmapSlide();
    else if (idx >= 2 && idx < VIDEO_SLIDE_IDX) html = renderParasiteCard(PARASITES[idx - 2], false);
    else if (idx === VIDEO_SLIDE_IDX) html = renderVideoSection();
    else html = renderReferencesSection();

    els.slideStage.innerHTML = html;
    const card = els.slideStage.firstElementChild;
    if (card) {
      card.classList.add(state.direction === 'prev' ? 'slide-enter-prev' : 'slide-enter-next');
    }

    // Actualizar dock y barra de progreso
    const meta = getSlideMeta(idx);
    els.slideNum.textContent = String(idx + 1).padStart(2, '0');
    els.slideTotal.textContent = String(TOTAL_SLIDES).padStart(2, '0');
    els.slideLabel.textContent = meta.label;
    els.btnPrev.disabled = idx === 0;
    els.btnNext.disabled = idx === TOTAL_SLIDES - 1;

    const pct = ((idx + 1) / TOTAL_SLIDES) * 100;
    els.progressBar.style.width = `${pct}%`;
    els.progressBar.style.backgroundColor = meta.color;

    updateDrawerActive();

    if (idx === VIDEO_SLIDE_IDX) {
      bindVideoPlayer();
    }

    const heroGuideBtn = document.getElementById('hero-switch-guide');
    if (heroGuideBtn) {
      heroGuideBtn.addEventListener('click', () => setMode('guide'));
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderGuideMode() {
    const q = state.guideQuery.trim().toLowerCase();
    const filtered = PARASITES.filter(p => {
      const okGroup = state.guideGroup === 'all' || p.groupKey === state.guideGroup;
      if (!okGroup) return false;
      if (!q) return true;
      const haystack = `${p.name} ${p.subtitle || ''} ${p.group} ${p.disease} ${p.generalDescription} ${p.cystDescription}`.toLowerCase();
      return haystack.includes(q);
    });

    const cardsHtml = filtered.length
      ? filtered.map(p => renderParasiteCard(p, true)).join('')
      : `<div class="slide-card"><p style="margin:0; font-weight:700;">No se encontraron parásitos que coincidan con "${escapeAttr(state.guideQuery)}".</p></div>`;

    els.guideContent.innerHTML = `
      ${renderVideoSection()}
      ${cardsHtml}
      ${renderReferencesSection()}
    `;

    bindVideoPlayer();
  }

  function goToSlide(idx) {
    const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, idx));
    state.direction = clamped < state.slideIndex ? 'prev' : 'next';
    state.slideIndex = clamped;
    hidePopover();
    if (state.mode !== 'slides') {
      setMode('slides', false);
    }
    renderCurrentSlide();
  }

  function setMode(mode, rerender = true) {
    state.mode = mode;
    document.body.setAttribute('data-mode', mode);
    hidePopover();

    if (mode === 'slides') {
      els.modeSlides.classList.add('active');
      els.modeGuide.classList.remove('active');
      els.slidesViewport.classList.remove('hidden');
      els.slideDock.classList.remove('hidden');
      els.progressRail.classList.remove('hidden');
      els.guideViewport.classList.add('hidden');
      if (rerender) renderCurrentSlide();
    } else {
      els.modeGuide.classList.add('active');
      els.modeSlides.classList.remove('active');
      els.slidesViewport.classList.add('hidden');
      els.slideDock.classList.add('hidden');
      els.progressRail.classList.add('hidden');
      els.guideViewport.classList.remove('hidden');
      if (rerender) renderGuideMode();
    }
  }

  // =========================================================================
  // VIDEO PLAYER & CHAPTER SYNC
  // =========================================================================
  function bindVideoPlayer() {
    const video = document.getElementById('explainer-video');
    const nowPlaying = document.getElementById('video-now-playing');
    const chList = document.getElementById('video-chapter-list');
    if (!video || !chList) return;

    const seekTo = (sec) => {
      video.currentTime = Number(sec);
      video.play().catch(() => {});
    };

    chList.querySelectorAll('.chapter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        seekTo(btn.getAttribute('data-chapter-start'));
      });
    });

    video.addEventListener('timeupdate', () => {
      const t = video.currentTime;
      let activeId = 'intro';
      let activeName = 'Introducción General';
      for (const p of PARASITES) {
        if (t >= p.videoStart - 0.15) {
          activeId = p.id;
          activeName = `${String(p.index).padStart(2, '0')}. ${p.name}`;
        }
      }
      if (nowPlaying) {
        nowPlaying.innerHTML = `<strong>Capítulo actual:</strong> ${activeName}`;
      }
      chList.querySelectorAll('.chapter-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-chapter-id') === activeId);
      });
    });

    if (state.pendingVideoSeek !== null) {
      const targetSec = state.pendingVideoSeek;
      state.pendingVideoSeek = null;
      const doSeek = () => {
        video.currentTime = targetSec;
        video.play().catch(() => {});
      };
      if (video.readyState >= 1) doSeek();
      else video.addEventListener('loadedmetadata', doSeek, { once: true });
    }
  }

  function jumpToVideoTimestamp(sec) {
    state.pendingVideoSeek = Number(sec);
    if (state.mode === 'slides') {
      goToSlide(VIDEO_SLIDE_IDX);
    } else {
      const videoSec = document.getElementById('sec-video');
      if (videoSec) videoSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const video = document.getElementById('explainer-video');
      if (video) {
        video.currentTime = Number(sec);
        video.play().catch(() => {});
        state.pendingVideoSeek = null;
      }
    }
  }

  // =========================================================================
  // DRAWER LATERAL
  // =========================================================================
  function buildDrawer() {
    const items = [
      { idx: 0, label: '00 · Portada del Atlas', dot: '' },
      { idx: 1, label: 'Índice Visual General', dot: '' },
      ...PARASITES.map((p, i) => ({
        idx: i + 2,
        label: `${String(p.index).padStart(2, '0')} · ${p.name}`,
        dot: `d-${p.groupKey}`,
        id: p.id
      })),
      { idx: VIDEO_SLIDE_IDX, label: '▶ Video Explicativo (Hyperframes)', dot: 'd-video', id: 'video' },
      { idx: REFS_SLIDE_IDX, label: 'Referencias Bibliográficas', dot: '', id: 'referencias' }
    ];

    els.drawerList.innerHTML = items.map(it => `
      <button type="button" class="drawer-item" data-drawer-idx="${it.idx}" data-drawer-id="${it.id || ''}">
        <span class="drawer-dot ${it.dot}"></span>
        <span>${it.label}</span>
      </button>
    `).join('');

    els.drawerList.querySelectorAll('.drawer-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-drawer-idx'));
        const id = btn.getAttribute('data-drawer-id');
        closeDrawer();
        if (state.mode === 'slides') {
          goToSlide(idx);
        } else if (id) {
          const target = document.getElementById(`sec-${id}`);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  }

  function updateDrawerActive() {
    els.drawerList.querySelectorAll('.drawer-item').forEach(btn => {
      btn.classList.toggle('active', Number(btn.getAttribute('data-drawer-idx')) === state.slideIndex);
    });
  }

  function openDrawer() {
    els.drawer.classList.remove('hidden');
    els.drawerBackdrop.classList.remove('hidden');
    updateDrawerActive();
  }

  function closeDrawer() {
    els.drawer.classList.add('hidden');
    els.drawerBackdrop.classList.add('hidden');
  }

  // =========================================================================
  // POPOVER INTELIGENTE (GLOSARIO Y REFERENCIAS — HOVER + CLICK)
  // =========================================================================
  let hidePopoverTimer = null;

  function showPopoverFor(anchor, pinned = false) {
    clearTimeout(hidePopoverTimer);
    const termKey = anchor.getAttribute('data-term');
    const refId = anchor.getAttribute('data-ref');

    if (termKey) {
      const entry = GLOSSARY[termKey];
      if (!entry) return;
      const ref = REFERENCES[entry.refId];
      els.popoverBadge.textContent = entry.category || 'Glosario';
      els.popoverBadge.classList.remove('is-ref');
      els.popoverTitle.textContent = entry.title;
      els.popoverBody.textContent = entry.definition;
      els.popoverFooter.innerHTML = ref
        ? `Fuente [${ref.id}]: ${ref.short}${ref.url ? ` · <a href="${ref.url}" target="_blank" rel="noopener noreferrer">CDC DPDx</a>` : ''}`
        : '';
    } else if (refId) {
      const ref = REFERENCES[Number(refId)];
      if (!ref) return;
      els.popoverBadge.textContent = `Referencia [${ref.id}]`;
      els.popoverBadge.classList.add('is-ref');
      els.popoverTitle.textContent = ref.short;
      els.popoverBody.textContent = ref.full;
      els.popoverFooter.innerHTML = ref.url
        ? `<a href="${ref.url}" target="_blank" rel="noopener noreferrer">Abrir enlace oficial &rarr;</a>`
        : 'Bibliografía académica de parasitología médica';
    } else {
      return;
    }

    state.popoverPinned = pinned;
    state.popoverAnchor = anchor;
    els.popover.classList.remove('hidden');

    // Posicionamiento inteligente dentro del viewport
    const rect = anchor.getBoundingClientRect();
    const popRect = els.popover.getBoundingClientRect();
    const margin = 12;

    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(margin, Math.min(window.innerWidth - popRect.width - margin, left));

    let top = rect.bottom + 10;
    if (top + popRect.height > window.innerHeight - margin) {
      top = rect.top - popRect.height - 10;
    }
    if (top < margin) top = margin;

    els.popover.style.left = `${left}px`;
    els.popover.style.top = `${top}px`;
  }

  function hidePopover() {
    state.popoverPinned = false;
    state.popoverAnchor = null;
    els.popover.classList.add('hidden');
  }

  // Hover + Click delegation para términos, citas, pestañas, imágenes y lightbox
  document.addEventListener('mouseover', (e) => {
    const trigger = e.target.closest('.glossary-term, .cite-btn');
    if (trigger && !state.popoverPinned) {
      showPopoverFor(trigger, false);
    }
  });

  document.addEventListener('mouseout', (e) => {
    const trigger = e.target.closest('.glossary-term, .cite-btn');
    if (trigger && !state.popoverPinned) {
      hidePopoverTimer = setTimeout(() => {
        if (!els.popover.matches(':hover') && !state.popoverPinned) {
          hidePopover();
        }
      }, 160);
    }
  });

  els.popover.addEventListener('mouseenter', () => clearTimeout(hidePopoverTimer));
  els.popover.addEventListener('mouseleave', () => {
    if (!state.popoverPinned) hidePopover();
  });

  els.popoverClose.addEventListener('click', hidePopover);

  document.addEventListener('click', (e) => {
    // 1. Término o referencia clickeada -> fija el popup
    const popTrigger = e.target.closest('.glossary-term, .cite-btn');
    if (popTrigger) {
      e.stopPropagation();
      if (state.popoverPinned && state.popoverAnchor === popTrigger) {
        hidePopover();
      } else {
        showPopoverFor(popTrigger, true);
      }
      return;
    }

    // Cerrar popover si se hace clic fuera
    if (!e.target.closest('#smart-popover')) {
      hidePopover();
    }

    // 2. Saltar a diapositiva
    const goBtn = e.target.closest('[data-go-slide]');
    if (goBtn) {
      goToSlide(Number(goBtn.getAttribute('data-go-slide')));
      return;
    }

    // 3. Saltar a segundo específico en el video
    const seekBtn = e.target.closest('[data-video-seek]');
    if (seekBtn) {
      jumpToVideoTimestamp(seekBtn.getAttribute('data-video-seek'));
      return;
    }

    // 4. Cambiar pestaña dentro de la diapositiva
    const tabBtn = e.target.closest('[data-tab-parent]');
    if (tabBtn) {
      const parentId = tabBtn.getAttribute('data-tab-parent');
      state.activeTabById[parentId] = tabBtn.getAttribute('data-tab');
      renderCurrentSlide();
      return;
    }

    // 5. Cambiar sub-especie (Amebas de vida libre)
    const subBtn = e.target.closest('[data-sub-parent]');
    if (subBtn) {
      const parentId = subBtn.getAttribute('data-sub-parent');
      state.activeSubById[parentId] = Number(subBtn.getAttribute('data-sub-idx'));
      if (state.mode === 'slides') renderCurrentSlide();
      else renderGuideMode();
      return;
    }

    // 6. Cambiar imagen CDC en galería
    const imgTab = e.target.closest('[data-img-key]');
    if (imgTab) {
      const k = imgTab.getAttribute('data-img-key');
      state.activeImgById[k] = Number(imgTab.getAttribute('data-img-idx'));
      if (state.mode === 'slides') renderCurrentSlide();
      else renderGuideMode();
      return;
    }

    // 7. Lightbox de micrografía CDC
    const zoomBtn = e.target.closest('[data-zoom-src]');
    if (zoomBtn) {
      els.lightboxTitle.textContent = zoomBtn.getAttribute('data-zoom-title');
      els.lightboxImg.src = zoomBtn.getAttribute('data-zoom-src');
      els.lightboxImg.alt = zoomBtn.getAttribute('data-zoom-title');
      els.lightboxCaption.textContent = zoomBtn.getAttribute('data-zoom-caption');
      els.lightboxLink.href = zoomBtn.getAttribute('data-zoom-url') || '#';
      els.lightbox.classList.remove('hidden');
      return;
    }
  });

  // =========================================================================
  // EVENTOS GLOBALES
  // =========================================================================
  els.btnPrev.addEventListener('click', () => goToSlide(state.slideIndex - 1));
  els.btnNext.addEventListener('click', () => goToSlide(state.slideIndex + 1));
  els.btnHome.addEventListener('click', () => goToSlide(0));
  els.btnJumpVideo.addEventListener('click', () => {
    if (state.mode === 'slides') goToSlide(VIDEO_SLIDE_IDX);
    else {
      const s = document.getElementById('sec-video');
      if (s) s.scrollIntoView({ behavior: 'smooth' });
    }
  });

  els.modeSlides.addEventListener('click', () => setMode('slides'));
  els.modeGuide.addEventListener('click', () => setMode('guide'));

  els.btnOpenDrawer.addEventListener('click', openDrawer);
  els.dockCounter.addEventListener('click', openDrawer);
  els.btnCloseDrawer.addEventListener('click', closeDrawer);
  els.drawerBackdrop.addEventListener('click', closeDrawer);

  els.lightboxClose.addEventListener('click', () => els.lightbox.classList.add('hidden'));
  els.lightbox.addEventListener('click', (e) => {
    if (e.target === els.lightbox) els.lightbox.classList.add('hidden');
  });

  els.btnFullscreen.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });

  // Filtros y buscador en Modo Guía Completa
  els.guideFilters.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      els.guideFilters.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.guideGroup = chip.getAttribute('data-group');
      renderGuideMode();
    });
  });

  els.guideSearch.addEventListener('input', (e) => {
    state.guideQuery = e.target.value;
    renderGuideMode();
  });

  // Atajos de teclado
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'Escape') {
      hidePopover();
      closeDrawer();
      els.lightbox.classList.add('hidden');
      return;
    }
    if (state.mode === 'slides') {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goToSlide(state.slideIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goToSlide(state.slideIndex - 1);
      } else if (e.key === 'Home') {
        goToSlide(0);
      } else if (e.key === 'End') {
        goToSlide(TOTAL_SLIDES - 1);
      } else if (e.key.toLowerCase() === 'f') {
        els.btnFullscreen.click();
      }
    }
  });

  // Inicialización
  buildDrawer();
  renderCurrentSlide();
})();
