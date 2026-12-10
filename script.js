/* =================================================================
   BET PLAY — LÓGICA COMPLETA DE APLICACIÓN INCLUSIVA
================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "betplay_inclusive_state_v1";

  /* ---------------------------------------------------------------
     DATOS DE DEMOSTRACIÓN (DEPORTES, EQUIPOS, APUESTAS Y PARTIDOS)
  ---------------------------------------------------------------- */
  const SPORTS_DATA = [
    {
      id: "futbol",
      name: "Fútbol",
      emoji: "⚽",
      teams: [
        { id: "real-madrid", name: "Real Madrid", color: "#2563EB" },
        { id: "barcelona", name: "FC Barcelona", color: "#DC2626" },
        { id: "man-city", name: "Manchester City", color: "#0EA5E9" },
        { id: "alianza", name: "Alianza Lima", color: "#1E3A8A" }
      ]
    },
    {
      id: "baloncesto",
      name: "Baloncesto",
      emoji: "🏀",
      teams: [
        { id: "lakers", name: "LA Lakers", color: "#7C3AED" },
        { id: "celtics", name: "Boston Celtics", color: "#15803D" },
        { id: "warriors", name: "GS Warriors", color: "#EAB308" }
      ]
    },
    {
      id: "tenis",
      name: "Tenis",
      emoji: "🎾",
      teams: [
        { id: "alcaraz", name: "Carlos Alcaraz", color: "#EA580C" },
        { id: "sinner", name: "Jannik Sinner", color: "#0284C7" },
        { id: "djokovic", name: "Novak Djokovic", color: "#1D4ED8" }
      ]
    },
    {
      id: "voley",
      name: "Vóley",
      emoji: "🏐",
      teams: [
        { id: "peru-f", name: "Selección Perú", color: "#DC2626" },
        { id: "brasil-f", name: "Selección Brasil", color: "#16A34A" }
      ]
    }
  ];

  const POPULAR_BETS = [
    {
      id: "pb-1",
      sport: "futbol",
      teamId: "real-madrid",
      match: "Real Madrid vs Sevilla",
      market: "Gana Real Madrid",
      plainTitle: "Si Real Madrid gana el partido, tú ganas",
      plainExplain: "Es la opción más sencilla: solo necesitas que Real Madrid termine con más goles al final de los 90 minutos.",
      odds: 1.55,
      risk: "Bajo"
    },
    {
      id: "pb-2",
      sport: "futbol",
      teamId: "barcelona",
      match: "FC Barcelona vs Valencia",
      market: "Más de 1.5 goles totales",
      plainTitle: "Habrá al menos 2 goles en todo el partido",
      plainExplain: "No importa quién los anote. Si el marcador suma 2 o más goles (como 2-0 o 1-1), ganas tu apuesta.",
      odds: 1.38,
      risk: "Bajo"
    },
    {
      id: "pb-3",
      sport: "futbol",
      teamId: "man-city",
      match: "Manchester City vs Arsenal",
      market: "Ambos equipos anotan",
      plainTitle: "Los dos equipos hacen al menos 1 gol",
      plainExplain: "Ambos atacan mucho. Si tanto City como Arsenal logran marcar un gol cada uno, aciertas.",
      odds: 1.82,
      risk: "Medio"
    },
    {
      id: "pb-4",
      sport: "futbol",
      teamId: "alianza",
      match: "Alianza Lima vs Universitario",
      market: "Alianza Lima gana o empata",
      plainTitle: "Alianza Lima no pierde el clásico",
      plainExplain: "Doble oportunidad: ganas si Alianza triunfa o si el encuentro termina empatado.",
      odds: 1.48,
      risk: "Bajo"
    },
    {
      id: "pb-5",
      sport: "baloncesto",
      teamId: "lakers",
      match: "LA Lakers vs Denver Nuggets",
      market: "LA Lakers +6.5 puntos",
      plainTitle: "Lakers gana o pierde por 6 puntos o menos",
      plainExplain: "Te da un colchón de seguridad de 6 puntos extra para Lakers al final del juego.",
      odds: 1.72,
      risk: "Medio"
    },
    {
      id: "pb-6",
      sport: "baloncesto",
      teamId: "celtics",
      match: "Boston Celtics vs Miami Heat",
      market: "Gana Boston Celtics",
      plainTitle: "Boston Celtics se lleva la victoria",
      plainExplain: "Boston juega en casa con excelente racha. Solo deben ganar el partido (incluye prórroga).",
      odds: 1.44,
      risk: "Bajo"
    },
    {
      id: "pb-7",
      sport: "baloncesto",
      teamId: "warriors",
      match: "GS Warriors vs Phoenix Suns",
      market: "Más de 218.5 puntos",
      plainTitle: "Partido de muchos triples y puntos",
      plainExplain: "Si entre los dos equipos anotan 219 puntos o más en total, ganas la apuesta.",
      odds: 1.91,
      risk: "Medio"
    },
    {
      id: "pb-8",
      sport: "tenis",
      teamId: "alcaraz",
      match: "Carlos Alcaraz vs Alexander Zverev",
      market: "Gana Carlos Alcaraz",
      plainTitle: "Carlos Alcaraz avanza de ronda",
      plainExplain: "En tenis no hay empate: si Alcaraz gana el partido, cobras de inmediato.",
      odds: 1.52,
      risk: "Bajo"
    },
    {
      id: "pb-9",
      sport: "tenis",
      teamId: "sinner",
      match: "Jannik Sinner vs Daniil Medvedev",
      market: "Sinner gana el 1er set",
      plainTitle: "Jannik Sinner arranca ganando el primer set",
      plainExplain: "Apuesta rápida: se resuelve apenas termina el primer set del partido.",
      odds: 1.65,
      risk: "Medio"
    },
    {
      id: "pb-10",
      sport: "tenis",
      teamId: "djokovic",
      match: "Novak Djokovic vs Stefanos Tsitsipas",
      market: "Más de 21.5 juegos",
      plainTitle: "Será un partido parejo y largo",
      plainExplain: "Si disputan 22 juegos (games) o más sumando todos los sets, ganas.",
      odds: 1.88,
      risk: "Alto"
    },
    {
      id: "pb-11",
      sport: "voley",
      teamId: "peru-f",
      match: "Selección Perú vs Colombia",
      market: "Perú gana al menos 1 set",
      plainTitle: "Perú logra ganar por lo menos un set",
      plainExplain: "No necesita ganar todo el partido; con asegurar un solo set ya obtienes ganancia.",
      odds: 1.42,
      risk: "Bajo"
    },
    {
      id: "pb-12",
      sport: "voley",
      teamId: "brasil-f",
      match: "Selección Brasil vs Argentina",
      market: "Gana Brasil 3-0 o 3-1",
      plainTitle: "Brasil gana con comodidad",
      plainExplain: "Brasil debe ganar el partido cediendo como máximo un set.",
      odds: 1.68,
      risk: "Medio"
    }
  ];

  const EXPERT_MATCHES = [
    {
      id: "em-1",
      league: "LaLiga · España",
      date: "Hoy · 19:00",
      home: "Real Madrid",
      away: "Atlético de Madrid",
      homeForm: ["W", "W", "D", "W", "W"],
      awayForm: ["W", "L", "W", "D", "W"],
      stats: {
        possession: [58, 42],
        xg: [2.14, 1.36],
        shotsOnTarget: [7.2, 4.5],
        corners: [6.8, 4.9]
      },
      markets: [
        { label: "1X2 · Real Madrid", odds: 1.92, modelProb: 0.56, risk: "Conservador" },
        { label: "Over 2.5 Goles", odds: 1.85, modelProb: 0.59, risk: "Moderado" },
        { label: "Hándicap Asiático -0.75 RM", odds: 2.18, modelProb: 0.50, risk: "Agresivo" },
        { label: "BTTS · Ambos Anotan", odds: 1.78, modelProb: 0.55, risk: "Conservador" }
      ]
    },
    {
      id: "em-2",
      league: "Premier League · Inglaterra",
      date: "Hoy · 16:30",
      home: "Manchester City",
      away: "Liverpool",
      homeForm: ["W", "W", "W", "D", "W"],
      awayForm: ["W", "W", "D", "W", "L"],
      stats: {
        possession: [62, 38],
        xg: [2.35, 1.82],
        shotsOnTarget: [7.8, 6.1],
        corners: [7.5, 5.8]
      },
      markets: [
        { label: "Over 2.5 Goles", odds: 1.68, modelProb: 0.65, risk: "Conservador" },
        { label: "BTTS + Over 2.5", odds: 2.05, modelProb: 0.54, risk: "Moderado" },
        { label: "Corners Over 10.5", odds: 1.95, modelProb: 0.57, risk: "Moderado" },
        { label: "Empate (X)", odds: 3.65, modelProb: 0.25, risk: "Agresivo" }
      ]
    },
    {
      id: "em-3",
      league: "NBA · Conferencia Oeste",
      date: "Hoy · 21:00",
      home: "Denver Nuggets",
      away: "LA Lakers",
      homeForm: ["W", "W", "L", "W", "W"],
      awayForm: ["L", "W", "W", "L", "W"],
      stats: {
        possession: [51, 49],
        xg: [116.4, 112.1],
        shotsOnTarget: [49.2, 46.8],
        corners: [13.5, 11.2]
      },
      metricLabels: ["Ritmo (%)", "Pts Esperados", "% Tiros Campo", "Triples/Part."],
      markets: [
        { label: "Nuggets -4.5", odds: 1.91, modelProb: 0.57, risk: "Moderado" },
        { label: "Total Over 224.5", odds: 1.87, modelProb: 0.58, risk: "Moderado" },
        { label: "Lakers Moneyline", odds: 2.55, modelProb: 0.42, risk: "Agresivo" },
        { label: "1er Cuarto Nuggets", odds: 1.74, modelProb: 0.56, risk: "Conservador" }
      ]
    },
    {
      id: "em-4",
      league: "ATP Masters 1000",
      date: "Mañana · 11:00",
      home: "Carlos Alcaraz",
      away: "Jannik Sinner",
      homeForm: ["W", "W", "W", "W", "L"],
      awayForm: ["W", "W", "W", "W", "W"],
      stats: {
        possession: [68, 72],
        xg: [76, 79],
        shotsOnTarget: [34, 31],
        corners: [8.4, 9.8]
      },
      metricLabels: ["1er Saque (%)", "Pts Ganados 1er S.", "Winners/Part.", "Aces/Part."],
      markets: [
        { label: "Over 22.5 Games", odds: 1.84, modelProb: 0.60, risk: "Conservador" },
        { label: "Sinner Moneyline", odds: 1.96, modelProb: 0.55, risk: "Moderado" },
        { label: "Alcaraz +1.5 Sets", odds: 1.46, modelProb: 0.70, risk: "Conservador" },
        { label: "Habrá Tie-Break: Sí", odds: 2.15, modelProb: 0.51, risk: "Agresivo" }
      ]
    }
  ];

  /* ---------------------------------------------------------------
     ESTADO GLOBAL PERSISTENTE
  ---------------------------------------------------------------- */
  const DEFAULT_STATE = {
    activeScreen: "screen-1",
    highContrast: false,
    fontScale: 100,
    balance: 1500,
    depositedToday: 0,
    limits: {
      dailyDeposit: 300,
      maxBet: 100
    },
    profile: {
      name: "Carlos Alberto Mendoza",
      email: "carlos.mendoza@correo.com",
      phone: "+51 987 654 321",
      familyContact: "Elena Mendoza (Hija) · +51 912 345 678"
    },
    safety: {
      doubleConfirm: true,
      highAmountWarning: true
    },
    s1: {
      selectedSport: "futbol",
      selectedTeam: "all",
      aiEnabled: true,
      aiMode: "Súper básico",
      showRiskTags: true
    },
    s2: {
      selectedMatchId: "em-1",
      historyFilter: "Todas",
      historySearch: "",
      aiEnabled: true,
      minEv: 3,
      riskProfile: "Todos"
    },
    s3: {
      aiEnabled: true,
      muted: false,
      voiceSpeed: 0.78, // Muy lenta
      voiceSpeedLabel: "Muy lenta",
      detailLevel: "Paso a paso",
      reflectionPause: true
    },
    history: [
      {
        id: "BET-1041",
        date: "08/12/2026",
        match: "Real Madrid vs Betis",
        market: "Gana Real Madrid",
        odds: 1.52,
        stake: 60,
        status: "Ganada",
        payout: 91.2
      },
      {
        id: "BET-1042",
        date: "08/12/2026",
        match: "Boston Celtics vs Knicks",
        market: "Over 214.5 Pts",
        odds: 1.9,
        stake: 50,
        status: "Ganada",
        payout: 95.0
      },
      {
        id: "BET-1043",
        date: "09/12/2026",
        match: "Manchester City vs Chelsea",
        market: "BTTS · Ambos Anotan",
        odds: 1.8,
        stake: 45,
        status: "Perdida",
        payout: 0
      },
      {
        id: "BET-1044",
        date: "10/12/2026",
        match: "Alcaraz vs Sinner",
        market: "Over 22.5 Games",
        odds: 1.84,
        stake: 50,
        status: "Pendiente",
        payout: 0
      }
    ]
  };

  let state = loadState();
  let reflectionTimerId = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        limits: { ...DEFAULT_STATE.limits, ...(parsed.limits || {}) },
        profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
        safety: { ...DEFAULT_STATE.safety, ...(parsed.safety || {}) },
        s1: { ...DEFAULT_STATE.s1, ...(parsed.s1 || {}) },
        s2: { ...DEFAULT_STATE.s2, ...(parsed.s2 || {}) },
        s3: { ...DEFAULT_STATE.s3, ...(parsed.s3 || {}) },
        history: Array.isArray(parsed.history) ? parsed.history : structuredClone(DEFAULT_STATE.history)
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignorar si el navegador bloquea almacenamiento local
    }
  }

  /* ---------------------------------------------------------------
     UTILIDADES GENERALES Y TOASTS
  ---------------------------------------------------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function formatMoney(num) {
    const val = Number(num) || 0;
    return Number.isInteger(val) ? `$${val}` : `$${val.toFixed(2)}`;
  }

  function calcEV(odds, prob) {
    return ((prob * odds) - 1) * 100;
  }

  function showToast(message, type = "success") {
    const container = $("#toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `toast-item ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  }

  /* ---------------------------------------------------------------
     1. ACCESIBILIDAD GLOBAL (ALTO CONTRASTE + TAMAÑO DE TEXTO)
  ---------------------------------------------------------------- */
  function applyAccessibility() {
    document.body.classList.toggle("high-contrast", state.highContrast);
    const btnContrast = $("#btn-high-contrast");
    if (btnContrast) {
      btnContrast.setAttribute("aria-pressed", String(state.highContrast));
    }
    document.documentElement.style.fontSize = `${state.fontScale}%`;
    const badge = $("#font-scale-display");
    if (badge) badge.textContent = `${state.fontScale}%`;
  }

  function initAccessibilityBar() {
    $("#btn-high-contrast")?.addEventListener("click", () => {
      state.highContrast = !state.highContrast;
      applyAccessibility();
      saveState();
      showToast(state.highContrast ? "Modo de alto contraste activado." : "Modo de alto contraste desactivado.");
    });

    $("#btn-font-dec")?.addEventListener("click", () => {
      state.fontScale = Math.max(85, state.fontScale - 10);
      applyAccessibility();
      saveState();
    });

    $("#btn-font-inc")?.addEventListener("click", () => {
      state.fontScale = Math.min(135, state.fontScale + 10);
      applyAccessibility();
      saveState();
    });

    applyAccessibility();
  }

  /* ---------------------------------------------------------------
     2. NAVEGACIÓN ENTRE LAS 3 PANTALLAS Y SINCRONIZACIÓN DE SALDO
  ---------------------------------------------------------------- */
  function updateBalanceDisplays() {
    $$(".js-balance-value").forEach((el) => {
      el.textContent = formatMoney(state.balance);
    });
    const depToday = $("#s3-deposited-today");
    const dailyInline = $("#s3-daily-limit-inline");
    const valDaily = $("#val-daily-limit");
    const valMaxBet = $("#val-maxbet-limit");
    if (depToday) depToday.textContent = formatMoney(state.depositedToday);
    if (dailyInline) dailyInline.textContent = formatMoney(state.limits.dailyDeposit);
    if (valDaily) valDaily.textContent = formatMoney(state.limits.dailyDeposit);
    if (valMaxBet) valMaxBet.textContent = formatMoney(state.limits.maxBet);
  }

  function switchScreen(screenId) {
    state.activeScreen = screenId;
    saveState();

    $$(".screen").forEach((sec) => {
      const isTarget = sec.id === screenId;
      sec.hidden = !isTarget;
      sec.classList.toggle("active", isTarget);
    });

    $$(".nav-btn, .tab-btn").forEach((btn) => {
      const active = btn.dataset.screen === screenId;
      btn.classList.toggle("active", active);
      if (active) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    // Flotantes específicos por pantalla
    const chatWrapper = $("#s1-chatbot-wrapper");
    const fabMute = $("#fab-senior-mute");
    if (chatWrapper) {
      chatWrapper.hidden = screenId !== "screen-1" || !state.s1.aiEnabled;
    }
    if (fabMute) {
      fabMute.hidden = screenId !== "screen-3" || !state.s3.aiEnabled;
    }

    if (screenId === "screen-3") {
      updateVoiceUI();
      if (state.s3.aiEnabled && !state.s3.muted) {
        speakSenior(
          "Estás en tu pantalla de Perfil y Seguridad. A la izquierda puedes revisar tus datos personales y avisos de seguridad. A la derecha puedes depositar dinero y ajustar tus límites de protección."
        );
      }
    } else {
      stopSpeech();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initNavigation() {
    $$(".nav-btn, .tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchScreen(btn.dataset.screen));
    });

    $$(".js-open-deposit").forEach((btn) => {
      btn.addEventListener("click", openDepositModal);
    });

    $("#btn-quick-profile")?.addEventListener("click", openQuickProfileModal);
  }

  /* ---------------------------------------------------------------
     3. PANTALLA 1 — PRINCIPIANTES Y CHAT BOT IA
  ---------------------------------------------------------------- */
  function renderScreen1() {
    const sportsContainer = $("#sports-container");
    const teamsContainer = $("#teams-container");
    const betsContainer = $("#popular-bets-container");
    if (!sportsContainer || !teamsContainer || !betsContainer) return;

    const currentSport = SPORTS_DATA.find((s) => s.id === state.s1.selectedSport) || SPORTS_DATA[0];
    $("#s1-selected-sport-label").textContent = currentSport.name;

    // 1. Deportes
    sportsContainer.innerHTML = SPORTS_DATA.map((sport) => {
      const isSelected = sport.id === currentSport.id;
      return `
        <button type="button" class="sport-card ${isSelected ? "active" : ""}" role="tab" aria-selected="${isSelected}" data-sport="${sport.id}">
          <span class="sport-emoji" aria-hidden="true">${sport.emoji}</span>
          <span>${sport.name}</span>
        </button>
      `;
    }).join("");

    $$(".sport-card", sportsContainer).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.s1.selectedSport = btn.dataset.sport;
        state.s1.selectedTeam = "all";
        saveState();
        renderScreen1();
      });
    });

    // 2. Equipos
    const selectedTeamObj = currentSport.teams.find((t) => t.id === state.s1.selectedTeam);
    $("#s1-selected-team-label").textContent = selectedTeamObj ? selectedTeamObj.name : "Todos los equipos";

    teamsContainer.innerHTML = `
      <button type="button" class="team-pill ${state.s1.selectedTeam === "all" ? "active" : ""}" data-team="all">
        Todos los equipos
      </button>
      ${currentSport.teams.map((team) => `
        <button type="button" class="team-pill ${state.s1.selectedTeam === team.id ? "active" : ""}" data-team="${team.id}">
          <span class="team-badge-dot" style="background:${team.color}"></span>
          <span>${team.name}</span>
        </button>
      `).join("")}
    `;

    $$(".team-pill", teamsContainer).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.s1.selectedTeam = btn.dataset.team;
        saveState();
        renderScreen1();
      });
    });

    // 3. Apuestas Populares
    const filteredBets = POPULAR_BETS.filter((b) => {
      const matchSport = b.sport === currentSport.id;
      const matchTeam = state.s1.selectedTeam === "all" || b.teamId === state.s1.selectedTeam;
      return matchSport && matchTeam;
    });

    $("#s1-bets-count").textContent = `${filteredBets.length} ${filteredBets.length === 1 ? "opción" : "opciones"}`;

    betsContainer.innerHTML = filteredBets.map((bet) => {
      const sampleReturn = (20 * bet.odds).toFixed(2);
      const riskClass = `risk-${bet.risk.toLowerCase()}`;
      return `
        <article class="simple-bet-card">
          <div>
            <div class="simple-bet-top">
              <span class="simple-bet-match">${bet.match}</span>
              ${state.s1.showRiskTags ? `<span class="risk-tag ${riskClass}">Riesgo ${bet.risk}</span>` : ""}
            </div>
            <h3 class="simple-bet-headline">${bet.plainTitle}</h3>
            <p class="simple-bet-explain">${bet.plainExplain}</p>
          </div>
          <div class="simple-bet-footer">
            <div class="simple-payout-hint">
              Si apuestas $20 cobras <strong>$${sampleReturn}</strong><br>
              <span class="text-muted">Cuota: ${bet.odds.toFixed(2)}</span>
            </div>
            <button type="button" class="btn btn-accent btn-sm js-place-simple-bet" data-bet-id="${bet.id}">
              Apostar fácil
            </button>
          </div>
        </article>
      `;
    }).join("");

    $$(".js-place-simple-bet", betsContainer).forEach((btn) => {
      btn.addEventListener("click", () => {
        const bet = POPULAR_BETS.find((b) => b.id === btn.dataset.betId);
        if (bet) {
          openBetConfirmationModal({
            match: bet.match,
            market: bet.market,
            plainExplain: bet.plainExplain,
            odds: bet.odds,
            defaultStake: 20,
            isBeginner: true
          });
        }
      });
    });

    // Actualizar visibilidad y etiqueta del Chat Bot IA
    const chatWrapper = $("#s1-chatbot-wrapper");
    const modeLabel = $("#chatbot-mode-label");
    if (modeLabel) modeLabel.textContent = `Modo: ${state.s1.aiMode}`;
    if (chatWrapper) {
      chatWrapper.hidden = state.activeScreen !== "screen-1" || !state.s1.aiEnabled;
    }
  }

  function initChatBot() {
    const toggleBtn = $("#btn-toggle-chat");
    const closeBtn = $("#btn-close-chat");
    const chatWindow = $("#chatbot-window");
    const messagesBox = $("#chatbot-messages");
    const form = $("#chatbot-form");
    const input = $("#chatbot-input");

    function appendMessage(text, sender = "bot") {
      if (!messagesBox) return;
      const div = document.createElement("div");
      div.className = `chat-bubble ${sender}`;
      div.textContent = text;
      messagesBox.appendChild(div);
      messagesBox.scrollTop = messagesBox.scrollHeight;
    }

    appendMessage(
      "¡Hola! Soy tu guía de BET PLAY. Pregúntame cualquier duda en palabras simples o toca uno de los botones de abajo."
    );

    const FAQ_ANSWERS = {
      cuota: () =>
        state.s1.aiMode === "Súper básico"
          ? "Una cuota es el multiplicador de tu dinero. Por ejemplo, si una cuota es 1.50 y apuestas $20, recibirías $30 en total ($10 de ganancia)."
          : "La cuota decimal indica el retorno bruto por cada $1 apostado. Probabilidad implícita = 1 / cuota. A menor cuota, mayor probabilidad estimada.",
      primera: () =>
        "Es muy fácil: 1) Elige un deporte arriba. 2) Escoge una tarjeta en 'Apuestas Más Populares'. 3) Pulsa 'Apostar fácil', escribe cuánto deseas jugar y confirma.",
      limite: () =>
        `Actualmente tu límite máximo por apuesta es ${formatMoney(state.limits.maxBet)} y tu límite diario de depósito es ${formatMoney(state.limits.dailyDeposit)}. Puedes cambiarlos en 'Perfil y Seguridad'.`
    };

    function answerUserQuestion(query) {
      const q = query.toLowerCase();
      if (q.includes("cuota") || q.includes("multiplic")) return FAQ_ANSWERS.cuota();
      if (q.includes("primera") || q.includes("como apuesto") || q.includes("cómo apuesto")) return FAQ_ANSWERS.primera();
      if (q.includes("limite") || q.includes("límite") || q.includes("tope") || q.includes("segur")) return FAQ_ANSWERS.limite();
      if (q.includes("saldo") || q.includes("dinero") || q.includes("depositar")) {
        return `Tu saldo actual es ${formatMoney(state.balance)}. Puedes agregar fondos usando el botón verde 'Depositar' en la parte superior.`;
      }
      if (q.includes("riesgo")) {
        return "Las etiquetas 'Riesgo Bajo' indican eventos con mayor probabilidad de cumplirse, ideales si recién empiezas.";
      }
      return "Buena pregunta. Recuerda apostar solo montos pequeños con los que te sientas cómodo. Puedes consultar sobre cuotas, límites, saldo o cómo hacer tu primera apuesta.";
    }

    function setChatOpen(isOpen) {
      if (!chatWindow || !toggleBtn) return;
      chatWindow.hidden = !isOpen;
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) input?.focus();
    }

    toggleBtn?.addEventListener("click", () => setChatOpen(chatWindow.hidden));
    closeBtn?.addEventListener("click", () => setChatOpen(false));

    $$(".faq-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const key = pill.dataset.faq;
        appendMessage(pill.textContent, "user");
        setTimeout(() => {
          const reply = FAQ_ANSWERS[key] ? FAQ_ANSWERS[key]() : answerUserQuestion(pill.textContent);
          appendMessage(reply, "bot");
        }, 220);
      });
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      appendMessage(text, "user");
      input.value = "";
      setTimeout(() => appendMessage(answerUserQuestion(text), "bot"), 260);
    });

    $$(".js-open-ai-s1").forEach((btn) => {
      btn.addEventListener("click", openAIS1Modal);
    });
  }

  /* ---------------------------------------------------------------
     4. PANTALLA 2 — EXPERTOS, KPIs, VALUE BETS E HISTORIAL
  ---------------------------------------------------------------- */
  function renderScreen2() {
    renderKPIs();
    renderExpertMatches();
    renderSelectedMatchDetail();
    renderExpertAI();
    renderHistory();
  }

  function renderKPIs() {
    const totalStaked = state.history.reduce((sum, b) => sum + b.stake, 0);
    const resolved = state.history.filter((b) => b.status === "Ganada" || b.status === "Perdida");
    const won = resolved.filter((b) => b.status === "Ganada");
    const winRate = resolved.length ? (won.length / resolved.length) * 100 : 0;

    const resolvedStaked = resolved.reduce((sum, b) => sum + b.stake, 0);
    const resolvedPayout = resolved.reduce((sum, b) => sum + (b.status === "Ganada" ? b.payout : 0), 0);
    const netProfit = resolvedPayout - resolvedStaked;
    const roi = resolvedStaked > 0 ? (netProfit / resolvedStaked) * 100 : 0;

    $("#kpi-total-staked").textContent = formatMoney(totalStaked);
    $("#kpi-bets-count").textContent = `${state.history.length} apuestas registradas`;
    $("#kpi-win-rate").textContent = `${winRate.toFixed(1)}%`;
    $("#kpi-resolved-count").textContent = `${won.length} de ${resolved.length} resueltas`;

    const roiEl = $("#kpi-roi");
    roiEl.textContent = `${roi >= 0 ? "+" : ""}${roi.toFixed(1)}%`;
    roiEl.className = `kpi-value ${roi >= 0 ? "text-accent" : "text-danger"}`;

    const netEl = $("#kpi-net-profit");
    netEl.textContent = `${netProfit >= 0 ? "+" : "-"}${formatMoney(Math.abs(netProfit))}`;
    netEl.className = `kpi-value ${netProfit >= 0 ? "text-accent" : "text-danger"}`;
  }

  function renderExpertMatches() {
    const list = $("#expert-matches-list");
    if (!list) return;

    list.innerHTML = EXPERT_MATCHES.map((m) => {
      const isSelected = m.id === state.s2.selectedMatchId;
      const topMarket = m.markets[0];
      const topEV = calcEV(topMarket.odds, topMarket.modelProb);
      return `
        <button type="button" class="match-item-btn ${isSelected ? "active" : ""}" data-match-id="${m.id}">
          <div class="match-item-head">
            <span>${m.league}</span>
            <span>${m.date}</span>
          </div>
          <div class="match-teams-row">
            <span>${m.home} vs ${m.away}</span>
            <span class="${topEV >= 0 ? "ev-positive" : "ev-negative"}">EV ${topEV >= 0 ? "+" : ""}${topEV.toFixed(1)}%</span>
          </div>
          <div class="match-mini-metrics">
            <span>Local: <span class="form-dots">${m.homeForm.map((r) => `<span class="form-dot form-${r}">${r}</span>`).join("")}</span></span>
            <span>Visita: <span class="form-dots">${m.awayForm.map((r) => `<span class="form-dot form-${r}">${r}</span>`).join("")}</span></span>
          </div>
        </button>
      `;
    }).join("");

    $$(".match-item-btn", list).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.s2.selectedMatchId = btn.dataset.matchId;
        saveState();
        renderExpertMatches();
        renderSelectedMatchDetail();
        renderExpertAI();
      });
    });
  }

  function renderSelectedMatchDetail() {
    const match = EXPERT_MATCHES.find((m) => m.id === state.s2.selectedMatchId) || EXPERT_MATCHES[0];
    const leagueBadge = $("#selected-match-league");
    const detailBox = $("#match-summary-detail");
    const techBox = $("#quick-tech-options");
    if (!detailBox || !techBox) return;

    if (leagueBadge) leagueBadge.textContent = match.league;

    const labels = match.metricLabels || ["Posesión (%)", "xG (Goles Esperados)", "Tiros al Arco", "Corners / Part."];
    const rows = [
      { label: labels[0], values: match.stats.possession },
      { label: labels[1], values: match.stats.xg },
      { label: labels[2], values: match.stats.shotsOnTarget },
      { label: labels[3], values: match.stats.corners }
    ];

    detailBox.innerHTML = `
      <div class="stat-summary-header">
        <div>
          <div class="stat-summary-teams">${match.home} vs ${match.away}</div>
          <span class="text-muted">${match.date}</span>
        </div>
      </div>
      <div class="stat-bar-group">
        ${rows.map((row) => {
          const sum = row.values[0] + row.values[1] || 1;
          const pctHome = (row.values[0] / sum) * 100;
          const pctAway = 100 - pctHome;
          return `
            <div class="stat-bar-row">
              <div class="stat-bar-labels">
                <span>${row.values[0]}</span>
                <span class="text-muted">${row.label}</span>
                <span>${row.values[1]}</span>
              </div>
              <div class="stat-bar-track" aria-hidden="true">
                <div class="stat-bar-home" style="width:${pctHome}%"></div>
                <div class="stat-bar-away" style="width:${pctAway}%"></div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    techBox.innerHTML = match.markets.map((mkt, idx) => {
      const ev = calcEV(mkt.odds, mkt.modelProb);
      const implied = (100 / mkt.odds).toFixed(1);
      return `
        <button type="button" class="tech-odd-btn" data-market-idx="${idx}">
          <span class="tech-odd-market">${mkt.label}</span>
          <div class="tech-odd-nums">
            <span class="odd-pill">${mkt.odds.toFixed(2)}</span>
            <span class="${ev >= 0 ? "ev-positive" : "ev-negative"}">EV ${ev >= 0 ? "+" : ""}${ev.toFixed(1)}%</span>
          </div>
          <span class="text-muted" style="font-size:0.75rem">Impl: ${implied}% · Mod: ${(mkt.modelProb * 100).toFixed(0)}%</span>
        </button>
      `;
    }).join("");

    $$(".tech-odd-btn", techBox).forEach((btn) => {
      btn.addEventListener("click", () => {
        const mkt = match.markets[Number(btn.dataset.marketIdx)];
        const stakeInput = Number($("#s2-quick-stake")?.value) || 50;
        openBetConfirmationModal({
          match: `${match.home} vs ${match.away}`,
          market: mkt.label,
          plainExplain: `Probabilidad estimada del modelo: ${(mkt.modelProb * 100).toFixed(0)}% · Valor Esperado (EV): ${calcEV(mkt.odds, mkt.modelProb).toFixed(1)}%.`,
          odds: mkt.odds,
          defaultStake: stakeInput,
          isBeginner: false
        });
      });
    });
  }

  function renderExpertAI() {
    const aiBox = $("#s2-ai-content");
    if (!aiBox) return;

    if (!state.s2.aiEnabled) {
      aiBox.innerHTML = `
        <div class="ai-disabled-banner">
          El detector de Value Bets está desactivado según tu preferencia. Puedes reactivarlo en cualquier momento desde <strong>Editar criterios / Desactivar IA</strong>.
        </div>
      `;
      return;
    }

    const candidates = [];
    EXPERT_MATCHES.forEach((match) => {
      match.markets.forEach((mkt) => {
        const ev = calcEV(mkt.odds, mkt.modelProb);
        const riskMatch = state.s2.riskProfile === "Todos" || mkt.risk === state.s2.riskProfile;
        if (ev >= state.s2.minEv && riskMatch) {
          candidates.push({
            match: `${match.home} vs ${match.away}`,
            league: match.league,
            market: mkt.label,
            odds: mkt.odds,
            prob: mkt.modelProb,
            ev,
            risk: mkt.risk
          });
        }
      });
    });

    candidates.sort((a, b) => b.ev - a.ev);
    const topPicks = candidates.slice(0, 3);

    if (!topPicks.length) {
      aiBox.innerHTML = `
        <div class="ai-disabled-banner">
          No hay mercados que superen tu filtro actual (EV mínimo ≥ +${state.s2.minEv}%, perfil: ${state.s2.riskProfile}). Reduce el umbral para ver más oportunidades.
        </div>
      `;
      return;
    }

    aiBox.innerHTML = `
      <div style="font-size:0.82rem; color:#A7F3D0;">
        Criterio activo: EV ≥ +${state.s2.minEv}% · Perfil de riesgo: ${state.s2.riskProfile}
      </div>
      ${topPicks.map((p, idx) => `
        <div class="value-bet-item">
          <div class="value-bet-info">
            <strong>${p.match} — ${p.market}</strong>
            <div class="value-bet-meta">
              Cuota ${p.odds.toFixed(2)} · Prob. Modelo ${(p.prob * 100).toFixed(0)}% · <span style="color:#6EE7B7;font-weight:800;">EV +${p.ev.toFixed(1)}%</span> · ${p.risk}
            </div>
          </div>
          <button type="button" class="btn btn-accent btn-sm js-take-valuebet" data-vb-idx="${idx}">
            Apostar
          </button>
        </div>
      `).join("")}
    `;

    $$(".js-take-valuebet", aiBox).forEach((btn) => {
      btn.addEventListener("click", () => {
        const pick = topPicks[Number(btn.dataset.vbIdx)];
        const stakeInput = Number($("#s2-quick-stake")?.value) || 50;
        openBetConfirmationModal({
          match: pick.match,
          market: pick.market,
          plainExplain: `Oportunidad detectada por IA Analítica con EV +${pick.ev.toFixed(1)}% y perfil ${pick.risk}.`,
          odds: pick.odds,
          defaultStake: stakeInput,
          isBeginner: false
        });
      });
    });
  }

  function renderHistory() {
    const container = $("#history-container");
    if (!container) return;

    const filter = state.s2.historyFilter;
    const query = state.s2.historySearch.trim().toLowerCase();

    // Sincronizar filtros visuales
    $$(".chip-filter").forEach((c) => {
      c.classList.toggle("active", c.dataset.historyFilter === filter);
    });
    const statusSelect = $("#history-status-select");
    if (statusSelect && statusSelect.value !== filter) {
      statusSelect.value = filter;
    }

    const rows = state.history.filter((item) => {
      const okStatus = filter === "Todas" || item.status === filter;
      const okQuery =
        !query ||
        item.match.toLowerCase().includes(query) ||
        item.market.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query);
      return okStatus && okQuery;
    });

    if (!rows.length) {
      container.innerHTML = `<p class="text-muted">No se encontraron apuestas con los filtros seleccionados.</p>`;
      return;
    }

    container.innerHTML = `
      <div class="history-table-wrap">
        <table class="history-table">
          <thead>
            <tr>
              <th>ID / Fecha</th>
              <th>Partido</th>
              <th>Mercado</th>
              <th>Cuota</th>
              <th>Monto</th>
              <th>Estado</th>
              <th>Retorno</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((b) => `
              <tr>
                <td><strong>${b.id}</strong><br><span class="text-muted" style="font-size:0.78rem">${b.date}</span></td>
                <td>${b.match}</td>
                <td>${b.market}</td>
                <td><strong>${b.odds.toFixed(2)}</strong></td>
                <td>${formatMoney(b.stake)}</td>
                <td>
                  <span class="status-badge status-${b.status}">${b.status}</span>
                  ${b.status === "Pendiente" ? `<br><button type="button" class="link-btn-sm js-settle-bet" data-bet-id="${b.id}">Simular resultado</button>` : ""}
                </td>
                <td><strong>${b.status === "Ganada" ? formatMoney(b.payout) : b.status === "Pendiente" ? `Est. ${formatMoney(b.stake * b.odds)}` : "$0"}</strong></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;

    $$(".js-settle-bet", container).forEach((btn) => {
      btn.addEventListener("click", () => settlePendingBet(btn.dataset.betId));
    });
  }

  function settlePendingBet(betId) {
    const bet = state.history.find((b) => b.id === betId && b.status === "Pendiente");
    if (!bet) return;
    const won = Math.random() >= 0.42;
    if (won) {
      bet.status = "Ganada";
      bet.payout = Number((bet.stake * bet.odds).toFixed(2));
      state.balance = Number((state.balance + bet.payout).toFixed(2));
      showToast(`¡Apuesta ${bet.id} ganada! Se acreditaron ${formatMoney(bet.payout)} a tu saldo.`);
    } else {
      bet.status = "Perdida";
      bet.payout = 0;
      showToast(`Apuesta ${bet.id} finalizada como perdida.`, "warning");
    }
    saveState();
    updateBalanceDisplays();
    renderScreen2();
  }

  function initScreen2Controls() {
    $$(".chip-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.s2.historyFilter = btn.dataset.historyFilter;
        saveState();
        renderHistory();
      });
    });

    $("#history-status-select")?.addEventListener("change", (e) => {
      state.s2.historyFilter = e.target.value;
      saveState();
      renderHistory();
    });

    $("#history-search")?.addEventListener("input", (e) => {
      state.s2.historySearch = e.target.value;
      renderHistory();
    });

    $$(".js-open-ai-s2").forEach((btn) => {
      btn.addEventListener("click", openAIS2Modal);
    });
  }

  /* ---------------------------------------------------------------
     5. PANTALLA 3 — TERCERA EDAD, GUÍA DE VOZ IA Y PROTECCIÓN
  ---------------------------------------------------------------- */
  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    $("#voice-speaker-anim")?.classList.remove("is-speaking");
  }

  function speakSenior(text) {
    const subtitleBox = $("#voice-subtitle-box");
    const speakerAnim = $("#voice-speaker-anim");

    if (subtitleBox) {
      subtitleBox.textContent = text;
    }

    if (!state.s3.aiEnabled || state.s3.muted) {
      stopSpeech();
      return;
    }

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "es-ES";
      utterance.rate = state.s3.voiceSpeed;
      utterance.pitch = 1;

      utterance.onstart = () => speakerAnim?.classList.add("is-speaking");
      utterance.onend = () => speakerAnim?.classList.remove("is-speaking");
      utterance.onerror = () => speakerAnim?.classList.remove("is-speaking");

      window.speechSynthesis.speak(utterance);
    }
  }

  function updateVoiceUI() {
    const isMuted = state.s3.muted || !state.s3.aiEnabled;
    const statusBadge = $("#voice-status-badge");
    const speakerAnim = $("#voice-speaker-anim");
    const fabMute = $("#fab-senior-mute");
    const fabText = $(".fab-mute-text");
    const summaryText = $("#s3-ai-summary-text");

    if (statusBadge) {
      statusBadge.textContent = !state.s3.aiEnabled
        ? "Asistente Desactivado"
        : state.s3.muted
          ? "Voz Silenciada"
          : "Voz Activa";
      statusBadge.classList.toggle("muted", isMuted);
    }

    if (speakerAnim) {
      speakerAnim.classList.toggle("is-muted", isMuted);
      if (isMuted) speakerAnim.classList.remove("is-speaking");
    }

    $$(".js-mute-label").forEach((el) => {
      el.textContent = isMuted ? "Activar Voz" : "Silenciar Voz";
    });

    if (fabMute) {
      fabMute.setAttribute("aria-pressed", String(isMuted));
      fabMute.hidden = state.activeScreen !== "screen-3" || !state.s3.aiEnabled;
    }

    if (fabText) {
      fabText.textContent = isMuted ? "VOZ OFF" : "VOZ ON";
    }

    if (summaryText) {
      summaryText.textContent = state.s3.aiEnabled
        ? `Asistente activo · Velocidad: ${state.s3.voiceSpeedLabel} · Nivel: ${state.s3.detailLevel} · Pausa de reflexión de 5s ${state.s3.reflectionPause ? "activada" : "desactivada"}.`
        : "Asistente de voz IA desactivado. Los subtítulos y límites de seguridad siguen protegiendo tu cuenta.";
    }
  }

  function initScreen3() {
    // Cargar datos de cuenta
    $("#acc-name").value = state.profile.name;
    $("#acc-email").value = state.profile.email;
    $("#acc-phone").value = state.profile.phone;
    $("#acc-family").value = state.profile.familyContact;
    $("#toggle-double-confirm").checked = state.safety.doubleConfirm;
    $("#toggle-high-warning").checked = state.safety.highAmountWarning;

    // Botones de ayuda contextual (?)
    $$(".senior-help-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const msg = btn.dataset.voiceHelp;
        if (msg) {
          speakSenior(msg);
          showToast("Leyendo ayuda en voz alta y subtítulos.");
        }
      });
    });

    // Botones de Silenciar / Activar Voz (Banner + Flotante)
    $$(".js-toggle-mute").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!state.s3.aiEnabled) {
          state.s3.aiEnabled = true;
          state.s3.muted = false;
        } else {
          state.s3.muted = !state.s3.muted;
        }
        saveState();
        updateVoiceUI();
        if (state.s3.muted) {
          stopSpeech();
          showToast("Guía de voz silenciada.", "warning");
        } else {
          speakSenior("La guía de voz está activa nuevamente. Toca cualquier botón con signo de pregunta si necesitas ayuda.");
        }
      });
    });

    // Guardar datos de cuenta
    $("#senior-account-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#acc-name").value.trim();
      const email = $("#acc-email").value.trim();
      const phone = $("#acc-phone").value.trim();
      const family = $("#acc-family").value.trim();
      const fb = $("#acc-form-feedback");

      if (!name || !email.includes("@") || !phone || !family) {
        fb.textContent = "Por favor, completa todos los campos con un correo válido antes de guardar.";
        fb.className = "senior-feedback error";
        speakSenior("Falta completar algún dato de tu cuenta. Revisa tu nombre, correo, teléfono y contacto familiar.");
        return;
      }

      state.profile = { name, email, phone, familyContact: family };
      saveState();
      fb.textContent = "✓ Tus datos personales y contacto familiar fueron guardados con seguridad.";
      fb.className = "senior-feedback ok";
      speakSenior("Excelente. Tus datos personales y tu contacto familiar de confianza quedaron guardados.");
      showToast("Datos de cuenta actualizados.");
    });

    // Switches de advertencias
    $("#toggle-double-confirm")?.addEventListener("change", (e) => {
      state.safety.doubleConfirm = e.target.checked;
      saveState();
      speakSenior(
        e.target.checked
          ? "Activaste la doble confirmación obligatoria antes de apostar."
          : "Desactivaste la doble confirmación obligatoria."
      );
    });

    $("#toggle-high-warning")?.addEventListener("change", (e) => {
      state.safety.highAmountWarning = e.target.checked;
      saveState();
      speakSenior(
        e.target.checked
          ? "Activaste el aviso amarillo cuando una apuesta sea de monto elevado."
          : "Desactivaste el aviso por monto elevado."
      );
    });

    // Presets de depósito en Pantalla 3
    $$(".js-senior-preset").forEach((btn) => {
      btn.addEventListener("click", () => {
        const amt = Number(btn.dataset.amount);
        $("#s3-deposit-input").value = amt;
        speakSenior(`Seleccionaste ${amt} dólares. Si estás seguro, presiona el botón verde Depositar ahora.`);
      });
    });

    // Ejecutar depósito desde Pantalla 3
    $("#btn-senior-deposit")?.addEventListener("click", () => {
      const amount = Number($("#s3-deposit-input").value);
      const fb = $("#s3-deposit-feedback");
      const result = processDeposit(amount);
      fb.textContent = result.message;
      fb.className = `senior-feedback ${result.ok ? "ok" : "error"}`;
      speakSenior(result.message);
    });

    // Steppers de Límites de Protección
    $("#btn-daily-dec")?.addEventListener("click", () => adjustLimit("dailyDeposit", -50, 50, 2000));
    $("#btn-daily-inc")?.addEventListener("click", () => adjustLimit("dailyDeposit", 50, 50, 2000));
    $("#btn-maxbet-dec")?.addEventListener("click", () => adjustLimit("maxBet", -10, 10, 500));
    $("#btn-maxbet-inc")?.addEventListener("click", () => adjustLimit("maxBet", 10, 10, 500));

    // Probar advertencia de seguridad
    $("#btn-test-safety")?.addEventListener("click", () => {
      const sampleAmount = Math.max(10, Math.round(state.limits.maxBet * 0.75));
      openBetConfirmationModal({
        match: "Partido de Prueba (Simulación Segura)",
        market: "Demostración de Advertencia de Seguridad",
        plainExplain: "Esto es solo una prueba. No se descontará dinero real de tu saldo.",
        odds: 1.5,
        defaultStake: sampleAmount,
        isBeginner: true,
        isDryRun: true
      });
      speakSenior("Estás viendo una prueba de la advertencia de seguridad. Aquí puedes practicar sin gastar dinero real.");
    });

    $$(".js-open-ai-s3").forEach((btn) => {
      btn.addEventListener("click", openAIS3Modal);
    });

    updateVoiceUI();
  }

  function adjustLimit(key, delta, min, max) {
    state.limits[key] = Math.min(max, Math.max(min, state.limits[key] + delta));
    saveState();
    updateBalanceDisplays();
    const label = key === "dailyDeposit" ? "límite diario de depósito" : "límite máximo por apuesta";
    const msg = `Tu ${label} ahora es de ${formatMoney(state.limits[key])}.`;
    speakSenior(msg);
    showToast(msg);
  }

  /* ---------------------------------------------------------------
     6. DEPÓSITOS Y APUESTAS CON VALIDACIÓN DE SEGURIDAD GLOBAL
  ---------------------------------------------------------------- */
  function processDeposit(amount) {
    if (!Number.isFinite(amount) || amount < 5) {
      return { ok: false, message: "Ingresa un monto válido de al menos $5." };
    }
    const remaining = state.limits.dailyDeposit - state.depositedToday;
    if (amount > remaining) {
      return {
        ok: false,
        message: `Depósito bloqueado por tu Límite Diario (${formatMoney(state.limits.dailyDeposit)}). Hoy te quedan disponibles ${formatMoney(Math.max(0, remaining))}.`
      };
    }

    state.balance = Number((state.balance + amount).toFixed(2));
    state.depositedToday = Number((state.depositedToday + amount).toFixed(2));
    saveState();
    updateBalanceDisplays();
    showToast(`Depósito exitoso de ${formatMoney(amount)}. Nuevo saldo: ${formatMoney(state.balance)}.`);
    return {
      ok: true,
      message: `✓ Se agregaron ${formatMoney(amount)} a tu cuenta. Tu nuevo saldo es ${formatMoney(state.balance)}.`
    };
  }

  /* ---------------------------------------------------------------
     7. SISTEMA DE MODALES ACCESIBLES
  ---------------------------------------------------------------- */
  function openModal(title, htmlContent, onMount) {
    const backdrop = $("#modal-backdrop");
    const titleEl = $("#modal-title");
    const bodyEl = $("#modal-body");
    if (!backdrop || !titleEl || !bodyEl) return;

    clearInterval(reflectionTimerId);
    titleEl.textContent = title;
    bodyEl.innerHTML = htmlContent;
    backdrop.hidden = false;

    if (typeof onMount === "function") onMount(bodyEl);
    $("#modal-close-btn")?.focus();
  }

  function closeModal() {
    clearInterval(reflectionTimerId);
    const backdrop = $("#modal-backdrop");
    if (backdrop) backdrop.hidden = true;
  }

  function initModalEvents() {
    $("#modal-close-btn")?.addEventListener("click", closeModal);
    $("#modal-backdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "modal-backdrop") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("#modal-backdrop").hidden) closeModal();
    });
  }

  function openDepositModal() {
    const remaining = Math.max(0, state.limits.dailyDeposit - state.depositedToday);
    openModal(
      "Depositar Saldo Seguro",
      `
        <div class="modal-alert info">
          Saldo actual: <strong>${formatMoney(state.balance)}</strong> · Disponible dentro de tu límite diario hoy: <strong>${formatMoney(remaining)}</strong>
        </div>
        <div class="senior-preset-grid">
          <button type="button" class="btn btn-navy js-modal-preset" data-amt="20">+$20</button>
          <button type="button" class="btn btn-navy js-modal-preset" data-amt="50">+$50</button>
          <button type="button" class="btn btn-navy js-modal-preset" data-amt="100">+$100</button>
        </div>
        <div class="modal-form-group">
          <label for="modal-deposit-amount">Monto a depositar ($):</label>
          <input type="number" id="modal-deposit-amount" min="5" step="5" value="${Math.min(50, remaining || 20)}">
        </div>
        <div id="modal-deposit-error" class="senior-feedback error"></div>
        <div class="modal-actions">
          <button type="button" class="btn btn-outline-navy" id="modal-cancel-dep">Cancelar</button>
          <button type="button" class="btn btn-accent" id="modal-confirm-dep">Confirmar depósito</button>
        </div>
      `,
      (root) => {
        $$(".js-modal-preset", root).forEach((b) => {
          b.addEventListener("click", () => {
            $("#modal-deposit-amount", root).value = b.dataset.amt;
          });
        });
        $("#modal-cancel-dep", root).addEventListener("click", closeModal);
        $("#modal-confirm-dep", root).addEventListener("click", () => {
          const amt = Number($("#modal-deposit-amount", root).value);
          const res = processDeposit(amt);
          if (res.ok) {
            closeModal();
          } else {
            $("#modal-deposit-error", root).textContent = res.message;
          }
        });
      }
    );
  }

  function openQuickProfileModal() {
    openModal(
      "Resumen Rápido de Cuenta y Límites",
      `
        <div class="modal-alert info">
          <strong>${state.profile.name}</strong><br>
          ${state.profile.email}<br>
          Contacto familiar: ${state.profile.familyContact}
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
          <div class="kpi-card">
            <span class="kpi-label">Saldo Disponible</span>
            <strong class="kpi-value">${formatMoney(state.balance)}</strong>
          </div>
          <div class="kpi-card">
            <span class="kpi-label">Límite Máx. Apuesta</span>
            <strong class="kpi-value">${formatMoney(state.limits.maxBet)}</strong>
          </div>
          <div class="kpi-card">
            <span class="kpi-label">Límite Depósito Diario</span>
            <strong class="kpi-value">${formatMoney(state.limits.dailyDeposit)}</strong>
          </div>
          <div class="kpi-card">
            <span class="kpi-label">Doble Confirmación</span>
            <strong class="kpi-value">${state.safety.doubleConfirm ? "Activa" : "Inactiva"}</strong>
          </div>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-outline-navy" id="qp-close">Cerrar</button>
          <button type="button" class="btn btn-accent" id="qp-go-s3">Ir a Perfil y Seguridad</button>
        </div>
      `,
      (root) => {
        $("#qp-close", root).addEventListener("click", closeModal);
        $("#qp-go-s3", root).addEventListener("click", () => {
          closeModal();
          switchScreen("screen-3");
        });
      }
    );
  }

  function openBetConfirmationModal({ match, market, plainExplain, odds, defaultStake = 20, isBeginner = true, isDryRun = false }) {
    const initialStake = Math.min(defaultStake, state.limits.maxBet);
    const usePause = state.s3.reflectionPause && (state.activeScreen === "screen-3" || isDryRun);

    openModal(
      isDryRun ? "Prueba de Advertencia de Seguridad" : "Confirmar Apuesta",
      `
        <div class="modal-alert info">
          <strong>${match}</strong><br>
          Selección: <strong>${market}</strong> · Cuota: <strong>${odds.toFixed(2)}</strong><br>
          <span style="font-weight:400">${plainExplain}</span>
        </div>

        <div class="modal-form-group">
          <label for="bet-stake-input">¿Cuánto deseas apostar? (Máximo permitido: ${formatMoney(state.limits.maxBet)})</label>
          <input type="number" id="bet-stake-input" min="5" max="${state.limits.maxBet}" step="5" value="${initialStake}">
        </div>

        <div id="bet-payout-preview" style="font-weight:800; color:var(--navy-900);"></div>
        <div id="bet-warning-box"></div>

        ${state.safety.doubleConfirm ? `
          <label class="modal-checkbox-row" for="bet-double-check">
            <input type="checkbox" id="bet-double-check">
            <span><strong>Confirmación de seguridad:</strong> Entiendo el monto que estoy jugando y deseo confirmar esta apuesta responsablemente.</span>
          </label>
        ` : ""}

        <div class="modal-actions">
          <button type="button" class="btn btn-outline-navy" id="bet-cancel-btn">Cancelar</button>
          <button type="button" class="btn btn-accent" id="bet-confirm-btn">${isDryRun ? "Finalizar prueba segura" : "Confirmar apuesta"}</button>
        </div>
      `,
      (root) => {
        const stakeInput = $("#bet-stake-input", root);
        const payoutBox = $("#bet-payout-preview", root);
        const warningBox = $("#bet-warning-box", root);
        const doubleCheck = $("#bet-double-check", root);
        const confirmBtn = $("#bet-confirm-btn", root);
        let pauseRemaining = usePause ? 5 : 0;

        function evaluateBet() {
          const stake = Number(stakeInput.value) || 0;
          const potential = stake * odds;
          payoutBox.textContent = isBeginner
            ? `Si aciertas, recibirás ${formatMoney(potential)} (ganancia neta: ${formatMoney(Math.max(0, potential - stake))}).`
            : `Retorno potencial: ${formatMoney(potential)} · Beneficio neto: ${formatMoney(Math.max(0, potential - stake))}`;

          let blocked = false;
          let alertsHtml = "";

          if (stake < 5) {
            blocked = true;
            alertsHtml += `<div class="modal-alert danger">El monto mínimo por apuesta es $5.</div>`;
          } else if (stake > state.limits.maxBet) {
            blocked = true;
            alertsHtml += `<div class="modal-alert danger">Superaste tu Límite Máximo por Apuesta (${formatMoney(state.limits.maxBet)}). Reduce el monto para continuar.</div>`;
          } else if (!isDryRun && stake > state.balance) {
            blocked = true;
            alertsHtml += `<div class="modal-alert danger">No tienes saldo suficiente (${formatMoney(state.balance)} disponibles).</div>`;
          }

          if (!blocked && state.safety.highAmountWarning && stake > state.limits.maxBet * 0.5) {
            alertsHtml += `<div class="modal-alert warning">⚠️ Aviso de monto elevado: estás apostando más de la mitad de tu límite máximo (${formatMoney(state.limits.maxBet)}). Revisa con calma antes de aceptar.</div>`;
          }

          warningBox.innerHTML = alertsHtml;

          const checkedOk = !doubleCheck || doubleCheck.checked;
          confirmBtn.disabled = blocked || !checkedOk || pauseRemaining > 0;
          if (pauseRemaining > 0) {
            confirmBtn.textContent = `Pausa de reflexión (${pauseRemaining}s)...`;
          } else {
            confirmBtn.textContent = isDryRun ? "Finalizar prueba segura" : "Confirmar apuesta";
          }
        }

        if (pauseRemaining > 0) {
          reflectionTimerId = setInterval(() => {
            pauseRemaining -= 1;
            if (pauseRemaining <= 0) {
              clearInterval(reflectionTimerId);
            }
            evaluateBet();
          }, 1000);
        }

        stakeInput.addEventListener("input", evaluateBet);
        doubleCheck?.addEventListener("change", evaluateBet);
        $("#bet-cancel-btn", root).addEventListener("click", closeModal);

        confirmBtn.addEventListener("click", () => {
          const stake = Number(stakeInput.value);
          if (isDryRun) {
            closeModal();
            showToast("Prueba completada. No se descontó saldo de tu cuenta.");
            speakSenior("Muy bien. Completaste la prueba de seguridad sin gastar dinero.");
            return;
          }

          state.balance = Number((state.balance - stake).toFixed(2));
          const nextNum = 1045 + state.history.length;
          const today = new Date().toLocaleDateString("es-PE");
          state.history.unshift({
            id: `BET-${nextNum}`,
            date: today,
            match,
            market,
            odds,
            stake,
            status: "Pendiente",
            payout: 0
          });
          saveState();
          updateBalanceDisplays();
          renderScreen2();
          closeModal();
          showToast(`Apuesta registrada por ${formatMoney(stake)} en ${match}.`);
        });

        evaluateBet();
      }
    );
  }

  /* ---------------------------------------------------------------
     MODALES DE CONFIGURACIÓN DE IA (PANTALLAS 1, 2 y 3)
  ---------------------------------------------------------------- */
  function openAIS1Modal() {
    openModal(
      "Configurar Chat Bot IA (Principiantes)",
      `
        <label class="modal-checkbox-row" for="ais1-enabled">
          <input type="checkbox" id="ais1-enabled" ${state.s1.aiEnabled ? "checked" : ""}>
          <span><strong>Activar asistente Chat Bot IA</strong> (desmarca si prefieres navegar sin ayuda de IA).</span>
        </label>
        <div class="modal-form-group">
          <label for="ais1-mode">Nivel de explicación del Chat Bot:</label>
          <select id="ais1-mode">
            <option value="Súper básico" ${state.s1.aiMode === "Súper básico" ? "selected" : ""}>Súper básico (sin jerga técnica)</option>
            <option value="Intermedio" ${state.s1.aiMode === "Intermedio" ? "selected" : ""}>Intermedio (incluye probabilidades)</option>
          </select>
        </div>
        <label class="modal-checkbox-row" for="ais1-risk">
          <input type="checkbox" id="ais1-risk" ${state.s1.showRiskTags ? "checked" : ""}>
          <span>Mostrar etiquetas de nivel de riesgo (Bajo / Medio / Alto) en las tarjetas.</span>
        </label>
        <div class="modal-actions">
          <button type="button" class="btn btn-outline-navy" id="ais1-cancel">Cancelar</button>
          <button type="button" class="btn btn-accent" id="ais1-save">Guardar criterios</button>
        </div>
      `,
      (root) => {
        $("#ais1-cancel", root).addEventListener("click", closeModal);
        $("#ais1-save", root).addEventListener("click", () => {
          state.s1.aiEnabled = $("#ais1-enabled", root).checked;
          state.s1.aiMode = $("#ais1-mode", root).value;
          state.s1.showRiskTags = $("#ais1-risk", root).checked;
          saveState();
          renderScreen1();
          closeModal();
          showToast(state.s1.aiEnabled ? "Criterios del Chat Bot IA actualizados." : "Chat Bot IA desactivado.");
        });
      }
    );
  }

  function openAIS2Modal() {
    openModal(
      "Criterios de IA Analítica — Value Bets",
      `
        <label class="modal-checkbox-row" for="ais2-enabled">
          <input type="checkbox" id="ais2-enabled" ${state.s2.aiEnabled ? "checked" : ""}>
          <span><strong>Activar Detector de Value Bets IA</strong></span>
        </label>
        <div class="modal-form-group">
          <label for="ais2-ev">Valor Esperado (EV) mínimo requerido (%):</label>
          <input type="number" id="ais2-ev" min="0" max="20" step="1" value="${state.s2.minEv}">
        </div>
        <div class="modal-form-group">
          <label for="ais2-risk">Perfil de riesgo de mercados sugeridos:</label>
          <select id="ais2-risk">
            <option value="Todos" ${state.s2.riskProfile === "Todos" ? "selected" : ""}>Todos los perfiles</option>
            <option value="Conservador" ${state.s2.riskProfile === "Conservador" ? "selected" : ""}>Conservador</option>
            <option value="Moderado" ${state.s2.riskProfile === "Moderado" ? "selected" : ""}>Moderado</option>
            <option value="Agresivo" ${state.s2.riskProfile === "Agresivo" ? "selected" : ""}>Agresivo</option>
          </select>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-outline-navy" id="ais2-cancel">Cancelar</button>
          <button type="button" class="btn btn-accent" id="ais2-save">Aplicar criterios</button>
        </div>
      `,
      (root) => {
        $("#ais2-cancel", root).addEventListener("click", closeModal);
        $("#ais2-save", root).addEventListener("click", () => {
          state.s2.aiEnabled = $("#ais2-enabled", root).checked;
          state.s2.minEv = Math.max(0, Number($("#ais2-ev", root).value) || 0);
          state.s2.riskProfile = $("#ais2-risk", root).value;
          saveState();
          renderExpertAI();
          closeModal();
          showToast(state.s2.aiEnabled ? "Criterios de IA Analítica guardados." : "IA Analítica desactivada.");
        });
      }
    );
  }

  function openAIS3Modal() {
    openModal(
      "Control de Asistente de Voz y Protección IA",
      `
        <label class="modal-checkbox-row" for="ais3-enabled">
          <input type="checkbox" id="ais3-enabled" ${state.s3.aiEnabled ? "checked" : ""}>
          <span><strong>Activar Guía de Voz IA Paso a Paso</strong></span>
        </label>
        <div class="modal-form-group">
          <label for="ais3-speed">Velocidad de lectura de la voz:</label>
          <select id="ais3-speed">
            <option value="0.78|Muy lenta" ${state.s3.voiceSpeedLabel === "Muy lenta" ? "selected" : ""}>Muy lenta (recomendada)</option>
            <option value="0.9|Lenta" ${state.s3.voiceSpeedLabel === "Lenta" ? "selected" : ""}>Lenta</option>
            <option value="1|Normal" ${state.s3.voiceSpeedLabel === "Normal" ? "selected" : ""}>Normal</option>
          </select>
        </div>
        <div class="modal-form-group">
          <label for="ais3-level">Nivel de detalle en las indicaciones:</label>
          <select id="ais3-level">
            <option value="Paso a paso" ${state.s3.detailLevel === "Paso a paso" ? "selected" : ""}>Paso a paso</option>
            <option value="Resumido" ${state.s3.detailLevel === "Resumido" ? "selected" : ""}>Resumido</option>
          </select>
        </div>
        <label class="modal-checkbox-row" for="ais3-pause">
          <input type="checkbox" id="ais3-pause" ${state.s3.reflectionPause ? "checked" : ""}>
          <span><strong>Pausa de reflexión de 5 segundos</strong> antes de permitir confirmar una apuesta desde modo protegido.</span>
        </label>
        <div class="modal-actions">
          <button type="button" class="btn btn-outline-navy" id="ais3-cancel">Cancelar</button>
          <button type="button" class="btn btn-accent" id="ais3-save">Guardar preferencias</button>
        </div>
      `,
      (root) => {
        $("#ais3-cancel", root).addEventListener("click", closeModal);
        $("#ais3-save", root).addEventListener("click", () => {
          state.s3.aiEnabled = $("#ais3-enabled", root).checked;
          const [speedVal, speedLabel] = $("#ais3-speed", root).value.split("|");
          state.s3.voiceSpeed = Number(speedVal);
          state.s3.voiceSpeedLabel = speedLabel;
          state.s3.detailLevel = $("#ais3-level", root).value;
          state.s3.reflectionPause = $("#ais3-pause", root).checked;
          if (!state.s3.aiEnabled) stopSpeech();
          saveState();
          updateVoiceUI();
          closeModal();
          showToast("Preferencias de voz y protección actualizadas.");
        });
      }
    );
  }

  /* ---------------------------------------------------------------
     INICIALIZACIÓN DE LA APLICACIÓN
  ---------------------------------------------------------------- */
  function init() {
    initAccessibilityBar();
    initNavigation();
    initModalEvents();
    initChatBot();
    initScreen2Controls();
    initScreen3();

    updateBalanceDisplays();
    renderScreen1();
    renderScreen2();
    switchScreen(state.activeScreen || "screen-1");
  }

  document.addEventListener("DOMContentLoaded", init);
})();