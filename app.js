(function () {
  'use strict';

  const rawData = window.TUP_DATA || {};
  const corrBySubject = new Map(
    (rawData.CORRELATIVIDADES || []).map((item) => [item.subjectId, item]),
  );
  const contBySubject = new Map(
    (rawData.CONTENIDOS_BASICOS || []).map((item) => [item.subjectId, item]),
  );
  const mergedSubjects =
    Array.isArray(rawData.SUBJECTS) && rawData.SUBJECTS.length > 0
      ? rawData.SUBJECTS
      : (rawData.PLAN_MATERIAS || []).map((mat) => {
          const corr = corrBySubject.get(mat.id) || {};
          const cont = contBySubject.get(mat.id) || {};
          return {
            ...mat,
            paraCursar: corr.paraCursar || [],
            paraRendir: corr.paraRendir || [],
            ...(corr.notaCorrelatividad ? { notaCorrelatividad: corr.notaCorrelatividad } : {}),
            objetivo: cont.objetivo || '',
            contenidosBasicos: cont.contenidosBasicos || [],
          };
        });

  const DATA = {
    SUBJECTS: mergedSubjects,
    COMMISSIONS: rawData.COMMISSIONS || [],
    SCHEDULES: rawData.SCHEDULES || [],
    CALENDAR_EVENTS: rawData.CALENDAR_EVENTS || [],
    PROFESSORS: rawData.PROFESSORS || [],
    COSTOS: rawData.COSTOS || null,
    SEDES: rawData.SEDES || [],
    WHATSAPP_GROUPS: rawData.WHATSAPP_GROUPS || [],
    FORMULARIO: rawData.FORMULARIO || null,
    INGRESO_ALUMNOS: rawData.INGRESO_ALUMNOS || null,
    MODAL_INGRESO: rawData.MODAL_INGRESO || [],
  };

  const DAYS_LIST = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
  const DAY_ORDER = { Lunes: 1, Martes: 2, Miércoles: 3, Jueves: 4, Viernes: 5 };
  const MONTH_NAMES = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
  ];
  const WEEKDAYS_SHORT = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];
  const EVENT_BAR_COLORS = ['#0284c7', '#7c3aed', '#059669', '#d97706', '#dc2626', '#0d9488'];
  const PAGE_FILES = {
    portada: 'index.html',
    horarios: 'horarios.html',
    calendario: 'calendario.html',
    plan: 'plan-estudio.html',
    correlatividades: 'correlatividades.html',
    contenidos: 'contenidos-basicos.html',
    profesores: 'docentes.html',
    costos: 'costos.html',
    sedes: 'sedes.html',
    whatsapp: 'grupos-whatsapp.html',
    formulario: 'formulario.html',
    veinte: '20a.html',
  };

  function detectInitialPage() {
    const bodyPage = document.body && document.body.getAttribute('data-page');
    if (bodyPage && PAGE_FILES[bodyPage]) return bodyPage;
    const file = (window.location.pathname || '').split('/').pop() || 'index.html';
    const matched = Object.keys(PAGE_FILES).find((key) => PAGE_FILES[key] === file);
    return matched || 'portada';
  }

  function getQuerySubjectId() {
    try {
      const val = new URLSearchParams(window.location.search).get('subject');
      if (!val) return null;
      const num = Number(val);
      return Number.isFinite(num) && num > 0 ? num : null;
    } catch (_) {
      return null;
    }
  }

  const initialPage = detectInitialPage();
  const initialSubjectId = getQuerySubjectId();

  const state = {
    page: initialPage,
    theme: localStorage.getItem('tup-theme') === 'dark' ? 'dark' : 'light',
    mobileOpen: false,
    openMenu: null,
    // Horarios
    schedAnio: 1,
    schedCuat: 1,
    schedComId: '',
    schedView: 'board',
    selectedSlotId: null,
    // Calendario
    calView: 'cards',
    calTypeFilter: 'Todos',
    calYear: new Date().getFullYear(),
    calSelectedDayIso: '',
    calDayModalOpen: false,
    // Plan
    planFilter: 'all',
    // Correlatividades
    corrSelectedId: initialPage === 'correlatividades' ? initialSubjectId : null,
    // Contenidos Básicos
    contSearch: '',
    contCuatFilter: 'all',
    contExpanded:
      initialPage === 'contenidos' && initialSubjectId !== null
        ? new Set([initialSubjectId])
        : new Set(),
    // Profesores
    profQuery: '',
    profYear: 'all',
    profLocalidad: 'all',
    // Formulario
    formStatus: null,
    // Ingreso Alumnos (validación Legajo + DNI)
    ingresoAuth: (() => {
      try {
        const saved = sessionStorage.getItem('tup-ingreso-auth');
        return saved ? JSON.parse(saved) : null;
      } catch (_) {
        return null;
      }
    })(),
    ingresoLoading: false,
    ingresoError: '',
    ingresoLegajo: '',
    ingresoDni: '',
    // Modal bienvenida obligatorio (IDs cerrados en la sesión)
    welcomeDismissedIds: (() => {
      try {
        const saved = sessionStorage.getItem('tup-welcome-dismissed');
        return saved ? JSON.parse(saved) : [];
      } catch (_) {
        return [];
      }
    })(),
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function svgIcon(name, size = 16, extraStyle = '') {
    const s = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;${extraStyle}"`;
    const paths = {
      clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
      calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
      book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
      gitBranch: '<line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
      fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
      info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
      chevronDown: '<polyline points="6 9 12 15 18 9"/>',
      chevronRight: '<polyline points="9 18 15 12 9 6"/>',
      chevronLeft: '<polyline points="15 18 9 12 15 6"/>',
      users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
      user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
      gradCap: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
      dollar: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
      map: '<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>',
      mapPin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
      phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
      mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
      globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
      sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
      moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
      menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
      x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
      arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
      code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
      briefcase: '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
      award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
      layoutGrid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
      table: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/>',
      messageCircle: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
      qrCode: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3z"/><path d="M18 14h3v7h-7v-3"/>',
      lock: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
      imageDown: '<path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21"/><path d="m14 19 3 3v-5.5"/><path d="m17 22 3-3"/>',
      checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
      search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
      creditCard: '<rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
      building: '<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
    };
    return `<svg ${s}>${paths[name] || ''}</svg>`;
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('tup-theme', state.theme);
  }

  function formatLocalityLabel(loc) {
    return loc === 'Ambas' ? 'Rafaela y Ceres' : loc;
  }

  function getAssignmentLabel(subjectId) {
    if (subjectId === 0) return 'Coordinación';
    const found = DATA.SUBJECTS.find((s) => s.id === subjectId);
    return found ? `#${found.id} ${found.nombre}` : `Materia #${subjectId}`;
  }

  function getProfessorConsultas(prof) {
    if (Array.isArray(prof.consultas) && prof.consultas.length > 0) {
      return prof.consultas.map((c) => String(c).trim()).filter(Boolean);
    }
    if (prof.consulta && String(prof.consulta).trim()) {
      return [String(prof.consulta).trim()];
    }
    return [];
  }

  function getMatchingProfessors(subjectId, localidad) {
    return DATA.PROFESSORS.filter((prof) =>
      (prof.asignaturas || []).some(
        (a) =>
          a.subjectId === subjectId &&
          (a.localidad === 'Ambas' || localidad === 'Ambas' || a.localidad === localidad),
      ),
    );
  }

  function resolveProfessorsForSlot(row, activeCommission) {
    if (row.professorIds && row.professorIds.length > 0) {
      return DATA.PROFESSORS.filter((p) => row.professorIds.includes(p.id));
    }
    if (row.subjectId) {
      return getMatchingProfessors(
        row.subjectId,
        row.localidad || (activeCommission && activeCommission.localidad) || 'Rafaela',
      );
    }
    return [];
  }

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getCalendarEventStartISO(ev) {
    return ev.fechaDesdeISO || ev.fechaDesdeIso || ev.fechaHastaISO || ev.fechaHastaIso || '';
  }

  function getCalendarEventEndISO(ev) {
    return ev.fechaHastaISO || ev.fechaHastaIso || ev.fechaDesdeISO || ev.fechaDesdeIso || '';
  }

  function isCalendarEventPast(ev) {
    const end = getCalendarEventEndISO(ev);
    if (!end) return false;
    return end < getTodayISO();
  }

  function isCalendarEventExpired(ev) {
    const end = getCalendarEventEndISO(ev);
    if (!end) return false;
    const endDate = new Date(`${end}T00:00:00`);
    const cutoff = new Date(`${getTodayISO()}T00:00:00`);
    cutoff.setDate(cutoff.getDate() - 30);
    return endDate < cutoff;
  }

  function sortCalendarEventsByStartAsc(events) {
    return [...events].sort((a, b) =>
      getCalendarEventStartISO(a).localeCompare(getCalendarEventStartISO(b)),
    );
  }

  function navigate(page, subjectId) {
    const targetFile = PAGE_FILES[page];
    if (targetFile && page !== state.page) {
      const query =
        subjectId !== undefined ? `?subject=${encodeURIComponent(String(subjectId))}` : '';
      window.location.href = `${targetFile}${query}`;
      return;
    }
    state.page = page;
    state.mobileOpen = false;
    state.openMenu = null;
    if (subjectId !== undefined) {
      if (page === 'correlatividades') state.corrSelectedId = subjectId;
      if (page === 'contenidos') state.contExpanded = new Set([subjectId]);
    }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ===== NAVBAR =====
  function renderNavbar() {
    const isHorarios = state.page === 'horarios' || state.page === 'calendario';
    const isPlan =
      state.page === 'plan' ||
      state.page === 'correlatividades' ||
      state.page === 'contenidos';
    const isIngreso =
      state.page === 'profesores' ||
      state.page === 'whatsapp' ||
      state.page === 'formulario';

    const logoSrc =
      state.theme === 'dark' ? 'assets/logo-tup-white.png' : 'assets/logo-tup-navy.png';

    return `
      <header class="navbar">
        <div class="container navbar-inner">
          <button class="brand" type="button" data-nav="portada">
            <img src="${logoSrc}" alt="Logo Tecnicatura Universitaria en Programación" class="brand-logo" />
            <span class="brand-divider" aria-hidden="true"></span>
            <img src="assets/logo-utn-frra.png" alt="UTN Facultad Regional Rafaela" class="brand-utn-logo" />
          </button>

          <nav class="nav-links ${state.mobileOpen ? 'mobile-open' : ''}" aria-label="Navegación principal">
            <div class="nav-item ${state.openMenu === 'horarios' ? 'open' : ''}">
              <button type="button" class="nav-btn ${isHorarios ? 'active' : ''}" data-submenu="horarios">
                ${svgIcon('clock', 16)}
                Horarios
                ${svgIcon('chevronDown', 14)}
              </button>
              <div class="dropdown-menu">
                <button type="button" class="dropdown-item ${state.page === 'horarios' ? 'active' : ''}" data-nav="horarios">
                  ${svgIcon('clock', 18, 'color: var(--cyan-500); margin-top: 2px;')}
                  <span>
                    <span class="dropdown-item-title">Horarios de Cursado</span>
                    <span class="dropdown-item-desc">Grilla semanal por año y cuatrimestre</span>
                  </span>
                </button>
                <button type="button" class="dropdown-item ${state.page === 'calendario' ? 'active' : ''}" data-nav="calendario">
                  ${svgIcon('calendar', 18, 'color: var(--cyan-500); margin-top: 2px;')}
                  <span>
                    <span class="dropdown-item-title">Calendario Académico</span>
                    <span class="dropdown-item-desc">Inicio de clases, exámenes y receso</span>
                  </span>
                </button>
              </div>
            </div>

            <div class="nav-item ${state.openMenu === 'plan' ? 'open' : ''}">
              <button type="button" class="nav-btn ${isPlan ? 'active' : ''}" data-submenu="plan">
                ${svgIcon('book', 16)}
                Plan de Estudio
                ${svgIcon('chevronDown', 14)}
              </button>
              <div class="dropdown-menu">
                <button type="button" class="dropdown-item ${state.page === 'plan' ? 'active' : ''}" data-nav="plan">
                  ${svgIcon('book', 18, 'color: var(--cyan-500); margin-top: 2px;')}
                  <span>
                    <span class="dropdown-item-title">Plan de Estudio 2024</span>
                    <span class="dropdown-item-desc">Todas las materias por cuatrimestre</span>
                  </span>
                </button>
                <button type="button" class="dropdown-item ${state.page === 'correlatividades' ? 'active' : ''}" data-nav="correlatividades">
                  ${svgIcon('gitBranch', 18, 'color: var(--cyan-500); margin-top: 2px;')}
                  <span>
                    <span class="dropdown-item-title">Correlatividades</span>
                    <span class="dropdown-item-desc">Requisitos para cursar y rendir</span>
                  </span>
                </button>
                <button type="button" class="dropdown-item ${state.page === 'contenidos' ? 'active' : ''}" data-nav="contenidos">
                  ${svgIcon('fileText', 18, 'color: var(--cyan-500); margin-top: 2px;')}
                  <span>
                    <span class="dropdown-item-title">Contenidos Básicos</span>
                    <span class="dropdown-item-desc">Programa mínimo de cada asignatura</span>
                  </span>
                </button>
              </div>
            </div>

            <div class="nav-item">
              <button type="button" class="nav-btn ${state.page === 'sedes' ? 'active' : ''}" data-nav="sedes">
                ${svgIcon('map', 16)}
                Sedes
              </button>
            </div>

            <div class="nav-item">
              <button type="button" class="nav-btn ${state.page === 'costos' ? 'active' : ''}" data-nav="costos">
                ${svgIcon('dollar', 16)}
                Costos
              </button>
            </div>

            <div class="nav-item ${state.openMenu === 'ingreso' ? 'open' : ''}">
              <button type="button" class="nav-btn nav-btn-ingreso ${isIngreso ? 'active' : ''}" data-submenu="ingreso">
                ${svgIcon(state.ingresoAuth ? 'checkCircle' : 'lock', 15)}
                Ingreso Alumnos
                ${svgIcon('chevronDown', 14)}
              </button>
              <div class="dropdown-menu">
                <button type="button" class="dropdown-item ${state.page === 'profesores' ? 'active' : ''}" data-nav="profesores">
                  ${svgIcon('users', 18, 'color: var(--cyan-500); margin-top: 2px;')}
                  <span>
                    <span class="dropdown-item-title">Docentes</span>
                    <span class="dropdown-item-desc">Cuerpo docente y materias</span>
                  </span>
                </button>
                <button type="button" class="dropdown-item ${state.page === 'whatsapp' ? 'active' : ''}" data-nav="whatsapp">
                  ${svgIcon('messageCircle', 18, 'color: var(--cyan-500); margin-top: 2px;')}
                  <span>
                    <span class="dropdown-item-title">Grupos de WhatsApp</span>
                    <span class="dropdown-item-desc">Acceso por código QR para 1° y 2° año</span>
                  </span>
                </button>
                <button type="button" class="dropdown-item ${state.page === 'formulario' ? 'active' : ''}" data-nav="formulario">
                  ${svgIcon('mail', 18, 'color: var(--cyan-500); margin-top: 2px;')}
                  <span>
                    <span class="dropdown-item-title">Formulario</span>
                    <span class="dropdown-item-desc">Registro de Legajo, Apellido, Nombre y Email</span>
                  </span>
                </button>
              </div>
            </div>
          </nav>

          <div style="display: flex; align-items: center; gap: 0.5rem; flex-shrink: 0;">
            <button
              type="button"
              class="theme-toggle"
              id="btn-theme-toggle"
              aria-label="${state.theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}"
              title="${state.theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}"
            >
              ${svgIcon(state.theme === 'dark' ? 'sun' : 'moon', 18)}
            </button>

            <button
              class="mobile-toggle"
              id="btn-mobile-toggle"
              aria-label="${state.mobileOpen ? 'Cerrar menú' : 'Abrir menú'}"
              type="button"
            >
              ${svgIcon(state.mobileOpen ? 'x' : 'menu', 24)}
            </button>
          </div>
        </div>
      </header>
    `;
  }

  // ===== PORTADA =====
  function renderPortada() {
    return `
      <section class="hero">
        <img src="assets/logo-tup-white.png" alt="" aria-hidden="true" class="hero-watermark" />
        <div class="container hero-grid">
          <div class="hero-intro">
            <div class="hero-live-pill">
              <span class="hero-live-dot" aria-hidden="true"></span>
              <span>UTN · Facultad Regional Rafaela</span>
            </div>
            <h1 class="hero-title">Tecnicatura Universitaria en Programación</h1>
            <div class="hero-desc-panel">
              <p>
                Carrera universitaria oficial de pregrado orientada al diseño, desarrollo,
                prueba y mantenimiento de software.
              </p>
              <div class="hero-highlights">
                <span class="hero-highlight-chip">${svgIcon('clock', 13)} Formación intensiva de 2 años</span>
                <span class="hero-highlight-chip">${svgIcon('code', 13)} Práctica en laboratorio</span>
                <span class="hero-highlight-chip">${svgIcon('globe', 13)} Vinculación tecnológica regional</span>
              </div>
            </div>
            <div class="hero-actions">
              <button type="button" class="btn btn-primary" data-nav="plan">
                <span class="btn-icon-circle">${svgIcon('book', 16)}</span>
                <span>Ver Plan de Estudio</span>
              </button>
              <button type="button" class="btn btn-outline-light" data-nav="horarios">
                <span class="btn-icon-circle">${svgIcon('clock', 16)}</span>
                <span>Horarios y Calendario</span>
              </button>
            </div>
            <div class="hero-stats">
              <div class="hero-stat-pill">
                <div class="hero-stat-val">2 Años</div>
                <div class="hero-stat-lbl">4 Cuatrimestres</div>
              </div>
              <div class="hero-stat-pill">
                <div class="hero-stat-val">18 Materias</div>
                <div class="hero-stat-lbl">Incluye Trabajo Final</div>
              </div>
              <div class="hero-stat-pill">
                <div class="hero-stat-val">Plan 2024</div>
                <div class="hero-stat-lbl">Ord. CS N° 2019/2023</div>
              </div>
            </div>
          </div>

          <div class="hero-showcase">
            <div class="hero-logo-wrap">
              <img src="assets/logo-tup-white.png" alt="Logo TUP" class="hero-logo-img" />
            </div>
            <div class="hero-card-meta">
              <div class="hero-card-row">
                ${svgIcon('mapPin', 17, 'color: var(--cyan-400);')}
                <span>
                  Sede Rafaela: Manuel Acuña 49, Rafaela (Santa Fe) ·
                  <a href="https://www.frra.utn.edu.ar/" target="_blank" rel="noreferrer" style="color: var(--cyan-400); text-decoration: underline;">frra.utn.edu.ar</a>
                </span>
              </div>
              <div class="hero-card-row">
                ${svgIcon('mapPin', 17, 'color: var(--cyan-400);')}
                <span>
                  Sede Extensión Académica Ceres: Polo Educativo y Tecnológico (Paseo de la Vida, Ruta Nac. N° 34) ·
                  <a href="https://campusvirtual.ceres.gob.ar/" target="_blank" rel="noreferrer" style="color: var(--cyan-400); text-decoration: underline;">Campus Virtual Ceres</a>
                </span>
              </div>
              <div class="hero-card-row">
                ${svgIcon('award', 17, 'color: var(--cyan-400);')}
                <span>Título: Técnico/a Universitario/a en Programación</span>
              </div>
              <div class="hero-card-row">
                ${svgIcon('clock', 17, 'color: var(--cyan-400);')}
                <span>Cursado presencial — Turno Noche</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">Formación técnica universitaria con salida laboral real</h2>
              <p class="section-desc">
                La TUP de UTN Rafaela combina fundamentos sólidos en algoritmos, bases de
                datos y arquitectura de sistemas con tecnologías actuales de desarrollo web y análisis de datos.
              </p>
            </div>
          </div>

          <div class="bento-pillars">
            <article class="card card-hover bento-featured">
              <div>
                <div class="icon-box">${svgIcon('code', 22)}</div>
                <h3 style="font-size: 1.28rem; margin-bottom: 0.6rem;">Perfil del Egresado</h3>
                <p style="font-size: 0.96rem; max-width: 560px;">
                  Capacitado para analizar requerimientos, diseñar bases de datos, programar
                  aplicaciones web y de escritorio, y participar en equipos ágiles de desarrollo.
                </p>
              </div>
              <div class="bento-tags">
                <span class="bento-tag">Algoritmos y Estructuras</span>
                <span class="bento-tag">Bases de Datos</span>
                <span class="bento-tag">Desarrollo Web</span>
                <span class="bento-tag">Análisis de Datos</span>
                <span class="bento-tag">Equipos Ágiles</span>
              </div>
            </article>

            <article class="card card-hover bento-card-soft">
              <div class="icon-box">${svgIcon('briefcase', 22)}</div>
              <h3 style="font-size: 1.12rem; margin-bottom: 0.5rem; color: var(--navy-900);">Alcances del Título</h3>
              <p style="font-size: 0.92rem; color: var(--slate-600);">
                Inserción en empresas de software, áreas IT de industrias locales, consultoría
                tecnológica y desarrollo independiente de soluciones digitales.
              </p>
            </article>

            <article class="card card-hover bento-card-soft">
              <div class="icon-box">${svgIcon('gradCap', 22)}</div>
              <h3 style="font-size: 1.12rem; margin-bottom: 0.5rem; color: var(--navy-900);">Vinculación Tecnológica</h3>
              <p style="font-size: 0.92rem; color: var(--slate-600);">
                Práctica intensiva desde el primer cuatrimestre con laboratorios equipados,
                proyectos integradores y vínculo con el ecosistema productivo de Rafaela y la región.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section class="section section-alt">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">Explorá la información académica</h2>
            </div>
          </div>
          <div class="grid-4">
            <button type="button" class="card card-hover bento-action-card" data-nav="horarios">
              <div>
                <div class="icon-box">${svgIcon('clock', 22)}</div>
                <h3 style="font-size: 1.05rem; color: var(--navy-900); margin-bottom: 0.35rem;">Horarios de Cursado</h3>
                <p style="font-size: 0.88rem; color: var(--slate-600);">Grilla por año, cuatrimestre, aula y modalidad.</p>
              </div>
              <span class="bento-action-arrow">Explorar ${svgIcon('arrowRight', 14)}</span>
            </button>
            <button type="button" class="card card-hover bento-action-card" data-nav="calendario">
              <div>
                <div class="icon-box">${svgIcon('calendar', 22)}</div>
                <h3 style="font-size: 1.05rem; color: var(--navy-900); margin-bottom: 0.35rem;">Calendario Académico</h3>
                <p style="font-size: 0.88rem; color: var(--slate-600);">Inscripciones, inicios de cuatrimestre y mesas de examen.</p>
              </div>
              <span class="bento-action-arrow">Explorar ${svgIcon('arrowRight', 14)}</span>
            </button>
            <button type="button" class="card card-hover bento-action-card" data-nav="plan">
              <div>
                <div class="icon-box">${svgIcon('book', 22)}</div>
                <h3 style="font-size: 1.05rem; color: var(--navy-900); margin-bottom: 0.35rem;">Plan de Estudio 2024</h3>
                <p style="font-size: 0.88rem; color: var(--slate-600);">Carga horaria y estructura de los 4 cuatrimestres.</p>
              </div>
              <span class="bento-action-arrow">Explorar ${svgIcon('arrowRight', 14)}</span>
            </button>
            <button type="button" class="card card-hover bento-action-card" data-nav="correlatividades">
              <div>
                <div class="icon-box">${svgIcon('gitBranch', 22)}</div>
                <h3 style="font-size: 1.05rem; color: var(--navy-900); margin-bottom: 0.35rem;">Correlatividades</h3>
                <p style="font-size: 0.88rem; color: var(--slate-600);">Consultá qué materias necesitás para cursar y rendir.</p>
              </div>
              <span class="bento-action-arrow">Explorar ${svgIcon('arrowRight', 14)}</span>
            </button>
          </div>
        </div>
      </section>
    `;
  }

  // ===== 20 AÑOS (PÁGINA CONMEMORATIVA 20a.html) =====
  function render20Anios() {
    const emblemSrc =
      state.theme === 'dark' ? 'assets/logo-tup-20-white.png' : 'assets/logo-tup-20-navy.png';

    return `
      <section class="hero hero-anniversary">
        <img src="assets/logo-tup-20-white.png" alt="" aria-hidden="true" class="hero-watermark" />
        <div class="container hero-grid">
          <div>
            <div class="anniversary-pill">
              ${svgIcon('award', 15)}
              2007 – 2027 · 20 Años de la Carrera
            </div>
            <h1 class="hero-title">
              <span class="gold-accent">20 Años</span> formando profesionales en
              <span>Programación</span>
            </h1>
            <p class="hero-subtitle">
              Celebramos dos décadas de la Tecnicatura Universitaria en Programación en la
              UTN Facultad Regional Rafaela: veinte años de historia, laboratorios, docentes
              y graduados impulsando el desarrollo de software en Rafaela, Ceres y toda la región.
            </p>
            <div class="hero-actions">
              <button type="button" class="btn btn-primary" data-nav="plan">
                <span class="btn-icon-circle">${svgIcon('book', 16)}</span>
                <span>Ver Plan de Estudio</span>
              </button>
              <button type="button" class="btn btn-outline-light" data-nav="horarios">
                <span class="btn-icon-circle">${svgIcon('clock', 16)}</span>
                <span>Horarios y Calendario</span>
              </button>
            </div>
            <div class="hero-stats">
              <div>
                <div class="hero-stat-val">20 Años</div>
                <div class="hero-stat-lbl">Trayectoria 2007 – 2027</div>
              </div>
              <div>
                <div class="hero-stat-val">2 Años</div>
                <div class="hero-stat-lbl">4 Cuatrimestres · 18 Materias</div>
              </div>
              <div>
                <div class="hero-stat-val">2 Sedes</div>
                <div class="hero-stat-lbl">Rafaela y Ceres</div>
              </div>
            </div>
          </div>

          <div class="hero-card hero-20-card">
            <div class="hero-20-logo-wrap">
              <img
                src="assets/logo-tup-20-white.png"
                alt="20 Años TUP UTN Facultad Regional Rafaela (2007 - 2027)"
                class="hero-20-logo"
              />
            </div>
            <div class="hero-card-meta">
              <div class="hero-card-row">
                ${svgIcon('mapPin', 17, 'color: var(--cyan-400);')}
                <span>
                  Sede Rafaela: Manuel Acuña 49, Rafaela (Santa Fe) ·
                  <a href="https://www.frra.utn.edu.ar/" target="_blank" rel="noreferrer" style="color: var(--cyan-400); text-decoration: underline;">frra.utn.edu.ar</a>
                </span>
              </div>
              <div class="hero-card-row">
                ${svgIcon('mapPin', 17, 'color: var(--cyan-400);')}
                <span>
                  Sede Extensión Académica Ceres: Polo Educativo y Tecnológico (Paseo de la Vida, Ruta Nac. N° 34) ·
                  <a href="https://campusvirtual.ceres.gob.ar/" target="_blank" rel="noreferrer" style="color: var(--cyan-400); text-decoration: underline;">Campus Virtual Ceres</a>
                </span>
              </div>
              <div class="hero-card-row">
                ${svgIcon('award', 17, 'color: var(--cyan-400);')}
                <span>Título: Técnico/a Universitario/a en Programación</span>
              </div>
              <div class="hero-card-row">
                ${svgIcon('clock', 17, 'color: var(--cyan-400);')}
                <span>Cursado presencial — Turno Noche</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="anniversary-banner-card">
            <img
              src="${emblemSrc}"
              alt="Emblema 20 Años TUP UTN FRRA 2007 - 2027"
              class="anniversary-banner-logo"
            />
            <div>
              <span class="milestone-year">Edición Conmemorativa · 2007 – 2027</span>
              <h2 class="section-title" style="margin-bottom: 0.5rem;">Dos décadas construyendo futuro tecnológico</h2>
              <p style="font-size: 0.95rem; color: var(--slate-600); line-height: 1.65;">
                Desde su inicio en 2007 en UTN Facultad Regional Rafaela, la TUP acompañó la
                transformación digital de la región formando programadores con sólidos fundamentos
                en algoritmos, bases de datos, ingeniería de software y tecnologías web modernas.
              </p>
            </div>
          </div>

          <div class="grid-3">
            <article class="card card-hover">
              <span class="milestone-year">2007 · Origen</span>
              <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem; color: var(--navy-900);">Nacimiento en UTN Rafaela</h3>
              <p style="font-size: 0.92rem; color: var(--slate-600);">
                Creada para dar respuesta a la creciente demanda de talento en programación y
                sistemas, combinando rigor universitario con práctica intensiva desde el primer día.
              </p>
            </article>
            <article class="card card-hover">
              <span class="milestone-year">Evolución · Plan 2024</span>
              <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem; color: var(--navy-900);">Actualización y Expansión</h3>
              <p style="font-size: 0.92rem; color: var(--slate-600);">
                Plan de estudios renovado con desarrollo full-stack, análisis de datos, gestión
                ágil y Trabajo Final Integrador, sumando también el dictado en Sede Extensión Académica Ceres.
              </p>
            </article>
            <article class="card card-hover">
              <span class="milestone-year">2027 · 20 Años</span>
              <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem; color: var(--navy-900);">Comunidad TUP</h3>
              <p style="font-size: 0.92rem; color: var(--slate-600); margin-bottom: 0.85rem;">
                Veinte años de egresados y docentes que hoy integran equipos de desarrollo en
                empresas locales, nacionales e internacionales.
              </p>
              <button type="button" class="btn btn-secondary btn-sm" data-nav="profesores">
                <span class="btn-icon-circle">${svgIcon('users', 14)}</span>
                <span>Ver Docentes</span>
              </button>
            </article>
          </div>
        </div>
      </section>
    `;
  }

  // ===== HORARIOS =====
  function renderHorarios() {
    const termCommissions = DATA.COMMISSIONS.filter(
      (c) => c.anio === state.schedAnio && c.cuatrimestre === state.schedCuat,
    );
    if (!termCommissions.some((c) => c.id === state.schedComId)) {
      state.schedComId = termCommissions[0] ? termCommissions[0].id : '';
      state.selectedSlotId = null;
    }
    const activeCommission = termCommissions.find((c) => c.id === state.schedComId) || null;
    const filtered = DATA.SCHEDULES
      .filter((item) => item.comisionId === state.schedComId)
      .sort((a, b) => {
        const d = (DAY_ORDER[a.dia] || 99) - (DAY_ORDER[b.dia] || 99);
        return d !== 0 ? d : a.horario.localeCompare(b.horario);
      });
    const activeDays = DAYS_LIST.filter((d) => filtered.some((r) => r.dia === d));
    const selectedSlot = filtered.find((r) => r.id === state.selectedSlotId) || null;
    const selectedSlotProfs = selectedSlot ? resolveProfessorsForSlot(selectedSlot, activeCommission) : [];
    const commissionAula =
      activeCommission && activeCommission.localidad === 'Ceres'
        ? ''
        : activeCommission && activeCommission.aula
        ? activeCommission.aula.trim()
        : '';

    return `
      <div class="page-banner">
        <div class="container">
          <h1 class="page-banner-title">Horarios de Cursado</h1>
          <p class="page-banner-sub">
            Consultá los días, franjas horarias, aulas y docentes asignados por año, cuatrimestre y comisión.
          </p>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="card" style="margin-bottom: 1.5rem; display: grid; gap: 1rem;">
            <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; justify-content: space-between;">
              <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center;">
                <button type="button" class="filter-pill ${state.schedAnio === 1 ? 'active' : ''}" data-sched-anio="1">1° Año</button>
                <button type="button" class="filter-pill ${state.schedAnio === 2 ? 'active' : ''}" data-sched-anio="2">2° Año</button>
                <span style="width: 1px; height: 24px; background: var(--slate-200); margin: 0 0.25rem;"></span>
                <button type="button" class="filter-pill ${state.schedCuat === 1 ? 'active' : ''}" data-sched-cuat="1">1° Cuatrimestre</button>
                <button type="button" class="filter-pill ${state.schedCuat === 2 ? 'active' : ''}" data-sched-cuat="2">2° Cuatrimestre</button>
              </div>

              <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center;">
                <div style="display: inline-flex; gap: 0.25rem; background: var(--slate-50); padding: 0.2rem; border-radius: 999px; border: 1px solid var(--slate-200);">
                  <button type="button" class="filter-pill ${state.schedView === 'board' ? 'active' : ''}" style="padding: 0.35rem 0.75rem; font-size: 0.8rem; border: none;" data-sched-view="board">
                    ${svgIcon('layoutGrid', 14, 'margin-right: 5px; vertical-align: -2px;')}
                    Por Día
                  </button>
                  <button type="button" class="filter-pill ${state.schedView === 'table' ? 'active' : ''}" style="padding: 0.35rem 0.75rem; font-size: 0.8rem; border: none;" data-sched-view="table">
                    ${svgIcon('table', 14, 'margin-right: 5px; vertical-align: -2px;')}
                    Tabla
                  </button>
                </div>

                <button type="button" class="btn btn-secondary" id="btn-export-sched" ${filtered.length === 0 ? 'disabled' : ''}>
                  <span class="btn-icon-circle">${svgIcon('imageDown', 16)}</span>
                  <span>Exportar imagen</span>
                </button>
                <button type="button" class="btn btn-secondary" data-nav="calendario">
                  <span class="btn-icon-circle">${svgIcon('calendar', 16)}</span>
                  <span>Calendario Académico</span>
                </button>
              </div>
            </div>

            <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; padding-top: 0.75rem; border-top: 1px solid var(--slate-200);">
              <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem;">
                <span style="font-size: 0.82rem; font-weight: 700; color: var(--slate-500); margin-right: 0.25rem;">Comisión:</span>
                ${
                  termCommissions.length === 0
                    ? '<span style="font-size: 0.86rem; color: var(--slate-500);">No hay comisiones cargadas para este cuatrimestre.</span>'
                    : termCommissions
                        .map(
                          (com) => `
                          <button type="button" class="filter-pill ${state.schedComId === com.id ? 'active' : ''}" data-sched-com="${esc(com.id)}">
                            ${esc(com.nombre)}
                          </button>
                        `,
                        )
                        .join('')
                }
              </div>

              ${
                activeCommission && commissionAula
                  ? `<div class="badge badge-cyan" style="padding: 0.4rem 0.85rem; font-size: 0.82rem;">
                      ${svgIcon('mapPin', 14)}
                      Aula / Laboratorio: <strong>${esc(commissionAula)}</strong>
                    </div>`
                  : ''
              }
            </div>
          </div>

          ${
            filtered.length === 0
              ? `<div class="card" style="text-align: center; padding: 2.5rem;"><p style="color: var(--slate-500);">No hay horarios cargados para esta comisión.</p></div>`
              : state.schedView === 'board'
              ? `
                <div class="schedule-board">
                  ${activeDays
                    .map((day) => {
                      const dayRows = filtered.filter((r) => r.dia === day);
                      return `
                        <div class="schedule-day-col">
                          <div class="schedule-day-head">
                            <span>${esc(day)}</span>
                            <span style="font-size: 0.72rem; font-weight: 600; opacity: 0.85;">
                              ${dayRows.length} ${dayRows.length === 1 ? 'clase' : 'clases'}
                            </span>
                          </div>
                          <div class="schedule-day-body">
                            ${dayRows
                              .map((row) => {
                                const isSel = state.selectedSlotId === row.id;
                                return `
                                  <button type="button" class="schedule-slot-card ${isSel ? 'selected' : ''}" data-slot-id="${esc(row.id)}">
                                    <div class="schedule-slot-top">
                                      <span class="schedule-slot-time">
                                        ${svgIcon('clock', 13)}
                                        ${esc(row.horario)}
                                      </span>
                                      <span class="badge ${row.modalidad === 'Presencial' ? 'badge-cyan' : 'badge-info'}" style="font-size: 0.7rem; padding: 0.15rem 0.5rem;">
                                        ${esc(row.modalidad)}
                                      </span>
                                    </div>
                                    <div class="schedule-slot-subject">${esc(row.materia)}</div>
                                    <div style="font-size: 0.74rem; color: var(--cyan-500); font-weight: 600;">
                                      ${isSel ? 'Docentes mostrados abajo' : 'Clic para ver docentes'}
                                    </div>
                                  </button>
                                `;
                              })
                              .join('')}
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>

                ${
                  selectedSlot
                    ? (() => {
                        const profBodyHtml =
                          selectedSlotProfs.length === 0
                            ? '<p style="font-size: 0.9rem; color: var(--slate-500);">Docente a designar para esta asignatura y localidad.</p>'
                            : `<div class="grid-2">
                                ${selectedSlotProfs
                                  .map(
                                    (p) => `
                                    <div style="padding: 0.85rem 1rem; border-radius: var(--radius-sm); background: var(--slate-50); border: 1px solid var(--slate-200); display: grid; gap: 0.35rem;">
                                      <div style="display: flex; align-items: center; gap: 0.5rem; font-weight: 700; color: var(--slate-950);">
                                        ${svgIcon('user', 16, 'color: var(--cyan-500);')}
                                        <span>${esc(p.nombre)}</span>
                                      </div>
                                      ${
                                        p.email
                                          ? `<a href="mailto:${esc(p.email)}" style="display: inline-flex; align-items: center; gap: 0.45rem; font-size: 0.84rem; color: var(--cyan-500); font-weight: 600;">
                                              ${svgIcon('mail', 14)}
                                              ${esc(p.email)}
                                            </a>`
                                          : ''
                                      }
                                      ${
                                        p.telefono
                                          ? `<span style="display: inline-flex; align-items: center; gap: 0.45rem; font-size: 0.84rem; color: var(--slate-600);">
                                              ${svgIcon('phone', 14)}
                                              ${esc(p.telefono)}
                                            </span>`
                                          : ''
                                      }
                                      ${getProfessorConsultas(p)
                                        .map(
                                          (c) => `
                                          <span style="display: inline-flex; align-items: center; gap: 0.45rem; font-size: 0.82rem; color: var(--slate-500);">
                                            ${svgIcon('clock', 14)}
                                            Observaciones: ${esc(c)}
                                          </span>
                                        `,
                                        )
                                        .join('')}
                                    </div>
                                  `,
                                  )
                                  .join('')}
                              </div>`;

                        return `
                          <div class="card sched-prof-inline" style="margin-top: 1.25rem; border-color: var(--cyan-500);">
                            <div style="margin-bottom: 0.85rem;">
                              <span class="badge badge-cyan" style="margin-bottom: 0.35rem;">
                                ${esc(selectedSlot.dia)} · ${esc(selectedSlot.horario)} · ${esc(selectedSlot.modalidad)}
                              </span>
                              <h2 style="font-size: 1.15rem; color: var(--navy-900);">Docentes de ${esc(selectedSlot.materia)}</h2>
                            </div>
                            ${profBodyHtml}
                          </div>
                        `;
                      })()
                    : ''
                }
              `
              : `
                <div class="table-wrap">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>Día</th>
                        <th>Horario</th>
                        <th>Asignatura</th>
                        <th>Profesor/es</th>
                        <th>Modalidad</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${filtered
                        .map((row) => {
                          const rowProfs = resolveProfessorsForSlot(row, activeCommission);
                          return `
                            <tr>
                              <td style="font-weight: 700; color: var(--slate-950);">${esc(row.dia)}</td>
                              <td style="white-space: nowrap;">${esc(row.horario)}</td>
                              <td style="font-weight: 600;">${esc(row.materia)}</td>
                              <td>
                                ${
                                  rowProfs.length === 0
                                    ? '<span style="color: var(--slate-500); font-size: 0.85rem;">A designar</span>'
                                    : `<div style="display: grid; gap: 0.2rem; font-size: 0.85rem;">
                                        ${rowProfs
                                          .map(
                                            (p) => `
                                            <span style="display: inline-flex; align-items: center; gap: 0.35rem;">
                                              ${svgIcon('user', 13, 'color: var(--cyan-500);')}
                                              ${esc(p.nombre)}
                                            </span>
                                          `,
                                          )
                                          .join('')}
                                      </div>`
                                }
                              </td>
                              <td>
                                <span class="badge ${row.modalidad === 'Presencial' ? 'badge-cyan' : 'badge-info'}">
                                  ${esc(row.modalidad)}
                                </span>
                              </td>
                            </tr>
                          `;
                        })
                        .join('')}
                    </tbody>
                  </table>
                </div>
              `
          }

          <div class="card" style="margin-top: 1.5rem; background: var(--slate-50);">
            <p style="font-size: 0.9rem; color: var(--slate-600);">
              <strong>Nota institucional:</strong> Los horarios y asignaciones de aulas pueden presentar
              ajustes al inicio de cada cuatrimestre. Verificá siempre tu comisión asignada en alumnado de UTN FRRA.
            </p>
          </div>
        </div>
      </section>

      ${
        selectedSlot && state.schedView === 'board'
          ? `<div class="modal-backdrop sched-prof-modal" id="sched-prof-modal" role="dialog" aria-modal="true" aria-labelledby="sched-prof-modal-title">
              <div class="modal-card">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.75rem; margin-bottom: 1rem;">
                  <div>
                    <span class="badge badge-cyan" style="margin-bottom: 0.35rem;">
                      ${esc(selectedSlot.dia)} · ${esc(selectedSlot.horario)} · ${esc(selectedSlot.modalidad)}
                    </span>
                    <h2 id="sched-prof-modal-title" style="font-size: 1.15rem; color: var(--navy-900);">Docentes de ${esc(selectedSlot.materia)}</h2>
                  </div>
                  <button type="button" class="btn btn-secondary btn-icon-only" style="flex-shrink: 0;" data-close-prof-modal aria-label="Cerrar">
                    ${svgIcon('x', 16)}
                  </button>
                </div>
                ${
                  selectedSlotProfs.length === 0
                    ? '<p style="font-size: 0.9rem; color: var(--slate-500);">Docente a designar para esta asignatura y localidad.</p>'
                    : `<div class="grid-2">
                        ${selectedSlotProfs
                          .map(
                            (p) => `
                            <div style="padding: 0.85rem 1rem; border-radius: var(--radius-sm); background: var(--slate-50); border: 1px solid var(--slate-200); display: grid; gap: 0.35rem;">
                              <div style="display: flex; align-items: center; gap: 0.5rem; font-weight: 700; color: var(--slate-950);">
                                ${svgIcon('user', 16, 'color: var(--cyan-500);')}
                                <span>${esc(p.nombre)}</span>
                              </div>
                              ${
                                p.email
                                  ? `<a href="mailto:${esc(p.email)}" style="display: inline-flex; align-items: center; gap: 0.45rem; font-size: 0.84rem; color: var(--cyan-500); font-weight: 600;">
                                      ${svgIcon('mail', 14)}
                                      ${esc(p.email)}
                                    </a>`
                                  : ''
                              }
                              ${
                                p.telefono
                                  ? `<span style="display: inline-flex; align-items: center; gap: 0.45rem; font-size: 0.84rem; color: var(--slate-600);">
                                      ${svgIcon('phone', 14)}
                                      ${esc(p.telefono)}
                                    </span>`
                                  : ''
                              }
                              ${getProfessorConsultas(p)
                                .map(
                                  (c) => `
                                  <span style="display: inline-flex; align-items: center; gap: 0.45rem; font-size: 0.82rem; color: var(--slate-500);">
                                    ${svgIcon('clock', 14)}
                                    Observaciones: ${esc(c)}
                                  </span>
                                `,
                                )
                                .join('')}
                            </div>
                          `,
                          )
                          .join('')}
                      </div>`
                }
              </div>
            </div>`
          : ''
      }
    `;
  }

  // ===== CALENDARIO =====
  function renderCalendario() {
    const allEvents = DATA.CALENDAR_EVENTS;
    const types = Array.from(new Set(allEvents.map((e) => e.tipo))).filter(Boolean);
    const visibleCards = sortCalendarEventsByStartAsc(allEvents).filter(
      (ev) => !isCalendarEventExpired(ev),
    );
    const activeCards = visibleCards.filter(
      (ev) => !isCalendarEventPast(ev) && (state.calTypeFilter === 'Todos' || ev.tipo === state.calTypeFilter),
    );
    const pastCards = visibleCards
      .filter(
        (ev) => isCalendarEventPast(ev) && (state.calTypeFilter === 'Todos' || ev.tipo === state.calTypeFilter),
      )
      .sort(
        (a, b) =>
          getCalendarEventEndISO(b).localeCompare(getCalendarEventEndISO(a)) ||
          getCalendarEventStartISO(b).localeCompare(getCalendarEventStartISO(a)),
      );

    const monthEvents = sortCalendarEventsByStartAsc(allEvents).filter(
      (ev) => state.calTypeFilter === 'Todos' || ev.tipo === state.calTypeFilter,
    );

    const annualBarClass = (tipo) => {
      if (tipo === 'Exámenes') return 'annual-bar-examen';
      if (tipo === 'Inscripción') return 'annual-bar-inscripcion';
      if (tipo === 'Institucional') return 'annual-bar-institucional';
      return 'annual-bar-cursado';
    };

    const badgeClass = (tipo) => {
      if (tipo === 'Exámenes') return 'badge-warning';
      if (tipo === 'Inscripción') return 'badge-success';
      if (tipo === 'Institucional') return 'badge-slate';
      return 'badge-cyan';
    };

    function eventsForDay(iso) {
      return monthEvents.filter((ev) => {
        const s = getCalendarEventStartISO(ev);
        const e = getCalendarEventEndISO(ev);
        if (!s || !e) return false;
        return iso >= s && iso <= e;
      });
    }

    const todayIso = getTodayISO();
    if (!state.calSelectedDayIso) state.calSelectedDayIso = todayIso;

    let bodyHtml = '';
    if (state.calView === 'cards') {
      const renderEventCard = (ev, isPast) => `
        <article class="card ${isPast ? '' : 'card-hover'}" style="${isPast ? 'opacity: 0.65; background: var(--slate-50);' : ''}">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; margin-bottom: 0.65rem;">
            <span class="badge ${isPast ? 'badge-slate' : 'badge-cyan'}">${esc(ev.tipo)}</span>
            <span style="font-size: 0.8rem; font-weight: 700; color: var(--slate-500);">${esc(ev.periodo)}</span>
          </div>
          <h3 style="font-size: 1.08rem; color: var(--navy-900); margin-bottom: 0.45rem;">${esc(ev.titulo)}</h3>
          <div style="display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.85rem; font-weight: 700; color: var(--cyan-500); margin-bottom: 0.55rem;">
            ${svgIcon('calendar', 15)}
            ${esc(ev.fecha)}
          </div>
          <p style="font-size: 0.88rem; color: var(--slate-600);">${esc(ev.detalle)}</p>
        </article>
      `;

      bodyHtml = `
        ${
          activeCards.length === 0
            ? '<div class="card" style="text-align: center; padding: 2rem;"><p style="color: var(--slate-500);">No hay eventos próximos para este filtro.</p></div>'
            : `<div class="grid-3">${activeCards.map((ev) => renderEventCard(ev, false)).join('')}</div>`
        }
        ${
          pastCards.length > 0
            ? `<div style="margin-top: 2.25rem;">
                <h2 style="font-size: 1.05rem; color: var(--slate-500); margin-bottom: 0.9rem;">Eventos pasados (últimos 30 días)</h2>
                <div class="grid-3">${pastCards.map((ev) => renderEventCard(ev, true)).join('')}</div>
              </div>`
            : ''
        }
      `;
    } else {
      const y = state.calYear;
      const selectedDayEvents = eventsForDay(state.calSelectedDayIso);

      bodyHtml = `
        <div style="display: grid; gap: 1.5rem;">
          <div class="card" style="padding: 1.25rem;">
            <div class="almanac-header">
              <div style="display: flex; align-items: center; gap: 0.5rem;">
                <button type="button" class="btn btn-secondary btn-icon-only" id="cal-prev-year" aria-label="Año anterior">
                  ${svgIcon('chevronLeft', 18)}
                </button>
                <h2 style="font-size: 1.25rem; color: var(--navy-900); min-width: 110px; text-align: center;">${y}</h2>
                <button type="button" class="btn btn-secondary btn-icon-only" id="cal-next-year" aria-label="Año siguiente">
                  ${svgIcon('chevronRight', 18)}
                </button>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="btn-export-cal-annual">
                <span class="btn-icon-circle">${svgIcon('imageDown', 14)}</span>
                <span>Exportar imagen</span>
              </button>
            </div>

            <div class="annual-grid">
              ${MONTH_NAMES.map((mName, mIdx) => {
                const firstDay = new Date(y, mIdx, 1);
                const daysInMonth = new Date(y, mIdx + 1, 0).getDate();
                const startPad = (firstDay.getDay() + 6) % 7;
                const cells = [];
                for (let i = 0; i < startPad; i++) cells.push(null);
                for (let d = 1; d <= daysInMonth; d++) cells.push(d);
                return `
                  <div class="annual-month-card">
                    <div class="annual-month-title">
                      <span>${mName}</span>
                    </div>
                    <div class="annual-mini-grid">
                      ${WEEKDAYS_SHORT.map((w) => `<div class="annual-mini-wd">${w}</div>`).join('')}
                      ${cells
                        .map((d) => {
                          if (!d) return '<div class="annual-day annual-day-empty"></div>';
                          const iso = `${y}-${String(mIdx + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                          const dayEvs = eventsForDay(iso);
                          const isToday = iso === todayIso;
                          const isSel = iso === state.calSelectedDayIso;
                          const bars = Array.from(new Set(dayEvs.map((e) => e.tipo))).slice(0, 3);
                          return `
                            <button
                              type="button"
                              class="annual-day ${isToday ? 'annual-day-today' : ''} ${isSel ? 'annual-day-selected' : ''}"
                              data-cal-day="${iso}"
                              title="${esc(dayEvs.map((e) => e.titulo).join(' · '))}"
                            >
                              <span class="annual-day-num">${d}</span>
                              ${
                                bars.length > 0
                                  ? `<span class="annual-bars">
                                      ${bars.map((tipo) => `<span class="annual-bar ${annualBarClass(tipo)}"></span>`).join('')}
                                    </span>`
                                  : ''
                              }
                            </button>
                          `;
                        })
                        .join('')}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <div class="annual-legend" aria-label="Referencias del calendario anual">
              <span class="annual-legend-item"><span class="annual-legend-bar annual-bar-cursado"></span>Cursado</span>
              <span class="annual-legend-item"><span class="annual-legend-bar annual-bar-examen"></span>Exámenes</span>
              <span class="annual-legend-item"><span class="annual-legend-bar annual-bar-inscripcion"></span>Inscripción</span>
              <span class="annual-legend-item"><span class="annual-legend-bar annual-bar-institucional"></span>Institucional / Receso</span>
            </div>
          </div>

          ${(() => {
            const selectedDayLabel = state.calSelectedDayIso.split('-').reverse().join('/');
            const dayBodyHtml =
              selectedDayEvents.length === 0
                ? '<p style="font-size: 0.9rem; color: var(--slate-500);">No hay eventos registrados para esta fecha. Hacé clic en cualquier día marcado del año para ver sus detalles.</p>'
                : `<div class="grid-2">
                    ${selectedDayEvents
                      .map(
                        (ev) => `
                        <article class="card">
                          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.45rem; gap: 0.5rem;">
                            <span class="badge ${badgeClass(ev.tipo)}">${esc(ev.tipo)}</span>
                            <span style="font-size: 0.8rem; color: var(--slate-500);">${esc(ev.periodo)} · ${esc(ev.fecha)}</span>
                          </div>
                          <h4 style="font-size: 1rem; color: var(--navy-900); margin-bottom: 0.3rem;">${esc(ev.titulo)}</h4>
                          <p style="font-size: 0.86rem; color: var(--slate-600);">${esc(ev.detalle)}</p>
                        </article>
                      `,
                      )
                      .join('')}
                  </div>`;

            return `
              <div class="card cal-day-inline">
                <h3 style="font-size: 1.05rem; color: var(--navy-900); margin-bottom: 0.75rem;">
                  Eventos del día ${selectedDayLabel}
                </h3>
                ${dayBodyHtml}
              </div>
            `;
          })()}
        </div>
      `;
    }

    return `
      <div class="page-banner">
        <div class="container">
          <h1 class="page-banner-title">Calendario Académico</h1>
          <p class="page-banner-sub">
            Fechas clave del ciclo lectivo en UTN Facultad Regional Rafaela: ingreso, inicio y
            cierre de cuatrimestres, mesas de exámenes finales y receso invernal.
          </p>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="card" style="margin-bottom: 1.5rem; display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: space-between; align-items: center;">
            <div class="filter-bar" style="margin-bottom: 0;">
              ${['Todos', ...types]
                .map(
                  (t) => `<button type="button" class="filter-pill ${state.calTypeFilter === t ? 'active' : ''}" data-cal-type="${esc(t)}">${esc(t)}</button>`,
                )
                .join('')}
            </div>

            <div style="display: inline-flex; gap: 0.25rem; background: var(--slate-50); padding: 0.2rem; border-radius: 999px; border: 1px solid var(--slate-200);">
              <button type="button" class="filter-pill ${state.calView === 'cards' ? 'active' : ''}" style="padding: 0.35rem 0.75rem; font-size: 0.8rem; border: none;" data-cal-view="cards">Tarjetas</button>
              <button type="button" class="filter-pill ${state.calView === 'year' ? 'active' : ''}" style="padding: 0.35rem 0.75rem; font-size: 0.8rem; border: none;" data-cal-view="year">Almanaque Anual</button>
            </div>
          </div>

          ${bodyHtml}
        </div>
      </section>

      ${
        state.calView === 'year' && state.calDayModalOpen
          ? (() => {
              const selectedDayLabel = state.calSelectedDayIso.split('-').reverse().join('/');
              const selectedDayEvents = eventsForDay(state.calSelectedDayIso);
              const dayBodyHtml =
                selectedDayEvents.length === 0
                  ? '<p style="font-size: 0.9rem; color: var(--slate-500);">No hay eventos registrados para esta fecha. Hacé clic en cualquier día marcado del año para ver sus detalles.</p>'
                  : `<div class="grid-2">
                      ${selectedDayEvents
                        .map(
                          (ev) => `
                          <article class="card">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.45rem; gap: 0.5rem;">
                              <span class="badge ${badgeClass(ev.tipo)}">${esc(ev.tipo)}</span>
                              <span style="font-size: 0.8rem; color: var(--slate-500);">${esc(ev.periodo)} · ${esc(ev.fecha)}</span>
                            </div>
                            <h4 style="font-size: 1rem; color: var(--navy-900); margin-bottom: 0.3rem;">${esc(ev.titulo)}</h4>
                            <p style="font-size: 0.86rem; color: var(--slate-600);">${esc(ev.detalle)}</p>
                          </article>
                        `,
                        )
                        .join('')}
                    </div>`;
              return `
                <div class="modal-backdrop cal-day-modal" id="cal-day-modal" role="dialog" aria-modal="true" aria-labelledby="cal-day-modal-title">
                  <div class="modal-card">
                    <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                      <h3 id="cal-day-modal-title" style="font-size: 1.08rem; color: var(--navy-900);">
                        Eventos del día ${selectedDayLabel}
                      </h3>
                      <button type="button" class="btn btn-secondary btn-icon-only" style="flex-shrink: 0;" data-close-cal-modal aria-label="Cerrar">
                        ${svgIcon('x', 16)}
                      </button>
                    </div>
                    ${dayBodyHtml}
                  </div>
                </div>
              `;
            })()
          : ''
      }
    `;
  }

  // ===== PLAN DE ESTUDIO =====
  function renderPlan() {
    const terms = [
      { key: '1-1', label: '1° Año · 1° Cuatrimestre', anio: 1, cuat: 1 },
      { key: '1-2', label: '1° Año · 2° Cuatrimestre', anio: 1, cuat: 2 },
      { key: '2-1', label: '2° Año · 1° Cuatrimestre', anio: 2, cuat: 3 },
      { key: '2-2', label: '2° Año · 2° Cuatrimestre', anio: 2, cuat: 4 },
    ];
    const visibleTerms =
      state.planFilter === 'all' ? terms : terms.filter((t) => t.key === state.planFilter);

    return `
      <div class="page-banner">
        <div class="container">
          <h1 class="page-banner-title">Plan de Estudio</h1>
          <p class="page-banner-sub">
            Estructura curricular oficial de la Tecnicatura Universitaria en Programación
            (UTN Rafaela), organizada en 2 años y 4 cuatrimestres más Trabajo Final Integrador.
          </p>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="filter-bar">
            <button type="button" class="filter-pill ${state.planFilter === 'all' ? 'active' : ''}" data-plan-filter="all">Todos los cuatrimestres</button>
            ${terms
              .map(
                (t) => `<button type="button" class="filter-pill ${state.planFilter === t.key ? 'active' : ''}" data-plan-filter="${t.key}">${t.label}</button>`,
              )
              .join('')}
          </div>

          <div style="display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.75rem;">
            ${visibleTerms
              .map((term) => {
                const items = DATA.SUBJECTS.filter(
                  (s) => s.anio === term.anio && s.cuatrimestre === term.cuat,
                );
                return `
                  <div class="card">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">
                      <h2 style="font-size: 1.2rem; color: var(--navy-900);">${term.label}</h2>
                      <span class="badge badge-navy">${items.length} asignaturas</span>
                    </div>
                    <div class="table-wrap">
                      <table class="data-table plan-table">
                        <thead>
                          <tr>
                            <th>N°</th>
                            <th>Asignatura</th>
                            <th>Hs. Semanales</th>
                            <th>Hs. Totales</th>
                            <th>Modalidad</th>
                            <th>Acciones</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${items
                            .map(
                              (s) => `
                              <tr>
                                <td style="font-weight: 700;">#${s.id}</td>
                                <td style="font-weight: 600; color: var(--slate-950);">${esc(s.nombre)}</td>
                                <td>${s.horasSemanales} hs</td>
                                <td>${s.horasTotales} hs</td>
                                <td><span class="badge ${s.id === 18 || s.tipo === 'Asincrónica' ? 'badge-info' : 'badge-cyan'}">${esc(s.tipo || (s.id === 18 ? 'Asincrónica' : 'Presencial'))}</span></td>
                                <td>
                                  <div style="display: flex; gap: 0.45rem; flex-wrap: wrap;">
                                    <button type="button" class="btn btn-primary btn-sm" data-nav="correlatividades" data-subj="${s.id}">
                                      <span class="btn-icon-circle">${svgIcon('gitBranch', 13)}</span>
                                      <span>Correlativas</span>
                                    </button>
                                    <button type="button" class="btn btn-secondary btn-sm" data-nav="contenidos" data-subj="${s.id}">
                                      <span class="btn-icon-circle">${svgIcon('fileText', 13)}</span>
                                      <span>Contenidos</span>
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            `,
                            )
                            .join('')}
                        </tbody>
                      </table>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      </section>
    `;
  }

  // ===== CORRELATIVIDADES =====
  function renderCorrelatividades() {
    const byId = (id) => DATA.SUBJECTS.find((s) => s.id === id);
    const selected = state.corrSelectedId !== null ? byId(state.corrSelectedId) : null;
    const unlocks = selected
      ? DATA.SUBJECTS.filter(
          (s) =>
            s.paraCursar.includes(selected.id) ||
            s.paraRendir.includes(selected.id) ||
            (s.id === 18 && selected.id !== 18),
        )
      : [];

    return `
      <div class="page-banner">
        <div class="container">
          <h1 class="page-banner-title">Régimen de Correlatividades</h1>
          <p class="page-banner-sub">
            Seleccioná cualquier asignatura para consultar qué materias necesitás tener
            cursadas (regulares) o aprobadas, y cuáles habilita hacia adelante.
          </p>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="card" style="margin-bottom: 1.75rem;">
            <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 1rem; margin-bottom: 1.25rem;">
              <div>
                <h2 style="font-size: 1.2rem; color: var(--navy-900);">Explorador interactivo</h2>
                <p style="font-size: 0.88rem; color: var(--slate-500);">Elegí una asignatura del menú o hacé clic en una fila de la tabla</p>
              </div>
              <select class="search-input" style="max-width: 360px; padding-left: 0.9rem;" id="corr-select">
                <option value="">-- Seleccioná una asignatura --</option>
                ${DATA.SUBJECTS.map(
                  (s) => `<option value="${s.id}" ${state.corrSelectedId === s.id ? 'selected' : ''}>#${s.id} · ${esc(s.nombre)} (${s.anio}° Año - ${s.cuatrimestre}° Cuat.)</option>`,
                ).join('')}
              </select>
            </div>

            ${
              !selected
                ? `<div style="background: var(--slate-50); padding: 2rem 1.25rem; border-radius: var(--radius-md); border: 1px dashed var(--slate-300); text-align: center; color: var(--slate-500);">
                    Seleccioná una asignatura arriba o hacé clic en cualquier fila de la tabla inferior para explorar sus correlatividades.
                  </div>`
                : `<div class="grid-3">
                    <div style="background: var(--slate-50); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--slate-200);">
                      <div style="font-size: 0.8rem; font-weight: 700; color: var(--slate-950); text-transform: uppercase; margin-bottom: 0.55rem;">
                        Para Cursar (Cursada Regular)
                      </div>
                      ${
                        selected.paraCursar.length === 0
                          ? '<span class="badge badge-success">Sin requisitos previos</span>'
                          : `<ul style="list-style: none; display: grid; gap: 0.4rem; font-size: 0.88rem;">
                              ${selected.paraCursar
                                .map((id) => {
                                  const req = byId(id);
                                  return `<li style="display: flex; align-items: center; gap: 0.4rem;">
                                    ${svgIcon('checkCircle', 15, 'color: var(--cyan-500);')}
                                    <button type="button" style="color: var(--slate-950); font-weight: 500; text-align: left;" data-corr-id="${id}">#${id} ${esc(req ? req.nombre : '')}</button>
                                  </li>`;
                                })
                                .join('')}
                            </ul>`
                      }
                    </div>

                    <div style="background: var(--slate-50); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--slate-200);">
                      <div style="font-size: 0.8rem; font-weight: 700; color: var(--slate-950); text-transform: uppercase; margin-bottom: 0.55rem;">
                        Para Cursar (Aprobada)
                      </div>
                      ${
                        selected.paraRendir.length === 0
                          ? '<span class="badge badge-success">Sin finales previos exigidos</span>'
                          : selected.id === 18
                          ? '<p style="font-size: 0.86rem; color: var(--slate-600);">Todas las asignaturas del plan (1 a 17) deben estar <strong>aprobadas</strong> para acreditar el TFI.</p>'
                          : `<ul style="list-style: none; display: grid; gap: 0.4rem; font-size: 0.88rem;">
                              ${selected.paraRendir
                                .map((id) => {
                                  const req = byId(id);
                                  return `<li style="display: flex; align-items: center; gap: 0.4rem;">
                                    ${svgIcon('checkCircle', 15, 'color: var(--navy-700);')}
                                    <button type="button" style="color: var(--slate-950); font-weight: 500; text-align: left;" data-corr-id="${id}">#${id} ${esc(req ? req.nombre : '')}</button>
                                  </li>`;
                                })
                                .join('')}
                            </ul>`
                      }
                    </div>

                    <div style="background: var(--cyan-50); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--cyan-100);">
                      <div style="font-size: 0.8rem; font-weight: 700; color: var(--slate-950); text-transform: uppercase; margin-bottom: 0.55rem;">
                        Habilita / Desbloquea
                      </div>
                      ${
                        unlocks.length === 0
                          ? '<span class="badge badge-slate">Asignatura de cierre</span>'
                          : `<ul style="list-style: none; display: grid; gap: 0.4rem; font-size: 0.88rem;">
                              ${unlocks
                                .map(
                                  (u) => `<li style="display: flex; align-items: center; gap: 0.4rem;">
                                    ${svgIcon('arrowRight', 15, 'color: var(--cyan-500);')}
                                    <button type="button" style="color: var(--slate-950); font-weight: 500; text-align: left;" data-corr-id="${u.id}">#${u.id} ${esc(u.nombre)}</button>
                                  </li>`,
                                )
                                .join('')}
                            </ul>`
                      }
                    </div>
                  </div>`
            }
          </div>

          <div class="corr-table-header">
            <div>
              <h2 style="font-size: 1.25rem; color: var(--navy-900); margin-bottom: 0.2rem;">Tabla Completa de Correlatividades</h2>
              <p style="font-size: 0.85rem; color: var(--slate-500);">Hacé clic en cualquier fila para resaltar sus dependencias en el explorador superior.</p>
            </div>
            <div class="corr-table-legend">
              <span class="badge badge-cyan">Cursada regular</span>
              <span class="badge badge-navy">Materia aprobada</span>
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table corr-table">
              <thead>
                <tr>
                  <th style="width: 64px; text-align: center;">N°</th>
                  <th style="min-width: 210px;">Asignatura</th>
                  <th style="width: 115px; text-align: center;">Ubicación</th>
                  <th>Para Cursar (Cursadas)</th>
                  <th>Para Cursar (Aprobadas)</th>
                </tr>
              </thead>
              <tbody>
                ${DATA.SUBJECTS.map(
                  (subj) => `
                  <tr class="${subj.id === state.corrSelectedId ? 'row-selected' : ''}" style="cursor: pointer;" data-corr-id="${subj.id}">
                    <td style="text-align: center;"><span class="corr-num-pill">#${subj.id}</span></td>
                    <td style="font-weight: 600; color: var(--slate-950);">${esc(subj.nombre)}</td>
                    <td style="text-align: center;"><span class="corr-term-badge">${subj.anio}° Año · ${subj.cuatrimestre}°C</span></td>
                    <td>
                      ${
                        subj.paraCursar.length === 0
                          ? '<span class="corr-empty">—</span>'
                          : `<div class="corr-badges-list">${subj.paraCursar.map((id) => `<span class="badge badge-cyan">#${id} ${esc(byId(id)?.nombre || '')}</span>`).join('')}</div>`
                      }
                    </td>
                    <td>
                      ${
                        subj.paraRendir.length === 0
                          ? '<span class="corr-empty">—</span>'
                          : subj.id === 18
                          ? '<div class="corr-badges-list"><span class="badge badge-navy">Todas (1 a 17) aprobadas</span></div>'
                          : `<div class="corr-badges-list">${subj.paraRendir.map((id) => `<span class="badge badge-navy">#${id} ${esc(byId(id)?.nombre || '')}</span>`).join('')}</div>`
                      }
                    </td>
                  </tr>
                `,
                ).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `;
  }

  // ===== CONTENIDOS BASICOS =====
  function renderContenidos() {
    const q = state.contSearch.trim().toLowerCase();
    const filtered = DATA.SUBJECTS.filter((s) => {
      const matchCuat =
        state.contCuatFilter === 'all' || `${s.anio}-${s.cuatrimestre}` === state.contCuatFilter;
      const matchSearch =
        !q ||
        s.nombre.toLowerCase().includes(q) ||
        s.contenidosBasicos.some((c) => c.toLowerCase().includes(q));
      return matchCuat && matchSearch;
    });

    return `
      <div class="page-banner">
        <div class="container">
          <h1 class="page-banner-title">Contenidos Básicos</h1>
          <p class="page-banner-sub">
            Programas mínimos, objetivos y ejes temáticos de cada asignatura de la
            Tecnicatura Universitaria en Programación (Plan 2024).
          </p>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div style="display: flex; flex-wrap: wrap; gap: 1rem; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
            <div class="search-box" style="flex: 1; min-width: 240px;">
              ${svgIcon('search', 17, 'position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--slate-500);')}
              <input type="text" class="search-input" id="cont-search" value="${esc(state.contSearch)}" placeholder="Buscar materia o tema (ej: Python, SQL, React, Docker...)" />
            </div>
            <div class="filter-bar" style="margin-bottom: 0;">
              ${[
                { k: 'all', l: 'Todas' },
                { k: '1-1', l: '1° Año · 1° Cuat' },
                { k: '1-2', l: '1° Año · 2° Cuat' },
                { k: '2-3', l: '2° Año · 1° Cuat' },
                { k: '2-4', l: '2° Año · 2° Cuat' },
              ]
                .map(
                  (f) => `<button type="button" class="filter-pill ${state.contCuatFilter === f.k ? 'active' : ''}" data-cont-cuat="${f.k}">${f.l}</button>`,
                )
                .join('')}
            </div>
          </div>

          <div style="display: grid; gap: 0.85rem;">
            ${filtered
              .map((subj) => {
                const open = state.contExpanded.has(subj.id);
                return `
                  <article class="card">
                    <button type="button" style="width: 100%; display: flex; justify-content: space-between; align-items: center; text-align: left; gap: 1rem;" data-cont-toggle="${subj.id}">
                      <div style="display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap;">
                        <span class="badge badge-navy">#${subj.id}</span>
                        <h2 style="font-size: 1.05rem; color: var(--navy-900);">${esc(subj.nombre)}</h2>
                        <span class="badge badge-cyan">${subj.anio}° Año · ${subj.cuatrimestre}° Cuat.</span>
                      </div>
                      ${svgIcon(open ? 'chevronDown' : 'chevronRight', 18, 'color: var(--slate-500);')}
                    </button>
                    ${
                      open
                        ? `<div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--slate-200);">
                            <p style="font-size: 0.9rem; color: var(--slate-600); margin-bottom: 0.75rem;">${esc(subj.objetivo)}</p>
                            <div style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; color: var(--slate-950); margin-bottom: 0.5rem;">Ejes temáticos</div>
                            <ul style="padding-left: 1.25rem; display: grid; gap: 0.35rem; font-size: 0.9rem; color: var(--slate-600);">
                              ${subj.contenidosBasicos.map((c) => `<li>${esc(c)}</li>`).join('')}
                            </ul>
                          </div>`
                        : ''
                    }
                  </article>
                `;
              })
              .join('')}
          </div>
        </div>
      </section>
    `;
  }

  // ===== PROFESORES =====
  function renderProfesores() {
    const q = state.profQuery.trim().toLowerCase();
    const filtered = DATA.PROFESSORS.filter((p) => {
      const matchYear = state.profYear === 'all' || String(p.anio) === state.profYear;
      const matchLoc =
        state.profLocalidad === 'all' ||
        p.localidad === 'Ambas' ||
        p.localidad === state.profLocalidad;
      const matchQ =
        !q ||
        p.nombre.toLowerCase().includes(q) ||
        (p.asignaturas || []).some((a) => getAssignmentLabel(a.subjectId).toLowerCase().includes(q));
      return matchYear && matchLoc && matchQ;
    });

    return `
      <div class="page-banner">
        <div class="container">
          <h1 class="page-banner-title">Contacto Profesores</h1>
          <p class="page-banner-sub">
            Canales de comunicación institucional, cátedras asignadas por localidad y observaciones
            del equipo docente.
          </p>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div style="display: flex; flex-wrap: wrap; gap: 1rem; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
            <div class="search-box" style="flex: 1; min-width: 240px;">
              ${svgIcon('search', 17, 'position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--slate-500);')}
              <input type="text" class="search-input" id="prof-search" value="${esc(state.profQuery)}" placeholder="Buscar docente o asignatura..." />
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
              ${[
                { k: 'all', l: 'Todos' },
                { k: '1', l: '1° Año' },
                { k: '2', l: '2° Año' },
              ]
                .map(
                  (f) => `<button type="button" class="filter-pill ${state.profYear === f.k ? 'active' : ''}" data-prof-year="${f.k}">${f.l}</button>`,
                )
                .join('')}
              <span style="width: 1px; height: 24px; background: var(--slate-200); margin: 0 0.25rem;"></span>
              ${['all', 'Rafaela', 'Ceres']
                .map(
                  (l) => `<button type="button" class="filter-pill ${state.profLocalidad === l ? 'active' : ''}" data-prof-loc="${l}">${l === 'all' ? 'Todas las sedes' : l}</button>`,
                )
                .join('')}
            </div>
          </div>

          <div class="grid-3">
            ${filtered
              .map((prof) => {
                const email = prof.email ? prof.email.trim() : '';
                const tel = prof.telefono ? prof.telefono.trim() : '';
                const obs = getProfessorConsultas(prof);
                const hasContact = Boolean(email || tel || obs.length > 0);
                return `
                  <article class="card card-hover" style="display: flex; flex-direction: column; gap: 0.75rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;">
                      <span class="badge badge-navy">${prof.anio}° Año</span>
                      <span class="badge badge-cyan">${esc(formatLocalityLabel(prof.localidad))}</span>
                    </div>
                    <h2 style="font-size: 1.12rem; color: var(--navy-900);">${esc(prof.nombre)}</h2>
                    ${
                      prof.asignaturas && prof.asignaturas.length > 0
                        ? `<div style="display: flex; flex-wrap: wrap; gap: 0.35rem;">
                            ${prof.asignaturas
                              .map(
                                (a) => `<span class="badge badge-slate" style="font-size: 0.74rem;">${esc(getAssignmentLabel(a.subjectId))} (${esc(formatLocalityLabel(a.localidad))})</span>`,
                              )
                              .join('')}
                          </div>`
                        : ''
                    }
                    ${
                      hasContact
                        ? `<div style="margin-top: auto; padding-top: 0.75rem; border-top: 1px solid var(--slate-200); display: grid; gap: 0.4rem; font-size: 0.85rem; color: var(--slate-600);">
                            ${
                              email
                                ? `<a href="mailto:${esc(email)}" style="display: flex; align-items: center; gap: 0.5rem; color: var(--cyan-500); font-weight: 600;">
                                    ${svgIcon('mail', 15)}
                                    <span>${esc(email)}</span>
                                  </a>`
                                : ''
                            }
                            ${
                              tel
                                ? `<div style="display: flex; align-items: center; gap: 0.5rem;">
                                    ${svgIcon('phone', 15, 'color: var(--slate-500);')}
                                    <span>${esc(tel)}</span>
                                  </div>`
                                : ''
                            }
                            ${obs
                              .map(
                                (c) => `<div style="display: flex; align-items: center; gap: 0.5rem;">
                                  ${svgIcon('clock', 15, 'color: var(--slate-500);')}
                                  <span>Observaciones: ${esc(c)}</span>
                                </div>`,
                              )
                              .join('')}
                          </div>`
                        : ''
                    }
                  </article>
                `;
              })
              .join('')}
          </div>
        </div>
      </section>
    `;
  }

  // ===== COSTOS =====
  function renderCostos() {
    const costos = DATA.COSTOS || {
      titulo: 'Esquema Arancelario',
      subtitulo: 'Carrera universitaria de pregrado autofinanciada',
      matricula: 'Sin costo.',
      cuotaEmail: 'cooperadora@frra.utn.edu.ar',
      actualizacion:
        'Los valores se actualizan periódicamente según disposición institucional de la Facultad Regional.',
    };

    return `
      <div class="page-banner">
        <div class="container">
          <h1 class="page-banner-title">Costos y Aranceles</h1>
          <p class="page-banner-sub">
            Información sobre el régimen arancelario, conceptos incluidos y canales oficiales
            para consultar los valores vigentes de la Tecnicatura Universitaria en Programación.
          </p>
        </div>
      </div>

      <section class="section">
        <div class="container" style="display: grid; gap: 1.5rem;">
          <article class="card" style="display: grid; gap: 0.85rem;">
            <div style="display: flex; align-items: center; gap: 0.65rem;">
              <div class="icon-box" style="margin-bottom: 0;">${svgIcon('creditCard', 20)}</div>
              <div>
                <h2 style="font-size: 1.15rem; color: var(--navy-900);">${esc(costos.titulo)}</h2>
                <p style="font-size: 0.84rem; color: var(--slate-500);">${esc(costos.subtitulo)}</p>
              </div>
            </div>
            <ul style="list-style: none; display: grid; gap: 0.6rem; font-size: 0.9rem; color: var(--slate-600);">
              <li><strong>Matrícula anual / inscripción:</strong> ${esc(costos.matricula)}</li>
              <li><strong>Cuotas mensuales:</strong> Consultar el costo vigente a <a href="mailto:${esc(costos.cuotaEmail)}" style="color: var(--cyan-500); text-decoration: underline;">${esc(costos.cuotaEmail)}</a>.</li>
              <li><strong>Actualización de montos:</strong> ${esc(costos.actualizacion)}</li>
            </ul>
          </article>
        </div>
      </section>
    `;
  }

  // ===== SEDES =====
  function renderSedes() {
    const sedes = DATA.SEDES || [];

    return `
      <div class="page-banner">
        <div class="container">
          <h1 class="page-banner-title">Ubicación de las Sedes</h1>
          <p class="page-banner-sub">
            Mapa interactivo, direcciones y canales de contacto de las sedes donde se dicta
            la Tecnicatura Universitaria en Programación.
          </p>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="grid-2" style="gap: 1.5rem;">
            ${sedes
              .map(
                (s) => `
                <article class="card" style="display: flex; flex-direction: column; gap: 1rem;">
                  <div>
                    <span class="badge badge-cyan" style="margin-bottom: 0.5rem;">${esc(s.localidad)}</span>
                    <h2 style="font-size: 1.25rem; color: var(--navy-900); margin-bottom: 0.2rem;">${esc(s.nombre)}</h2>
                    <p style="font-size: 0.9rem; color: var(--slate-600); font-weight: 500;">${esc(s.subtitulo)}</p>
                  </div>
                  <div style="display: grid; gap: 0.5rem; font-size: 0.88rem; color: var(--slate-600);">
                    <div style="display: flex; align-items: center; gap: 0.55rem;">
                      ${svgIcon('mapPin', 16, 'color: var(--cyan-500);')}
                      <span><strong>Dirección:</strong> ${esc(s.direccion)}, ${esc(s.localidad)}</span>
                    </div>
                    ${
                      s.telefono
                        ? `<div style="display: flex; align-items: center; gap: 0.55rem;">
                            ${svgIcon('phone', 16, 'color: var(--cyan-500);')}
                            <span>${esc(s.telefono)}</span>
                          </div>`
                        : ''
                    }
                    ${
                      s.email
                        ? `<div style="display: flex; align-items: center; gap: 0.55rem;">
                            ${svgIcon('mail', 16, 'color: var(--cyan-500);')}
                            <a href="mailto:${esc(s.email)}" style="color: var(--cyan-500); text-decoration: underline;">${esc(s.email)}</a>
                          </div>`
                        : ''
                    }
                    ${
                      s.web
                        ? `<div style="display: flex; align-items: center; gap: 0.55rem;">
                            ${svgIcon('globe', 16, 'color: var(--cyan-500);')}
                            <a href="${esc(s.web.url)}" target="_blank" rel="noreferrer" style="color: var(--cyan-500); text-decoration: underline;">${esc(s.web.label)}</a>
                          </div>`
                        : ''
                    }
                  </div>
                  <div style="width: 100%; height: 290px; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--slate-200); background: var(--slate-100);">
                    <iframe title="Mapa ${esc(s.nombre)}" src="${esc(s.map)}" width="100%" height="100%" style="border: 0;" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                  </div>
                </article>
              `,
              )
              .join('')}
          </div>
        </div>
      </section>
    `;
  }

  // ===== GRUPOS DE WHATSAPP =====
  function renderWhatsapp() {
    const groups = DATA.WHATSAPP_GROUPS || [];

    return `
      <div class="page-banner">
        <div class="container">
          <h1 class="page-banner-title">Grupos de WhatsApp</h1>
          <p class="page-banner-sub">
            Escaneá el código QR correspondiente a tu año de cursado para sumarte al grupo
            oficial de WhatsApp de la Tecnicatura Universitaria en Programación.
          </p>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="grid-2" style="gap: 1.5rem;">
            ${groups
              .map((g) => {
                const qrSrc = g.qrImage
                  ? g.qrImage
                  : g.inviteUrl
                  ? `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(g.inviteUrl)}`
                  : '';

                return `
                  <article class="card" style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 1rem;">
                    <div>
                      <span class="badge badge-cyan" style="margin-bottom: 0.5rem;">${esc(g.anio)}</span>
                      <h2 style="font-size: 1.25rem; color: var(--navy-900); margin-bottom: 0.2rem;">${esc(g.titulo)}</h2>
                      <p style="font-size: 0.88rem; color: var(--slate-500); font-weight: 500;">${esc(g.subtitulo)}</p>
                    </div>

                    <div class="wa-qr-box">
                      ${
                        qrSrc
                          ? `<img src="${esc(qrSrc)}" alt="Código QR ${esc(g.titulo)}" class="wa-qr-img" />`
                          : `<div class="wa-qr-placeholder">
                              ${svgIcon('qrCode', 44, 'color: var(--cyan-500);')}
                              <span style="font-weight: 700; color: var(--navy-900);">QR ${esc(g.anio)}</span>
                              <span style="font-size: 0.8rem; color: var(--slate-500);">Configurá <code>qrImage</code> o <code>inviteUrl</code> en <code>data/grupos-whatsapp.js</code></span>
                            </div>`
                      }
                    </div>

                    <p style="font-size: 0.9rem; color: var(--slate-600); max-width: 420px;">
                      ${esc(g.descripcion)}
                    </p>

                    ${
                      g.inviteUrl
                        ? `<a href="${esc(g.inviteUrl)}" target="_blank" rel="noreferrer" class="btn btn-primary">
                            <span class="btn-icon-circle">${svgIcon('messageCircle', 16)}</span>
                            <span>Unirme al grupo de ${esc(g.anio)}</span>
                          </a>`
                        : qrSrc
                        ? `<span class="badge badge-cyan">Escaneá el QR con la cámara de WhatsApp</span>`
                        : `<span class="badge badge-navy">Enlace / QR pendiente de carga</span>`
                    }
                  </article>
                `;
              })
              .join('')}
          </div>
        </div>
      </section>
    `;
  }

  // ===== VALIDACIÓN INGRESO ALUMNOS =====
  function normalizeStudentKey(val) {
    return String(val ?? '')
      .trim()
      .toLowerCase()
      .replace(/[\s.\-]/g, '');
  }

  function parseCsvRows(csvText) {
    const rows = [];
    let row = [];
    let cell = '';
    let inQuotes = false;
    for (let i = 0; i < csvText.length; i++) {
      const ch = csvText[i];
      if (inQuotes) {
        if (ch === '"' && csvText[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cell += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(cell);
        cell = '';
      } else if (ch === '\r' || ch === '\n') {
        if (ch === '\r' && csvText[i + 1] === '\n') i += 1;
        row.push(cell);
        if (row.some((c) => c.trim() !== '')) rows.push(row);
        row = [];
        cell = '';
      } else {
        cell += ch;
      }
    }
    row.push(cell);
    if (row.some((c) => c.trim() !== '')) rows.push(row);
    return rows;
  }

  function loadGoogleSheetJsonp(sheetId, gid) {
    return new Promise((resolve, reject) => {
      const cbName = `__tupGviz_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
      const script = document.createElement('script');
      let settled = false;

      const cleanup = () => {
        try {
          delete window[cbName];
        } catch (_) {
          window[cbName] = undefined;
        }
        if (script.parentNode) script.parentNode.removeChild(script);
      };

      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(
          new Error(
            'Tiempo de espera agotado al consultar la planilla. Verificá tu conexión o si la planilla está compartida como "Cualquier persona con el enlace (Lector)".',
          ),
        );
      }, 10000);

      window[cbName] = (payload) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        cleanup();
        resolve(payload);
      };

      script.onerror = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        cleanup();
        reject(
          new Error(
            'No se pudo acceder a la planilla de Google Sheets. Verificá que esté compartida como "Cualquier persona con el enlace (Lector)".',
          ),
        );
      };

      script.src = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?tqx=${encodeURIComponent(`out:json;responseHandler:${cbName}`)}&gid=${encodeURIComponent(gid || '0')}`;
      document.head.appendChild(script);
    });
  }

  async function validateStudentAccess(legajoInput, dniInput) {
    const cfg = DATA.INGRESO_ALUMNOS || {};
    const legajoNorm = normalizeStudentKey(legajoInput);
    const dniNorm = normalizeStudentKey(dniInput);
    if (!legajoNorm || !dniNorm) {
      throw new Error('Ingresá tu Legajo y DNI para continuar.');
    }

    if (cfg.appsScriptAuthUrl) {
      const res = await fetch(cfg.appsScriptAuthUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ legajo: legajoInput.trim(), dni: dniInput.trim() }),
      });
      const json = await res.json();
      if (!json || !json.ok) {
        throw new Error((json && json.error) || 'Legajo o DNI no encontrados.');
      }
      return { legajo: legajoInput.trim(), dni: dniInput.trim() };
    }

    if (!cfg.sheetId) {
      throw new Error('No está configurada la planilla de validación.');
    }

    const payload = await loadGoogleSheetJsonp(cfg.sheetId, cfg.gid || '0');
    if (!payload || payload.status === 'error' || !payload.table) {
      throw new Error(
        'No se pudo leer la planilla. Verificá que esté compartida como "Cualquier persona con el enlace (Lector)".',
      );
    }

    const cols = payload.table.cols || [];
    const rawRows = payload.table.rows || [];
    const cellVal = (c) => (c && c.v !== null && c.v !== undefined ? String(c.v) : '');

    let headers = cols.map((c) => normalizeStudentKey(c.label));
    let dataStartIdx = 0;

    let legajoIdx = headers.findIndex((h) => h.includes('legajo'));
    let dniIdx = headers.findIndex((h) => h === 'dni' || h.includes('dni') || h.includes('documento'));

    if ((legajoIdx === -1 || dniIdx === -1) && rawRows.length > 0) {
      const firstRowHeaders = (rawRows[0].c || []).map((cell) => normalizeStudentKey(cellVal(cell)));
      const rLegIdx = firstRowHeaders.findIndex((h) => h.includes('legajo'));
      const rDniIdx = firstRowHeaders.findIndex((h) => h === 'dni' || h.includes('dni') || h.includes('documento'));
      if (rLegIdx !== -1 && rDniIdx !== -1) {
        legajoIdx = rLegIdx;
        dniIdx = rDniIdx;
        dataStartIdx = 1;
      }
    }

    if (legajoIdx === -1 || dniIdx === -1) {
      throw new Error('No se encontraron las columnas "Legajo" y "DNI" en la planilla.');
    }

    const match = rawRows.slice(dataStartIdx).find((row) => {
      const cells = row.c || [];
      const rLeg = normalizeStudentKey(cellVal(cells[legajoIdx]));
      const rDni = normalizeStudentKey(cellVal(cells[dniIdx]));
      return rLeg === legajoNorm && rDni === dniNorm;
    });

    if (!match) {
      throw new Error('Legajo o DNI incorrectos. Verificá los datos e intentá nuevamente.');
    }

    return { legajo: legajoInput.trim(), dni: dniInput.trim() };
  }

  function renderIngresoGate(sectionLabel) {
    return `
      <div class="page-banner">
        <div class="container">
          <h1 class="page-banner-title">Ingreso Alumnos</h1>
          <p class="page-banner-sub">
            Esta sección es exclusiva para estudiantes de la carrera. Validá tu identidad con
            tu número de Legajo y DNI para acceder a la información.
          </p>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="card ingreso-gate-card">
            <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.15rem;">
              <div class="icon-box" style="margin-bottom: 0;">${svgIcon('lock', 20)}</div>
              <div>
                <h2 style="font-size: 1.18rem; color: var(--navy-900);">Validación de Alumno</h2>
                <p style="font-size: 0.85rem; color: var(--slate-500);">Ingresá tus datos registrados en la facultad</p>
              </div>
            </div>

            ${
              state.ingresoError
                ? `<div class="form-alert form-alert-error">${esc(state.ingresoError)}</div>`
                : ''
            }

            <form id="tup-ingreso-form">
              <div style="display: grid; gap: 1rem;">
                <div class="form-field">
                  <label class="form-label" for="ing-legajo">Legajo *</label>
                  <input class="form-input" id="ing-legajo" name="legajo" type="text" required value="${esc(state.ingresoLegajo)}" placeholder="Ej: 12345" />
                </div>
                <div class="form-field">
                  <label class="form-label" for="ing-dni">DNI *</label>
                  <input class="form-input" id="ing-dni" name="dni" type="text" required value="${esc(state.ingresoDni)}" placeholder="Sin puntos, ej: 40123456" />
                </div>
              </div>
              <div style="margin-top: 1.35rem; display: flex; justify-content: flex-end;">
                <button type="submit" class="btn btn-primary" ${state.ingresoLoading ? 'disabled' : ''}>
                  <span class="btn-icon-circle">${svgIcon('lock', 15)}</span>
                  <span>${state.ingresoLoading ? 'Validando...' : 'Validar e ingresar'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  // ===== FORMULARIO =====
  function renderFormulario() {
    const cfg = DATA.FORMULARIO || {
      titulo: 'Formulario de Registro',
      subtitulo: 'Completá tus datos: Legajo, Apellido, Nombre y Email.',
      appsScriptUrl: '',
      formActionUrl: '',
      entries: {},
      embedUrl: '',
    };

    const hasEmbedOnly = !cfg.appsScriptUrl && !cfg.formActionUrl && Boolean(cfg.embedUrl);

    return `
      <div class="page-banner">
        <div class="container">
          <h1 class="page-banner-title">${esc(cfg.titulo)}</h1>
          <p class="page-banner-sub">${esc(cfg.subtitulo)}</p>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="card form-card">
            ${
              hasEmbedOnly
                ? `<iframe
                    title="${esc(cfg.titulo)}"
                    src="${esc(cfg.embedUrl)}"
                    width="100%"
                    height="650"
                    style="border: 0; border-radius: var(--radius-sm);"
                    loading="lazy"
                  >Cargando formulario…</iframe>`
                : `
                  ${
                    state.formStatus === 'sent'
                      ? `<div class="form-alert form-alert-success">
                          <strong>¡Formulario enviado!</strong> Tus datos se registraron correctamente.
                        </div>`
                      : state.formStatus === 'unconfigured'
                      ? `<div class="form-alert form-alert-info">
                          <strong>Falta vincular la planilla:</strong> pegá la URL <code>/exec</code> de Google Apps Script en <code>appsScriptUrl</code> dentro de <code>data/formulario.js</code>.
                        </div>`
                      : ''
                  }
                  <form id="tup-google-form">
                    <div class="form-grid">
                      <div class="form-field">
                        <label class="form-label" for="gf-legajo">Legajo *</label>
                        <input class="form-input" id="gf-legajo" name="legajo" type="text" required placeholder="Ej: 12345" />
                      </div>
                      <div class="form-field">
                        <label class="form-label" for="gf-email">Email *</label>
                        <input class="form-input" id="gf-email" name="email" type="email" required placeholder="tuemail@ejemplo.com" />
                      </div>
                      <div class="form-field">
                        <label class="form-label" for="gf-apellido">Apellido *</label>
                        <input class="form-input" id="gf-apellido" name="apellido" type="text" required placeholder="Tu apellido" />
                      </div>
                      <div class="form-field">
                        <label class="form-label" for="gf-nombre">Nombre *</label>
                        <input class="form-input" id="gf-nombre" name="nombre" type="text" required placeholder="Tu nombre" />
                      </div>
                    </div>
                    <div style="margin-top: 1.35rem; display: flex; justify-content: flex-end;">
                      <button type="submit" class="btn btn-primary">
                        <span class="btn-icon-circle">${svgIcon('mail', 16)}</span>
                        <span>Enviar datos</span>
                      </button>
                    </div>
                  </form>
                `
            }
          </div>
        </div>
      </section>
    `;
  }

  // ===== FOOTER =====
  function renderFooter() {
    return `
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-logos">
              <img src="assets/logo-tup-white.png" alt="TUP UTN Rafaela" class="footer-logo" />
              <img src="assets/logo-utn-frra.png" alt="UTN Facultad Regional Rafaela" class="footer-utn-logo" />
            </div>
            <div>
              <h3 class="footer-heading">Secciones</h3>
              <ul class="footer-links footer-links-2col">
                <li><button type="button" class="footer-link-btn" data-nav="portada">Portada</button></li>
                <li><button type="button" class="footer-link-btn" data-nav="horarios">Horarios de Cursado</button></li>
                <li><button type="button" class="footer-link-btn" data-nav="calendario">Calendario Académico</button></li>
                <li><button type="button" class="footer-link-btn" data-nav="plan">Plan de Estudio</button></li>
                <li><button type="button" class="footer-link-btn" data-nav="correlatividades">Correlatividades</button></li>
                <li><button type="button" class="footer-link-btn" data-nav="contenidos">Contenidos Básicos</button></li>
                <li><button type="button" class="footer-link-btn" data-nav="profesores">Docentes</button></li>
                <li><button type="button" class="footer-link-btn" data-nav="whatsapp">Grupos de WhatsApp</button></li>
                <li><button type="button" class="footer-link-btn" data-nav="formulario">Formulario</button></li>
                <li><button type="button" class="footer-link-btn" data-nav="sedes">Sedes</button></li>
                <li><button type="button" class="footer-link-btn" data-nav="costos">Costos</button></li>
              </ul>
            </div>
            <div>
              <h3 class="footer-heading">Sedes y Contacto</h3>
              <ul class="footer-links" style="color: #94A3B8;">
                <li style="display: flex; align-items: center; gap: 0.5rem;">
                  ${svgIcon('mapPin', 16, 'color: var(--cyan-400);')}
                  <span>Rafaela: Manuel Acuña 49 (<a href="https://www.frra.utn.edu.ar/" target="_blank" rel="noreferrer" style="color: var(--cyan-400); text-decoration: underline;">frra.utn.edu.ar</a>)</span>
                </li>
                <li style="display: flex; align-items: center; gap: 0.5rem;">
                  ${svgIcon('mapPin', 16, 'color: var(--cyan-400);')}
                  <span>Extensión Académica Ceres: Polo Educativo y Tecnológico (<a href="https://campusvirtual.ceres.gob.ar/" target="_blank" rel="noreferrer" style="color: var(--cyan-400); text-decoration: underline;">campusvirtual.ceres.gob.ar</a>)</span>
                </li>
                <li style="display: flex; align-items: center; gap: 0.5rem;">
                  ${svgIcon('phone', 16, 'color: var(--cyan-400);')}
                  (03492) 422880 / 432710
                </li>
                <li style="display: flex; align-items: center; gap: 0.5rem;">
                  ${svgIcon('mail', 16, 'color: var(--cyan-400);')}
                  alumnado@frra.utn.edu.ar
                </li>
                <li style="display: flex; align-items: center; gap: 0.5rem;">
                  ${svgIcon('user', 16, 'color: var(--cyan-400);')}
                  <span>Coordinador: Diego Lufiego (<a href="mailto:diego.lufiego@frra.utn.edu.ar" style="color: var(--cyan-400); text-decoration: underline;">diego.lufiego@frra.utn.edu.ar</a>)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  // ===== EXPORT SCHEDULE PNG =====
  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    const words = String(text || '').split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const lines = [];
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const cand = `${current} ${words[i]}`;
      if (ctx.measureText(cand).width <= maxWidth) current = cand;
      else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
    return lines;
  }

  async function exportCurrentSchedulePng() {
    const termCommissions = DATA.COMMISSIONS.filter(
      (c) => c.anio === state.schedAnio && c.cuatrimestre === state.schedCuat,
    );
    const activeCommission = termCommissions.find((c) => c.id === state.schedComId);
    const filtered = DATA.SCHEDULES
      .filter((item) => item.comisionId === state.schedComId)
      .sort((a, b) => (DAY_ORDER[a.dia] || 99) - (DAY_ORDER[b.dia] || 99) || a.horario.localeCompare(b.horario));
    const days = DAYS_LIST.filter((d) => filtered.some((r) => r.dia === d));
    if (!activeCommission || !days.length || !filtered.length) return;

    const scale = 2;
    const paddingX = 36;
    const colGap = 16;
    const width = Math.max(980, days.length * 236 + (days.length - 1) * colGap + paddingX * 2);
    const colW = (width - paddingX * 2 - (days.length - 1) * colGap) / days.length;
    const headerH = 118;
    const topGap = 24;
    const dayHeadH = 42;
    const slotGap = 12;
    const cardPadX = 14;
    const cardPadY = 12;
    const footerH = 46;

    const mCanvas = document.createElement('canvas');
    const mctx = mCanvas.getContext('2d');
    if (!mctx) return;
    const innerW = colW - cardPadX * 2;

    const cols = days.map((day) => {
      const measured = filtered
        .filter((r) => r.dia === day)
        .map((row) => {
          mctx.font = '700 15px "Segoe UI", Arial, sans-serif';
          const subjLines = wrapCanvasText(mctx, row.materia, innerW);
          mctx.font = '500 12px "Segoe UI", Arial, sans-serif';
          const profs = resolveProfessorsForSlot(row, activeCommission).map((p) => p.nombre);
          const profLines = wrapCanvasText(mctx, profs.length ? profs.join(' · ') : 'Docente a confirmar', innerW);
          const h = cardPadY * 2 + 24 + 8 + subjLines.length * 19 + 8 + profLines.length * 16;
          return { row, subjLines, profLines, h };
        });
      const bodyH = measured.reduce((a, m) => a + m.h, 0) + Math.max(0, measured.length - 1) * slotGap;
      return { day, measured, totalH: dayHeadH + 12 + bodyH };
    });

    const maxColH = Math.max(...cols.map((c) => c.totalH), 200);
    const height = headerH + topGap + maxColH + 28 + footerH;
    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(scale, scale);

    ctx.fillStyle = '#F1F5F9';
    ctx.fillRect(0, 0, width, height);

    const grad = ctx.createLinearGradient(0, 0, width, headerH);
    grad.addColorStop(0, '#071B36');
    grad.addColorStop(1, '#123663');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, headerH);
    ctx.fillStyle = '#00A8E8';
    ctx.fillRect(0, headerH - 4, width, 4);

    ctx.fillStyle = '#38BDF8';
    ctx.font = '700 12px "Segoe UI", Arial, sans-serif';
    ctx.fillText('TECNICATURA UNIVERSITARIA EN PROGRAMACIÓN · UTN FRRA', paddingX, 36);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 25px "Segoe UI", Arial, sans-serif';
    ctx.fillText(`Horarios de Cursado — ${state.schedAnio}° Año · ${state.schedCuat}° Cuatrimestre`, paddingX, 67);
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '600 14px "Segoe UI", Arial, sans-serif';
    const aula = activeCommission.localidad === 'Ceres' ? '' : activeCommission.aula ? activeCommission.aula.trim() : '';
    ctx.fillText(aula ? `Comisión: ${activeCommission.nombre}   ·   Aula / Laboratorio: ${aula}` : `Comisión: ${activeCommission.nombre}`, paddingX, 92);

    const startY = headerH + topGap;
    cols.forEach((col, i) => {
      const x = paddingX + i * (colW + colGap);
      ctx.fillStyle = '#E2E8F0';
      drawRoundedRect(ctx, x, startY, colW, maxColH + 12, 12);
      ctx.fill();
      ctx.fillStyle = '#0B2545';
      drawRoundedRect(ctx, x, startY, colW, dayHeadH, 12);
      ctx.fill();
      ctx.fillRect(x, startY + dayHeadH - 10, colW, 10);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 15px "Segoe UI", Arial, sans-serif';
      ctx.fillText(col.day, x + 14, startY + 26);

      let curY = startY + dayHeadH + 12;
      col.measured.forEach((item) => {
        const cx = x + 6;
        const cw = colW - 12;
        ctx.fillStyle = '#FFFFFF';
        drawRoundedRect(ctx, cx, curY, cw, item.h, 10);
        ctx.fill();
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = '#0B2545';
        ctx.font = '700 13px "Segoe UI", Arial, sans-serif';
        ctx.fillText(item.row.horario, cx + cardPadX, curY + cardPadY + 14);

        const modText = item.row.modalidad;
        ctx.font = '700 11px "Segoe UI", Arial, sans-serif';
        const mw = ctx.measureText(modText).width + 14;
        const mx = cx + cw - cardPadX - mw;
        const my = curY + cardPadY;
        ctx.fillStyle = modText === 'Presencial' ? '#E0F2FE' : '#EDE9FE';
        drawRoundedRect(ctx, mx, my, mw, 20, 10);
        ctx.fill();
        ctx.fillStyle = modText === 'Presencial' ? '#0369A1' : '#5B21B6';
        ctx.fillText(modText, mx + 7, my + 14);

        let ty = curY + cardPadY + 38;
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 15px "Segoe UI", Arial, sans-serif';
        item.subjLines.forEach((l) => {
          ctx.fillText(l, cx + cardPadX, ty);
          ty += 19;
        });
        ty += 4;
        ctx.fillStyle = '#475569';
        ctx.font = '500 12px "Segoe UI", Arial, sans-serif';
        item.profLines.forEach((l) => {
          ctx.fillText(l, cx + cardPadX, ty);
          ty += 16;
        });
        curY += item.h + slotGap;
      });
    });

    ctx.fillStyle = '#64748B';
    ctx.font = '500 12px "Segoe UI", Arial, sans-serif';
    ctx.fillText('UTN Facultad Regional Rafaela · alumnado@frra.utn.edu.ar', paddingX, height - 18);

    const link = document.createElement('a');
    link.download = `horarios-tup-${state.schedAnio}anio-${state.schedCuat}cuat.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function exportAnnualCalendarPng() {
    const y = state.calYear;
    const allEvents = sortCalendarEventsByStartAsc(DATA.CALENDAR_EVENTS).filter(
      (ev) => state.calTypeFilter === 'Todos' || ev.tipo === state.calTypeFilter,
    );
    const getBarColor = (tipo) => {
      if (tipo === 'Exámenes') return '#D97706';
      if (tipo === 'Inscripción') return '#059669';
      if (tipo === 'Institucional') return '#64748B';
      return '#0284C7';
    };

    const scale = 2;
    const cols = 4;
    const rows = 3;
    const paddingX = 36;
    const headerH = 112;
    const cardW = 290;
    const cardH = 250;
    const gapX = 18;
    const gapY = 18;
    const topGap = 24;
    const legendH = 48;
    const footerH = 44;

    const width = paddingX * 2 + cols * cardW + (cols - 1) * gapX;
    const height = headerH + topGap + rows * cardH + (rows - 1) * gapY + 20 + legendH + footerH;

    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(scale, scale);

    ctx.fillStyle = '#F1F5F9';
    ctx.fillRect(0, 0, width, height);

    const grad = ctx.createLinearGradient(0, 0, width, headerH);
    grad.addColorStop(0, '#071B36');
    grad.addColorStop(1, '#123663');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, headerH);
    ctx.fillStyle = '#00A8E8';
    ctx.fillRect(0, headerH - 4, width, 4);

    ctx.fillStyle = '#38BDF8';
    ctx.font = '700 12px "Segoe UI", Arial, sans-serif';
    ctx.fillText('TECNICATURA UNIVERSITARIA EN PROGRAMACIÓN · UTN FRRA', paddingX, 38);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 26px "Segoe UI", Arial, sans-serif';
    ctx.fillText(`Calendario Académico Anual ${y}`, paddingX, 74);

    const startY = headerH + topGap;
    for (let mIdx = 0; mIdx < 12; mIdx++) {
      const col = mIdx % cols;
      const row = Math.floor(mIdx / cols);
      const x = paddingX + col * (cardW + gapX);
      const yPos = startY + row * (cardH + gapY);

      ctx.fillStyle = '#FFFFFF';
      drawRoundedRect(ctx, x, yPos, cardW, cardH, 12);
      ctx.fill();
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = '#0B2545';
      ctx.font = '700 15px "Segoe UI", Arial, sans-serif';
      ctx.fillText(MONTH_NAMES[mIdx], x + 14, yPos + 26);

      const gridX = x + 12;
      const gridY = yPos + 36;
      const cellW = (cardW - 24) / 7;
      const cellH = 30;

      ctx.fillStyle = '#64748B';
      ctx.font = '700 11px "Segoe UI", Arial, sans-serif';
      WEEKDAYS_SHORT.forEach((wd, wIdx) => {
        const tw = ctx.measureText(wd).width;
        ctx.fillText(wd, gridX + wIdx * cellW + (cellW - tw) / 2, gridY + 12);
      });

      const mDays = new Date(y, mIdx + 1, 0).getDate();
      const mFirst = (new Date(y, mIdx, 1).getDay() + 6) % 7;

      for (let d = 1; d <= mDays; d++) {
        const slot = mFirst + (d - 1);
        const c = slot % 7;
        const r = Math.floor(slot / 7);
        const dx = gridX + c * cellW;
        const dy = gridY + 18 + r * cellH;
        const dayIso = `${y}-${String(mIdx + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const dayEvs = allEvents.filter((ev) => {
          const s = getCalendarEventStartISO(ev);
          const e = getCalendarEventEndISO(ev);
          return s && e && s <= dayIso && dayIso <= e;
        });

        if (dayEvs.length > 0) {
          ctx.fillStyle = '#F8FAFC';
          drawRoundedRect(ctx, dx + 2, dy + 1, cellW - 4, cellH - 3, 5);
          ctx.fill();
        }

        ctx.fillStyle = dayEvs.length > 0 ? '#0B2545' : '#475569';
        ctx.font = dayEvs.length > 0 ? '700 12px "Segoe UI", Arial, sans-serif' : '500 12px "Segoe UI", Arial, sans-serif';
        const numStr = String(d);
        const nw = ctx.measureText(numStr).width;
        ctx.fillText(numStr, dx + (cellW - nw) / 2, dy + 15);

        if (dayEvs.length > 0) {
          const seenTypes = Array.from(new Set(dayEvs.map((e) => e.tipo))).slice(0, 3);
          const barW = cellW - 10;
          seenTypes.forEach((tipo, bIdx) => {
            ctx.fillStyle = getBarColor(tipo);
            drawRoundedRect(ctx, dx + 5, dy + 19 + bIdx * 3, barW, 2.2, 1);
            ctx.fill();
          });
        }
      }
    }

    const legendY = startY + rows * cardH + (rows - 1) * gapY + 18;
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, paddingX, legendY, width - paddingX * 2, legendH, 10);
    ctx.fill();
    ctx.strokeStyle = '#CBD5E1';
    ctx.stroke();

    const legendItems = [
      { label: 'Cursado', color: '#0284C7' },
      { label: 'Exámenes', color: '#D97706' },
      { label: 'Inscripción', color: '#059669' },
      { label: 'Institucional / Receso', color: '#64748B' },
    ];
    let lx = paddingX + 24;
    legendItems.forEach((item) => {
      ctx.fillStyle = item.color;
      drawRoundedRect(ctx, lx, legendY + 21, 22, 6, 3);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.font = '600 13px "Segoe UI", Arial, sans-serif';
      ctx.fillText(item.label, lx + 30, legendY + 28);
      lx += 30 + ctx.measureText(item.label).width + 36;
    });

    ctx.fillStyle = '#64748B';
    ctx.font = '500 12px "Segoe UI", Arial, sans-serif';
    ctx.fillText('UTN Facultad Regional Rafaela · alumnado@frra.utn.edu.ar · Calendario Académico', paddingX, height - 16);

    const link = document.createElement('a');
    link.download = `calendario-academico-${y}-utn-frra.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function normalizeModalDateISO(val) {
    const s = String(val || '').trim();
    if (!s) return '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    const dmy = s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (dmy) return `${dmy[3]}-${dmy[2]}-${dmy[1]}`;
    return '';
  }

  function getActiveWelcomeModal() {
    const list = Array.isArray(DATA.MODAL_INGRESO) ? DATA.MODAL_INGRESO : [];
    const today = getTodayISO();
    return (
      list.find((item) => {
        if (!item || !item.imagen) return false;
        const id = item.id || item.imagen;
        if (state.welcomeDismissedIds.includes(id)) return false;
        const desde = normalizeModalDateISO(item.desde);
        const hasta = normalizeModalDateISO(item.hasta);
        if (desde && today < desde) return false;
        if (hasta && today > hasta) return false;
        return true;
      }) || null
    );
  }

  function renderWelcomeModal() {
    const active = getActiveWelcomeModal();
    if (!active) return '';
    const modalId = active.id || active.imagen;
    return `
      <div class="modal-backdrop welcome-modal-backdrop" id="welcome-modal" role="dialog" aria-modal="true" aria-label="${esc(active.alt || 'Aviso de ingreso')}">
        <div class="modal-card welcome-modal-card">
          <button type="button" class="welcome-modal-close" id="btn-accept-welcome" data-welcome-id="${esc(modalId)}" aria-label="Cerrar">
            ${svgIcon('x', 18)}
          </button>
          <img
            src="${esc(active.imagen)}"
            alt="${esc(active.alt || 'Aviso de ingreso')}"
            class="welcome-modal-img"
          />
        </div>
      </div>
    `;
  }

  // ===== RENDER & EVENTS =====
  function render() {
    applyTheme();
    const root = document.getElementById('app');
    if (!root) return;

    const protectedLabels = {
      profesores: 'Docentes',
      whatsapp: 'Grupos de WhatsApp',
      formulario: 'Formulario',
    };

    let mainHtml = '';
    if (protectedLabels[state.page] && !state.ingresoAuth) {
      mainHtml = renderIngresoGate(protectedLabels[state.page]);
    } else if (state.page === 'portada') mainHtml = renderPortada();
    else if (state.page === 'horarios') mainHtml = renderHorarios();
    else if (state.page === 'calendario') mainHtml = renderCalendario();
    else if (state.page === 'plan') mainHtml = renderPlan();
    else if (state.page === 'correlatividades') mainHtml = renderCorrelatividades();
    else if (state.page === 'contenidos') mainHtml = renderContenidos();
    else if (state.page === 'profesores') mainHtml = renderProfesores();
    else if (state.page === 'costos') mainHtml = renderCostos();
    else if (state.page === 'sedes') mainHtml = renderSedes();
    else if (state.page === 'whatsapp') mainHtml = renderWhatsapp();
    else if (state.page === 'formulario') mainHtml = renderFormulario();
    else if (state.page === 'veinte') mainHtml = render20Anios();

    root.innerHTML = `${renderNavbar()}<main style="flex: 1;">${mainHtml}</main>${renderFooter()}${renderWelcomeModal()}`;
    const hasVisibleModal = Array.from(document.querySelectorAll('.modal-backdrop')).some(
      (el) => window.getComputedStyle(el).display !== 'none',
    );
    document.body.classList.toggle('modal-open', hasVisibleModal);
    bindEvents();
  }

  function bindEvents() {
    const acceptWelcomeBtn = document.getElementById('btn-accept-welcome');
    if (acceptWelcomeBtn) {
      acceptWelcomeBtn.addEventListener('click', () => {
        const modalId = acceptWelcomeBtn.getAttribute('data-welcome-id');
        if (modalId && !state.welcomeDismissedIds.includes(modalId)) {
          state.welcomeDismissedIds = [...state.welcomeDismissedIds, modalId];
        }
        try {
          sessionStorage.setItem('tup-welcome-dismissed', JSON.stringify(state.welcomeDismissedIds));
        } catch (_) {}
        render();
      });
    }

    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', () => {
        const page = el.getAttribute('data-nav');
        const subj = el.getAttribute('data-subj');
        navigate(page, subj ? Number(subj) : undefined);
      });
    });

    document.querySelectorAll('[data-submenu]').forEach((el) => {
      el.addEventListener('click', () => {
        const m = el.getAttribute('data-submenu');
        state.openMenu = state.openMenu === m ? null : m;
        render();
      });
    });

    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        render();
      });
    }

    const mobileBtn = document.getElementById('btn-mobile-toggle');
    if (mobileBtn) {
      mobileBtn.addEventListener('click', () => {
        state.mobileOpen = !state.mobileOpen;
        render();
      });
    }

    // Horarios
    document.querySelectorAll('[data-sched-anio]').forEach((el) => {
      el.addEventListener('click', () => {
        state.schedAnio = Number(el.getAttribute('data-sched-anio'));
        state.selectedSlotId = null;
        render();
      });
    });
    document.querySelectorAll('[data-sched-cuat]').forEach((el) => {
      el.addEventListener('click', () => {
        state.schedCuat = Number(el.getAttribute('data-sched-cuat'));
        state.selectedSlotId = null;
        render();
      });
    });
    document.querySelectorAll('[data-sched-view]').forEach((el) => {
      el.addEventListener('click', () => {
        state.schedView = el.getAttribute('data-sched-view');
        render();
      });
    });
    document.querySelectorAll('[data-sched-com]').forEach((el) => {
      el.addEventListener('click', () => {
        state.schedComId = el.getAttribute('data-sched-com');
        state.selectedSlotId = null;
        render();
      });
    });
    document.querySelectorAll('[data-slot-id]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-slot-id');
        state.selectedSlotId = state.selectedSlotId === id ? null : id;
        render();
      });
    });
    const profModal = document.getElementById('sched-prof-modal');
    if (profModal) {
      profModal.addEventListener('click', (e) => {
        if (e.target === profModal) {
          state.selectedSlotId = null;
          render();
        }
      });
    }
    document.querySelectorAll('[data-close-prof-modal]').forEach((el) => {
      el.addEventListener('click', () => {
        state.selectedSlotId = null;
        render();
      });
    });
    const exportBtn = document.getElementById('btn-export-sched');
    if (exportBtn) exportBtn.addEventListener('click', exportCurrentSchedulePng);

    // Calendario
    document.querySelectorAll('[data-cal-type]').forEach((el) => {
      el.addEventListener('click', () => {
        state.calTypeFilter = el.getAttribute('data-cal-type');
        render();
      });
    });
    document.querySelectorAll('[data-cal-view]').forEach((el) => {
      el.addEventListener('click', () => {
        state.calView = el.getAttribute('data-cal-view');
        state.calDayModalOpen = false;
        render();
      });
    });
    const prevY = document.getElementById('cal-prev-year');
    const nextY = document.getElementById('cal-next-year');
    if (prevY) prevY.addEventListener('click', () => { state.calYear -= 1; state.calDayModalOpen = false; render(); });
    if (nextY) nextY.addEventListener('click', () => { state.calYear += 1; state.calDayModalOpen = false; render(); });
    document.querySelectorAll('[data-cal-day]').forEach((el) => {
      el.addEventListener('click', () => {
        state.calSelectedDayIso = el.getAttribute('data-cal-day');
        state.calDayModalOpen = true;
        render();
      });
    });
    const calDayModal = document.getElementById('cal-day-modal');
    if (calDayModal) {
      calDayModal.addEventListener('click', (e) => {
        if (e.target === calDayModal) {
          state.calDayModalOpen = false;
          render();
        }
      });
    }
    document.querySelectorAll('[data-close-cal-modal]').forEach((el) => {
      el.addEventListener('click', () => {
        state.calDayModalOpen = false;
        render();
      });
    });
    const exportAnnualBtn = document.getElementById('btn-export-cal-annual');
    if (exportAnnualBtn) exportAnnualBtn.addEventListener('click', exportAnnualCalendarPng);

    // Plan
    document.querySelectorAll('[data-plan-filter]').forEach((el) => {
      el.addEventListener('click', () => {
        state.planFilter = el.getAttribute('data-plan-filter');
        render();
      });
    });

    // Correlatividades
    const corrSel = document.getElementById('corr-select');
    if (corrSel) {
      corrSel.addEventListener('change', (e) => {
        const v = e.target.value;
        state.corrSelectedId = v ? Number(v) : null;
        render();
      });
    }
    document.querySelectorAll('[data-corr-id]').forEach((el) => {
      el.addEventListener('click', () => {
        state.corrSelectedId = Number(el.getAttribute('data-corr-id'));
        render();
      });
    });

    // Contenidos
    const contSearch = document.getElementById('cont-search');
    if (contSearch) {
      contSearch.addEventListener('input', (e) => {
        state.contSearch = e.target.value;
        render();
        const input = document.getElementById('cont-search');
        if (input) { input.focus(); input.setSelectionRange(state.contSearch.length, state.contSearch.length); }
      });
    }
    document.querySelectorAll('[data-cont-cuat]').forEach((el) => {
      el.addEventListener('click', () => {
        state.contCuatFilter = el.getAttribute('data-cont-cuat');
        render();
      });
    });
    document.querySelectorAll('[data-cont-toggle]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = Number(el.getAttribute('data-cont-toggle'));
        if (state.contExpanded.has(id)) state.contExpanded.delete(id);
        else state.contExpanded.add(id);
        render();
      });
    });

    // Profesores
    const profSearch = document.getElementById('prof-search');
    if (profSearch) {
      profSearch.addEventListener('input', (e) => {
        state.profQuery = e.target.value;
        render();
        const input = document.getElementById('prof-search');
        if (input) { input.focus(); input.setSelectionRange(state.profQuery.length, state.profQuery.length); }
      });
    }
    document.querySelectorAll('[data-prof-year]').forEach((el) => {
      el.addEventListener('click', () => {
        state.profYear = el.getAttribute('data-prof-year');
        render();
      });
    });
    document.querySelectorAll('[data-prof-loc]').forEach((el) => {
      el.addEventListener('click', () => {
        state.profLocalidad = el.getAttribute('data-prof-loc');
        render();
      });
    });

    // Validación Ingreso Alumnos
    const ingresoForm = document.getElementById('tup-ingreso-form');
    if (ingresoForm) {
      ingresoForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const raw = new FormData(ingresoForm);
        state.ingresoLegajo = String(raw.get('legajo') || '').trim();
        state.ingresoDni = String(raw.get('dni') || '').trim();
        state.ingresoLoading = true;
        state.ingresoError = '';
        render();
        try {
          const auth = await validateStudentAccess(state.ingresoLegajo, state.ingresoDni);
          state.ingresoAuth = auth;
          try {
            sessionStorage.setItem('tup-ingreso-auth', JSON.stringify(auth));
          } catch (_) {}
          state.ingresoLoading = false;
          render();
        } catch (err) {
          state.ingresoLoading = false;
          state.ingresoError = (err && err.message) || 'No se pudo validar el acceso.';
          render();
        }
      });
    }

    // Formulario Google Sheets / Forms
    const googleForm = document.getElementById('tup-google-form');
    if (googleForm) {
      googleForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const cfg = DATA.FORMULARIO || {};
        const entries = cfg.entries || {};
        const raw = new FormData(googleForm);
        const values = {
          legajo: String(raw.get('legajo') || '').trim(),
          apellido: String(raw.get('apellido') || '').trim(),
          nombre: String(raw.get('nombre') || '').trim(),
          email: String(raw.get('email') || '').trim(),
        };

        if (cfg.appsScriptUrl) {
          try {
            await fetch(cfg.appsScriptUrl, {
              method: 'POST',
              mode: 'no-cors',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify(values),
            });
            state.formStatus = 'sent';
            render();
          } catch (_) {
            state.formStatus = 'unconfigured';
            render();
          }
          return;
        }

        if (!cfg.formActionUrl) {
          state.formStatus = 'unconfigured';
          render();
          return;
        }
        const payload = new URLSearchParams();
        if (entries.legajo) payload.append(entries.legajo, values.legajo);
        if (entries.apellido) payload.append(entries.apellido, values.apellido);
        if (entries.nombre) payload.append(entries.nombre, values.nombre);
        if (entries.email) payload.append(entries.email, values.email);
        try {
          await fetch(cfg.formActionUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
            body: payload.toString(),
          });
          state.formStatus = 'sent';
          render();
        } catch (_) {
          state.formStatus = 'unconfigured';
          render();
        }
      });
    }
  }

  render();
})();
