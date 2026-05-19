/* ============================================================
   MÓDULO EQUIPOS / ROSTER — Mundial 2026
   Archivo independiente: equipos.js
============================================================ */

const ROSTER_BASE = {
  titulares: [
    { dorsal: 1, nombre: "Pendiente de confirmación", posicion: "Arquero", capitan: false },
    { dorsal: 2, nombre: "Pendiente de confirmación", posicion: "Lateral derecho", capitan: false },
    { dorsal: 3, nombre: "Pendiente de confirmación", posicion: "Defensor central", capitan: false },
    { dorsal: 4, nombre: "Pendiente de confirmación", posicion: "Defensor central", capitan: false },
    { dorsal: 5, nombre: "Pendiente de confirmación", posicion: "Lateral izquierdo", capitan: false },
    { dorsal: 6, nombre: "Pendiente de confirmación", posicion: "Volante central", capitan: true },
    { dorsal: 8, nombre: "Pendiente de confirmación", posicion: "Interior derecho", capitan: false },
    { dorsal: 10, nombre: "Pendiente de confirmación", posicion: "Mediapunta", capitan: false },
    { dorsal: 7, nombre: "Pendiente de confirmación", posicion: "Extremo derecho", capitan: false },
    { dorsal: 11, nombre: "Pendiente de confirmación", posicion: "Extremo izquierdo", capitan: false },
    { dorsal: 9, nombre: "Pendiente de confirmación", posicion: "Delantero centro", capitan: false }
  ],
  suplentes: [
    { dorsal: 12, nombre: "Pendiente de confirmación", posicion: "Arquero", capitan: false },
    { dorsal: 13, nombre: "Pendiente de confirmación", posicion: "Defensor central", capitan: false },
    { dorsal: 14, nombre: "Pendiente de confirmación", posicion: "Lateral", capitan: false },
    { dorsal: 15, nombre: "Pendiente de confirmación", posicion: "Mediocampista", capitan: false },
    { dorsal: 16, nombre: "Pendiente de confirmación", posicion: "Volante", capitan: false },
    { dorsal: 17, nombre: "Pendiente de confirmación", posicion: "Extremo", capitan: false },
    { dorsal: 18, nombre: "Pendiente de confirmación", posicion: "Delantero", capitan: false },
    { dorsal: 19, nombre: "Pendiente de confirmación", posicion: "Segundo delantero", capitan: false }
  ],
  staff: {
    dt: "Pendiente de confirmación",
    ayudante: "Pendiente de confirmación",
    preparadorFisico: "Pendiente de confirmación",
    medico: "Pendiente de confirmación"
  }
};

const EQUIPOS_ROSTER = {};

MUNDIAL_DATA.grupos.forEach(grupo => {
  grupo.equipos.forEach(equipo => {
    EQUIPOS_ROSTER[equipo.nombre] = {
      grupo: grupo.id,
      bandera: equipo.bandera,
      formacion: "4-3-3",
      estadoLista: "Pendiente de confirmación",
      titulares: JSON.parse(JSON.stringify(ROSTER_BASE.titulares)),
      suplentes: JSON.parse(JSON.stringify(ROSTER_BASE.suplentes)),
      staff: JSON.parse(JSON.stringify(ROSTER_BASE.staff))
    };
  });
});

/* ============================================================
   ARGENTINA — PLANTEL ESTIMADO / EDITABLE
============================================================ */

EQUIPOS_ROSTER["Argentina"] = {
  grupo: "J",
  bandera: "AR",
  formacion: "4-3-3",
  estadoLista: "Prelista / estimado",

  staff: {
    dt: "Lionel Scaloni",
    ayudante: "Pablo Aimar",
    preparadorFisico: "Luis Martín",
    medico: "Dr. Daniel Martínez"
  },

  titulares: [
    { dorsal: 23, nombre: "Emiliano Martínez", posicion: "Arquero", capitan: false },
    { dorsal: 4, nombre: "Nahuel Molina", posicion: "Lateral derecho", capitan: false },
    { dorsal: 13, nombre: "Cristian Romero", posicion: "Defensor central", capitan: false },
    { dorsal: 19, nombre: "Nicolás Otamendi", posicion: "Defensor central", capitan: false },
    { dorsal: 3, nombre: "Nicolás Tagliafico", posicion: "Lateral izquierdo", capitan: false },
    { dorsal: 7, nombre: "Rodrigo De Paul", posicion: "Mediocampista mixto", capitan: false },
    { dorsal: 24, nombre: "Enzo Fernández", posicion: "Mediocentro", capitan: false },
    { dorsal: 20, nombre: "Alexis Mac Allister", posicion: "Interior izquierdo", capitan: false },
    { dorsal: 10, nombre: "Lionel Messi", posicion: "Extremo derecho / Enganche", capitan: true },
    { dorsal: 9, nombre: "Julián Álvarez", posicion: "Delantero centro", capitan: false },
    { dorsal: 11, nombre: "Ángel Di María", posicion: "Extremo izquierdo", capitan: false }
  ],

  suplentes: [
    { dorsal: 1, nombre: "Franco Armani", posicion: "Arquero", capitan: false },
    { dorsal: 12, nombre: "Gerónimo Rulli", posicion: "Arquero", capitan: false },
    { dorsal: 2, nombre: "Gonzalo Montiel", posicion: "Lateral derecho", capitan: false },
    { dorsal: 6, nombre: "Germán Pezzella", posicion: "Defensor central", capitan: false },
    { dorsal: 8, nombre: "Marcos Acuña", posicion: "Lateral izquierdo", capitan: false },
    { dorsal: 14, nombre: "Exequiel Palacios", posicion: "Mediocampista", capitan: false },
    { dorsal: 16, nombre: "Giovani Lo Celso", posicion: "Mediocampista ofensivo", capitan: false },
    { dorsal: 22, nombre: "Lautaro Martínez", posicion: "Delantero centro", capitan: false }
  ]
};

/* ============================================================
   CONVERTIR CÓDIGO DE PAÍS A BANDERA
============================================================ */

function convertirBandera(valor) {
  const banderas = {
    AR: "🇦🇷",
    FR: "🇫🇷",
    BR: "🇧🇷",
    ES: "🇪🇸",
    MX: "🇲🇽",
    CA: "🇨🇦",
    US: "🇺🇸",
    DE: "🇩🇪",
    IT: "🇮🇹",
    GB: "🇬🇧",
    UK: "🇬🇧",
    PT: "🇵🇹",
    NL: "🇳🇱",
    JP: "🇯🇵",
    KR: "🇰🇷",
    CN: "🇨🇳",
    AU: "🇦🇺",
    NZ: "🇳🇿",
    UY: "🇺🇾",
    PY: "🇵🇾",
    CO: "🇨🇴",
    EC: "🇪🇨",
    CL: "🇨🇱",
    PE: "🇵🇪",
    MA: "🇲🇦",
    SN: "🇸🇳",
    EG: "🇪🇬",
    TN: "🇹🇳",
    ZA: "🇿🇦",
    NG: "🇳🇬",
    GH: "🇬🇭",
    DZ: "🇩🇿",
    SA: "🇸🇦",
    IR: "🇮🇷",
    IQ: "🇮🇶",
    QA: "🇶🇦",
    JO: "🇯🇴",
    TR: "🇹🇷",
    CH: "🇨🇭",
    AT: "🇦🇹",
    CZ: "🇨🇿",
    NO: "🇳🇴",
    SE: "🇸🇪",
    BE: "🇧🇪",
    HR: "🇭🇷",
    DK: "🇩🇰",
    PL: "🇵🇱",
    BA: "🇧🇦",
    CV: "🇨🇻"
  };

  if (!valor) return "🏳️";

  if (valor.length > 2) {
    return valor;
  }

  return banderas[valor.toUpperCase()] || "🏳️";
}

/* ============================================================
   ESTILOS DEL MODAL
============================================================ */

const rosterStyles = document.createElement("style");

rosterStyles.innerHTML = `
  .roster-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,.78);
    backdrop-filter: blur(8px);
    z-index: 99999;
    display: none;
    align-items: center;
    justify-content: center;
    padding: 30px;
  }

  .roster-overlay.active {
    display: flex;
  }

  .roster-modal {
    width: min(1100px, 100%);
    max-height: 92vh;
    overflow-y: auto;
    background: #0b1020;
    border-radius: 28px;
    border: 1px solid rgba(255,255,255,.08);
    color: #fff;
    font-family: inherit;
    box-shadow: 0 30px 80px rgba(0,0,0,.5);
  }

  .roster-header {
    padding: 28px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    border-bottom: 1px solid rgba(255,255,255,.08);
  }

  .roster-title h2 {
    margin: 0;
    font-size: 38px;
    line-height: 1.1;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .roster-flag {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 42px;
    line-height: 1;
  }

  .roster-title p {
    margin-top: 10px;
    opacity: .7;
  }

  .estado-lista {
    display: inline-block;
    margin-top: 12px;
    padding: 7px 12px;
    border-radius: 999px;
    background: rgba(255,255,255,.08);
    border: 1px solid rgba(255,255,255,.12);
    font-size: 12px;
    font-weight: 700;
    color: #ffd700;
  }

  .roster-close {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: none;
    cursor: pointer;
    background: rgba(255,255,255,.08);
    color: #fff;
    font-size: 24px;
  }

  .roster-content {
    padding: 28px;
  }

  .roster-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 22px;
  }

  .roster-section {
    background: rgba(255,255,255,.03);
    border: 1px solid rgba(255,255,255,.08);
    border-radius: 22px;
    padding: 22px;
  }

  .roster-section h3 {
    margin: 0 0 18px;
    font-size: 22px;
  }

  .player-card {
    display: grid;
    grid-template-columns: 50px 1fr auto;
    gap: 14px;
    align-items: center;
    padding: 14px;
    margin-bottom: 12px;
    border-radius: 18px;
    background: rgba(255,255,255,.04);
    border: 1px solid transparent;
  }

  .player-card.capitan {
    border-color: rgba(255,215,0,.45);
    box-shadow: 0 0 0 1px rgba(255,215,0,.15);
  }

  .player-number {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255,255,255,.08);
    font-weight: 700;
  }

  .player-name {
    font-weight: 700;
  }

  .player-pos {
    margin-top: 4px;
    font-size: 13px;
    opacity: .65;
  }

  .capitan-badge {
    background: rgba(255,215,0,.12);
    border: 1px solid rgba(255,215,0,.35);
    color: #ffd700;
    padding: 6px 10px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 700;
  }

  .staff-grid {
    margin-top: 24px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }

  .staff-card {
    background: rgba(255,255,255,.03);
    border: 1px solid rgba(255,255,255,.08);
    border-radius: 18px;
    padding: 18px;
  }

  .staff-role {
    font-size: 12px;
    opacity: .6;
    margin-bottom: 6px;
  }

  .staff-name {
    font-weight: 700;
  }

  .p-nombre {
    cursor: pointer;
  }

  .p-nombre:hover {
    text-decoration: underline;
  }

  @media(max-width:900px) {
    .roster-grid {
      grid-template-columns: 1fr;
    }

    .staff-grid {
      grid-template-columns: 1fr 1fr;
    }

    .roster-title h2 {
      font-size: 28px;
    }

    .roster-flag {
      font-size: 34px;
    }
  }

  @media(max-width:600px) {
    .staff-grid {
      grid-template-columns: 1fr;
    }
  }
`;

document.head.appendChild(rosterStyles);

/* ============================================================
   MODAL
============================================================ */

const overlay = document.createElement("div");

overlay.className = "roster-overlay";

overlay.innerHTML = `
  <div class="roster-modal">
    <div id="roster-render"></div>
  </div>
`;

document.body.appendChild(overlay);

const rosterRender = document.getElementById("roster-render");

/* ============================================================
   FUNCIONES
============================================================ */

function renderJugadores(jugadores) {
  return jugadores.map(jugador => `
    <div class="player-card ${jugador.capitan ? "capitan" : ""}">
      <div class="player-number">
        ${jugador.dorsal}
      </div>

      <div>
        <div class="player-name">
          ${jugador.nombre}
        </div>

        <div class="player-pos">
          ${jugador.posicion}
        </div>
      </div>

      ${jugador.capitan ? `<div class="capitan-badge">CAPITÁN</div>` : ""}
    </div>
  `).join("");
}

function abrirRoster(nombreEquipo) {
  const equipo = EQUIPOS_ROSTER[nombreEquipo];

  if (!equipo) return;

  rosterRender.innerHTML = `
    <div class="roster-header">
      <div class="roster-title">
        <h2>
          <span class="roster-flag">${convertirBandera(equipo.bandera)}</span>
          <span>${nombreEquipo}</span>
        </h2>
        <p>Grupo ${equipo.grupo} · Formación ${equipo.formacion}</p>
        <span class="estado-lista">${equipo.estadoLista}</span>
      </div>

      <button class="roster-close">×</button>
    </div>

    <div class="roster-content">
      <div class="roster-grid">
        <div class="roster-section">
          <h3>Alineación Titular</h3>
          ${renderJugadores(equipo.titulares)}
        </div>

        <div class="roster-section">
          <h3>Suplentes</h3>
          ${renderJugadores(equipo.suplentes)}
        </div>
      </div>

      <div class="staff-grid">
        <div class="staff-card">
          <div class="staff-role">Director Técnico</div>
          <div class="staff-name">${equipo.staff.dt}</div>
        </div>

        <div class="staff-card">
          <div class="staff-role">Ayudante de Campo</div>
          <div class="staff-name">${equipo.staff.ayudante}</div>
        </div>

        <div class="staff-card">
          <div class="staff-role">Preparador Físico</div>
          <div class="staff-name">${equipo.staff.preparadorFisico}</div>
        </div>

        <div class="staff-card">
          <div class="staff-role">Médico</div>
          <div class="staff-name">${equipo.staff.medico}</div>
        </div>
      </div>
    </div>
  `;

  overlay.classList.add("active");
}

function cerrarRoster() {
  overlay.classList.remove("active");
}

/* ============================================================
   EVENTOS
============================================================ */

document.addEventListener("click", function(e) {
  const equipo = e.target.closest(".p-nombre");

  if (equipo) {
    abrirRoster(equipo.textContent.trim());
  }

  if (
    e.target.classList.contains("roster-overlay") ||
    e.target.classList.contains("roster-close")
  ) {
    cerrarRoster();
  }
});

document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") {
    cerrarRoster();
  }
});