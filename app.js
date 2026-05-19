const MUNDIAL_DATA = {
  grupos: [
    {
      id: "A",
      equipos: [
        { nombre: "México", bandera: "🇲🇽", conf: "CONCACAF" },
        { nombre: "Sudáfrica", bandera: "🇿🇦", conf: "CAF" },
        { nombre: "Corea del Sur", bandera: "🇰🇷", conf: "AFC" },
        { nombre: "Czechia", bandera: "🇨🇿", conf: "UEFA" },
      ],
      partidos: [
        { fecha: "11 Jun", hora: "16:00", local: "México", visitante: "Sudáfrica", sede: "Ciudad de México" },
        { fecha: "11 Jun", hora: "23:00", local: "Corea del Sur", visitante: "Czechia", sede: "Guadalajara" },
        { fecha: "18 Jun", hora: "13:00", local: "Czechia", visitante: "Sudáfrica", sede: "Atlanta" },
        { fecha: "18 Jun", hora: "22:00", local: "México", visitante: "Corea del Sur", sede: "Guadalajara" },
        { fecha: "24 Jun", hora: "22:00", local: "Czechia", visitante: "México", sede: "Ciudad de México" },
        { fecha: "24 Jun", hora: "22:00", local: "Sudáfrica", visitante: "Corea del Sur", sede: "Monterrey" },
      ],
    },

    {
      id: "B",
      equipos: [
        { nombre: "Canadá", bandera: "🇨🇦", conf: "CONCACAF" },
        { nombre: "Bosnia-Herz.", bandera: "🇧🇦", conf: "UEFA" },
        { nombre: "Qatar", bandera: "🇶🇦", conf: "AFC" },
        { nombre: "Suiza", bandera: "🇨🇭", conf: "UEFA" },
      ],
      partidos: [
        { fecha: "12 Jun", hora: "16:00", local: "Canadá", visitante: "Bosnia-Herz.", sede: "Toronto" },
        { fecha: "13 Jun", hora: "16:00", local: "Qatar", visitante: "Suiza", sede: "San Francisco" },
        { fecha: "18 Jun", hora: "16:00", local: "Suiza", visitante: "Bosnia-Herz.", sede: "Los Ángeles" },
        { fecha: "18 Jun", hora: "19:00", local: "Canadá", visitante: "Qatar", sede: "Vancouver" },
        { fecha: "24 Jun", hora: "16:00", local: "Suiza", visitante: "Canadá", sede: "Vancouver" },
        { fecha: "24 Jun", hora: "16:00", local: "Bosnia-Herz.", visitante: "Qatar", sede: "Seattle" },
      ],
    },

    {
      id: "C",
      equipos: [
        { nombre: "Brasil", bandera: "🇧🇷", conf: "CONMEBOL" },
        { nombre: "Marruecos", bandera: "🇲🇦", conf: "CAF" },
        { nombre: "Haití", bandera: "🇭🇹", conf: "CONCACAF" },
        { nombre: "Escocia", bandera: "🏴", conf: "UEFA" },
      ],
      partidos: [
        { fecha: "13 Jun", hora: "19:00", local: "Brasil", visitante: "Marruecos", sede: "Nueva York" },
        { fecha: "13 Jun", hora: "22:00", local: "Haití", visitante: "Escocia", sede: "Boston" },
        { fecha: "19 Jun", hora: "19:00", local: "Escocia", visitante: "Marruecos", sede: "Boston" },
        { fecha: "19 Jun", hora: "21:30", local: "Brasil", visitante: "Haití", sede: "Filadelfia" },
        { fecha: "24 Jun", hora: "19:00", local: "Escocia", visitante: "Brasil", sede: "Miami" },
        { fecha: "24 Jun", hora: "19:00", local: "Marruecos", visitante: "Haití", sede: "Atlanta" },
      ],
    },

    {
      id: "D",
      equipos: [
        { nombre: "EE.UU.", bandera: "🇺🇸", conf: "CONCACAF" },
        { nombre: "Paraguay", bandera: "🇵🇾", conf: "CONMEBOL" },
        { nombre: "Australia", bandera: "🇦🇺", conf: "AFC" },
        { nombre: "Turquía", bandera: "🇹🇷", conf: "UEFA" },
      ],
      partidos: [
        { fecha: "12 Jun", hora: "22:00", local: "EE.UU.", visitante: "Paraguay", sede: "Los Ángeles" },
        { fecha: "13 Jun", hora: "01:00", local: "Australia", visitante: "Turquía", sede: "Vancouver" },
        { fecha: "19 Jun", hora: "16:00", local: "EE.UU.", visitante: "Australia", sede: "Seattle" },
        { fecha: "19 Jun", hora: "00:00", local: "Turquía", visitante: "Paraguay", sede: "San Francisco" },
        { fecha: "25 Jun", hora: "23:00", local: "Turquía", visitante: "EE.UU.", sede: "Los Ángeles" },
        { fecha: "25 Jun", hora: "23:00", local: "Paraguay", visitante: "Australia", sede: "San Francisco" },
      ],
    },

    {
      id: "E",
      equipos: [
        { nombre: "Alemania", bandera: "🇩🇪", conf: "UEFA" },
        { nombre: "Curazao", bandera: "🇨🇼", conf: "CONCACAF" },
        { nombre: "Costa de Marfil", bandera: "🇨🇮", conf: "CAF" },
        { nombre: "Ecuador", bandera: "🇪🇨", conf: "CONMEBOL" },
      ],
      partidos: [
        { fecha: "14 Jun", hora: "14:00", local: "Alemania", visitante: "Curazao", sede: "Houston" },
        { fecha: "14 Jun", hora: "20:00", local: "Costa de Marfil", visitante: "Ecuador", sede: "Filadelfia" },
        { fecha: "20 Jun", hora: "17:00", local: "Alemania", visitante: "Costa de Marfil", sede: "Toronto" },
        { fecha: "21 Jun", hora: "00:00", local: "Ecuador", visitante: "Curazao", sede: "Kansas City" },
        { fecha: "25 Jun", hora: "17:00", local: "Ecuador", visitante: "Alemania", sede: "Nueva York" },
        { fecha: "25 Jun", hora: "17:00", local: "Curazao", visitante: "Costa de Marfil", sede: "Filadelfia" },
      ],
    },

    {
      id: "F",
      equipos: [
        { nombre: "Países Bajos", bandera: "🇳🇱", conf: "UEFA" },
        { nombre: "Japón", bandera: "🇯🇵", conf: "AFC" },
        { nombre: "Túnez", bandera: "🇹🇳", conf: "CAF" },
        { nombre: "Suecia", bandera: "🇸🇪", conf: "UEFA" },
      ],
      partidos: [
        { fecha: "14 Jun", hora: "17:00", local: "Países Bajos", visitante: "Japón", sede: "Dallas" },
        { fecha: "14 Jun", hora: "23:00", local: "Suecia", visitante: "Túnez", sede: "Monterrey" },
        { fecha: "20 Jun", hora: "14:00", local: "Países Bajos", visitante: "Suecia", sede: "Houston" },
        { fecha: "21 Jun", hora: "01:00", local: "Túnez", visitante: "Japón", sede: "Monterrey" },
        { fecha: "25 Jun", hora: "20:00", local: "Japón", visitante: "Suecia", sede: "Dallas" },
        { fecha: "25 Jun", hora: "20:00", local: "Túnez", visitante: "Países Bajos", sede: "Kansas City" },
      ],
    },

    {
      id: "G",
      equipos: [
        { nombre: "Bélgica", bandera: "🇧🇪", conf: "UEFA" },
        { nombre: "Egipto", bandera: "🇪🇬", conf: "CAF" },
        { nombre: "Irán", bandera: "🇮🇷", conf: "AFC" },
        { nombre: "Nueva Zelanda", bandera: "🇳🇿", conf: "OFC" },
      ],
      partidos: [
        { fecha: "15 Jun", hora: "16:00", local: "Bélgica", visitante: "Egipto", sede: "Seattle" },
        { fecha: "15 Jun", hora: "22:00", local: "Irán", visitante: "Nueva Zelanda", sede: "Los Ángeles" },
        { fecha: "21 Jun", hora: "16:00", local: "Bélgica", visitante: "Irán", sede: "Los Ángeles" },
        { fecha: "21 Jun", hora: "22:00", local: "Nueva Zelanda", visitante: "Egipto", sede: "Vancouver" },
        { fecha: "27 Jun", hora: "00:00", local: "Egipto", visitante: "Irán", sede: "Seattle" },
        { fecha: "27 Jun", hora: "00:00", local: "Nueva Zelanda", visitante: "Bélgica", sede: "Vancouver" },
      ],
    },

    {
      id: "H",
      equipos: [
        { nombre: "España", bandera: "🇪🇸", conf: "UEFA" },
        { nombre: "Cabo Verde", bandera: "🇨🇻", conf: "CAF" },
        { nombre: "Arabia Saudita", bandera: "🇸🇦", conf: "AFC" },
        { nombre: "Uruguay", bandera: "🇺🇾", conf: "CONMEBOL" },
      ],
      partidos: [
        { fecha: "15 Jun", hora: "13:00", local: "España", visitante: "Cabo Verde", sede: "Atlanta" },
        { fecha: "15 Jun", hora: "19:00", local: "Arabia Saudita", visitante: "Uruguay", sede: "Miami" },
        { fecha: "21 Jun", hora: "13:00", local: "España", visitante: "Arabia Saudita", sede: "Atlanta" },
        { fecha: "21 Jun", hora: "19:00", local: "Uruguay", visitante: "Cabo Verde", sede: "Miami" },
        { fecha: "26 Jun", hora: "21:00", local: "Cabo Verde", visitante: "Arabia Saudita", sede: "Houston" },
        { fecha: "26 Jun", hora: "21:00", local: "Uruguay", visitante: "España", sede: "Guadalajara" },
      ],
    },

    {
      id: "I",
      equipos: [
        { nombre: "Francia", bandera: "🇫🇷", conf: "UEFA" },
        { nombre: "Senegal", bandera: "🇸🇳", conf: "CAF" },
        { nombre: "Iraq", bandera: "🇮🇶", conf: "AFC" },
        { nombre: "Noruega", bandera: "🇳🇴", conf: "UEFA" },
      ],
      partidos: [
        { fecha: "16 Jun", hora: "16:00", local: "Francia", visitante: "Senegal", sede: "Nueva York" },
        { fecha: "16 Jun", hora: "19:00", local: "Iraq", visitante: "Noruega", sede: "Boston" },
        { fecha: "22 Jun", hora: "18:00", local: "Francia", visitante: "Iraq", sede: "Filadelfia" },
        { fecha: "22 Jun", hora: "21:00", local: "Noruega", visitante: "Senegal", sede: "Nueva York" },
        { fecha: "26 Jun", hora: "16:00", local: "Noruega", visitante: "Francia", sede: "Boston" },
        { fecha: "26 Jun", hora: "16:00", local: "Senegal", visitante: "Iraq", sede: "Toronto" },
      ],
    },

    {
      id: "J",
      equipos: [
        { nombre: "Argentina", bandera: "🇦🇷", conf: "CONMEBOL" },
        { nombre: "Argelia", bandera: "🇩🇿", conf: "CAF" },
        { nombre: "Austria", bandera: "🇦🇹", conf: "UEFA" },
        { nombre: "Jordania", bandera: "🇯🇴", conf: "AFC" },
      ],
      partidos: [
        { fecha: "16 Jun", hora: "22:00", local: "Argentina", visitante: "Argelia", sede: "Kansas City" },
        { fecha: "17 Jun", hora: "01:00", local: "Austria", visitante: "Jordania", sede: "San Francisco" },
        { fecha: "22 Jun", hora: "14:00", local: "Argentina", visitante: "Austria", sede: "Dallas" },
        { fecha: "23 Jun", hora: "00:00", local: "Jordania", visitante: "Argelia", sede: "San Francisco" },
        { fecha: "27 Jun", hora: "23:00", local: "Argelia", visitante: "Austria", sede: "Kansas City" },
        { fecha: "27 Jun", hora: "23:00", local: "Jordania", visitante: "Argentina", sede: "Dallas" },
      ],
    },

    {
      id: "K",
      equipos: [
        { nombre: "Portugal", bandera: "🇵🇹", conf: "UEFA" },
        { nombre: "R.D. Congo", bandera: "🇨🇩", conf: "CAF" },
        { nombre: "Uzbekistán", bandera: "🇺🇿", conf: "AFC" },
        { nombre: "Colombia", bandera: "🇨🇴", conf: "CONMEBOL" },
      ],
      partidos: [
        { fecha: "17 Jun", hora: "14:00", local: "Portugal", visitante: "R.D. Congo", sede: "Houston" },
        { fecha: "17 Jun", hora: "23:00", local: "Uzbekistán", visitante: "Colombia", sede: "Ciudad de México" },
        { fecha: "23 Jun", hora: "14:00", local: "Portugal", visitante: "Uzbekistán", sede: "Houston" },
        { fecha: "23 Jun", hora: "23:00", local: "Colombia", visitante: "R.D. Congo", sede: "Guadalajara" },
        { fecha: "27 Jun", hora: "20:30", local: "Colombia", visitante: "Portugal", sede: "Miami" },
        { fecha: "27 Jun", hora: "20:30", local: "R.D. Congo", visitante: "Uzbekistán", sede: "Atlanta" },
      ],
    },

    {
      id: "L",
      equipos: [
        { nombre: "Inglaterra", bandera: "🏴", conf: "UEFA" },
        { nombre: "Croacia", bandera: "🇭🇷", conf: "UEFA" },
        { nombre: "Ghana", bandera: "🇬🇭", conf: "CAF" },
        { nombre: "Panamá", bandera: "🇵🇦", conf: "CONCACAF" },
      ],
      partidos: [
        { fecha: "17 Jun", hora: "17:00", local: "Inglaterra", visitante: "Croacia", sede: "Dallas" },
        { fecha: "17 Jun", hora: "20:00", local: "Ghana", visitante: "Panamá", sede: "Toronto" },
        { fecha: "23 Jun", hora: "17:00", local: "Inglaterra", visitante: "Ghana", sede: "Boston" },
        { fecha: "23 Jun", hora: "20:00", local: "Panamá", visitante: "Croacia", sede: "Toronto" },
        { fecha: "27 Jun", hora: "18:00", local: "Panamá", visitante: "Inglaterra", sede: "Nueva York" },
        { fecha: "27 Jun", hora: "18:00", local: "Croacia", visitante: "Ghana", sede: "Filadelfia" },
      ],
    },
  ],
};

// ============================================================
//  ESTADO DE LA APP
// ============================================================
let grupoActivo = "J";
let vistaActiva = "grupos";

// ============================================================
//  MOTOR DE RENDER
// ============================================================
function renderGrupos() {
  const container = document.getElementById("grupos-container");
  if (!container) return;

  container.innerHTML = "";

  MUNDIAL_DATA.grupos.forEach((grupo) => {
    const card = document.createElement("div");
    card.className = `grupo-card ${grupo.id === grupoActivo ? "activo" : ""}`;
    card.onclick = () => seleccionarGrupo(grupo.id);

    card.innerHTML = `
      <div class="grupo-header">
        <span class="grupo-letra">GRUPO ${grupo.id}</span>
      </div>

      <div class="grupo-equipos">
        ${grupo.equipos
          .map(
            (eq) => `
              <div class="equipo-item">
                <span class="bandera">${eq.bandera}</span>
                <span class="nombre-equipo">${eq.nombre}</span>
                <span class="conf-badge">${eq.conf}</span>
              </div>
            `
          )
          .join("")}
      </div>
    `;

    container.appendChild(card);
  });
}

function renderFixture() {
  const grupo = MUNDIAL_DATA.grupos.find((g) => g.id === grupoActivo);
  if (!grupo) return;

  const tituloEl = document.getElementById("fixture-titulo");
  if (tituloEl) {
    tituloEl.textContent = `GRUPO ${grupo.id} — FASE DE GRUPOS`;
  }

  const container = document.getElementById("fixture-partidos");
  if (!container) return;

  container.innerHTML = "";

  grupo.partidos.forEach((partido, i) => {
    const localEq = grupo.equipos.find((e) => e.nombre === partido.local);
    const visitanteEq = grupo.equipos.find((e) => e.nombre === partido.visitante);

    if (typeof partido.golesLocal !== "number") partido.golesLocal = 0;
    if (typeof partido.golesVisitante !== "number") partido.golesVisitante = 0;

    const card = document.createElement("div");
    card.className = "partido-card";
    card.style.animationDelay = `${i * 80}ms`;

    card.innerHTML = `
      <div class="partido-meta">
        <span class="partido-fecha">📅 ${partido.fecha}</span>
        <span class="partido-hora">🕐 ${partido.hora}</span>
        <span class="partido-sede">📍 ${partido.sede}</span>
      </div>

      <div class="partido-enfrentamiento">
        <div class="equipo-bloque local">
          <span class="p-nombre">${partido.local}</span>
          <input type="number" min="0" class="goles-input" data-side="local" value="${partido.golesLocal}">
          <span class="p-bandera">${localEq ? localEq.bandera : "🏳"}</span>
        </div>

        <span class="vs-texto">VS</span>

        <div class="equipo-bloque visitante">
          <span class="p-nombre">${partido.visitante}</span>
          <input type="number" min="0" class="goles-input" data-side="visitante" value="${partido.golesVisitante}">
          <span class="p-bandera">${visitanteEq ? visitanteEq.bandera : "🏳"}</span>
        </div>
      </div>
    `;

    const localInput = card.querySelector('input.goles-input[data-side="local"]');
    const visitInput = card.querySelector('input.goles-input[data-side="visitante"]');

    const bindInput = (inputEl, side) => {
      if (!inputEl) return;

      inputEl.value = String(Math.max(0, Number(inputEl.value) || 0));

      inputEl.addEventListener("input", (e) => {
        let v = parseInt(e.target.value, 10);

        if (Number.isNaN(v) || v < 0) v = 0;

        e.target.value = String(v);

        if (side === "local") {
          partido.golesLocal = v;
        } else {
          partido.golesVisitante = v;
        }

        saveScores();
      });

      inputEl.addEventListener("blur", (e) => {
        let v = parseInt(e.target.value, 10);

        if (Number.isNaN(v) || v < 0) v = 0;

        e.target.value = String(v);

        if (side === "local") {
          partido.golesLocal = v;
        } else {
          partido.golesVisitante = v;
        }

        saveScores();
      });
    };

    bindInput(localInput, "local");
    bindInput(visitInput, "visitante");

    container.appendChild(card);
  });
}

function seleccionarGrupo(id) {
  grupoActivo = id;

  renderGrupos();
  renderFixture();

  const panel = document.getElementById("panel-fixture");

  if (panel) {
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function filtrarGrupo(query) {
  const q = query.toLowerCase();

  document.querySelectorAll(".grupo-card").forEach((card) => {
    const texto = card.textContent.toLowerCase();
    card.style.display = texto.includes(q) ? "" : "none";
  });
}

// ============================================================
//  INIT
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  loadSavedScores();
  renderGrupos();
  renderFixture();

  const searchInput = document.getElementById("buscar");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => filtrarGrupo(e.target.value));
  }
});

// ============================================================
//  PERSISTENCIA DE GOLES
// ============================================================
function saveScores() {
  try {
    const scores = MUNDIAL_DATA.grupos.map((g) => ({
      id: g.id,
      partidos: g.partidos.map((p) => ({
        golesLocal: p.golesLocal || 0,
        golesVisitante: p.golesVisitante || 0,
      })),
    }));

    localStorage.setItem("mundial2026_scores_v1", JSON.stringify(scores));
  } catch (e) {
    console.warn("No se pudo guardar el puntaje:", e);
  }
}

function loadSavedScores() {
  try {
    const raw = localStorage.getItem("mundial2026_scores_v1");

    if (!raw) return;

    const scores = JSON.parse(raw);

    scores.forEach((sg) => {
      const grupo = MUNDIAL_DATA.grupos.find((g) => g.id === sg.id);

      if (!grupo) return;

      sg.partidos.forEach((pSaved, idx) => {
        const partido = grupo.partidos[idx];

        if (!partido) return;

        partido.golesLocal =
          typeof pSaved.golesLocal === "number"
            ? pSaved.golesLocal
            : partido.golesLocal || 0;

        partido.golesVisitante =
          typeof pSaved.golesVisitante === "number"
            ? pSaved.golesVisitante
            : partido.golesVisitante || 0;
      });
    });
  } catch (e) {
    console.warn("No se pudo cargar puntajes guardados:", e);
  }
}