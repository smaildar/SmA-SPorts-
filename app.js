const TRANSLATIONS = {
  ar: {
    langCode: "AR",
    subtitle: "نتائج وترتيب المباريات",
    yesterday: "البارح",
    todayLive: "اليوم • مباشر",
    tomorrow: "غداً",
    allLeagues: "الكل",
    liveOnly: "مباشر الآن",
    leagueCL: "دوري أبطال أوروبا",
    leaguePL: "الدوري الإنجليزي",
    leaguePD: "الدوري الإسباني",
    leagueSA: "الدوري الإيطالي",
    leagueBL1: "الدوري الألماني",
    standingsTitle: "جدول الترتيب",
    settingsTitle: "إعدادات البيانات (API)",
    apiHint: "يتم جلب المباريات مباشرة من TheSportsDB مع تخزين مؤقت تلقائي.",
    apiPlaceholder: "مفتاح اختياري (الافتراضي: 1)...",
    saveKey: "حفظ المفتاح",
    keySaved: "تم حفظ المفتاح بنجاح.",
    keyCleared: "تمت إعادة الضبط إلى المفتاح المجاني الافتراضي.",
    loadingMatches: "جاري تحميل المباريات...",
    loadingStandings: "جاري تحميل الترتيب...",
    noMatches: "لا توجد مباريات مطابقة لهذا الاختيار.",
    live: "مباشر",
    scheduled: "مجدولة",
    finished: "انتهت",
    pos: "#",
    team: "الفريق",
    played: "لعب",
    gd: "+/-",
    pts: "نقاط",
    navMatches: "المباريات",
    navStandings: "الترتيب",
    navSettings: "الإعدادات",
    adPlaceholder: "مساحة إعلانية • SmA-SPorts",
    venue: "الملعب",
    status: "الحالة",
    competition: "البطولة"
  },
  fr: {
    langCode: "FR",
    subtitle: "Scores en direct & classements",
    yesterday: "Hier",
    todayLive: "Aujourd'hui • LIVE",
    tomorrow: "Demain",
    allLeagues: "Tous",
    liveOnly: "EN DIRECT",
    leagueCL: "Ligue des Champions",
    leaguePL: "Premier League",
    leaguePD: "La Liga",
    leagueSA: "Serie A",
    leagueBL1: "Bundesliga",
    standingsTitle: "Classement",
    settingsTitle: "Paramètres API",
    apiHint: "Les matchs sont chargés via TheSportsDB avec mise en cache automatique.",
    apiPlaceholder: "Clé optionnelle (par défaut : 1)...",
    saveKey: "Enregistrer la clé",
    keySaved: "Clé API enregistrée.",
    keyCleared: "Clé réinitialisée sur la clé gratuite par défaut.",
    loadingMatches: "Chargement des matchs...",
    loadingStandings: "Chargement du classement...",
    noMatches: "Aucun match trouvé pour ce filtre.",
    live: "EN DIRECT",
    scheduled: "À venir",
    finished: "Terminé",
    pos: "#",
    team: "Équipe",
    played: "J",
    gd: "DB",
    pts: "Pts",
    navMatches: "Matchs",
    navStandings: "Classement",
    navSettings: "Paramètres",
    adPlaceholder: "Espace publicitaire • SmA-SPorts",
    venue: "Stade",
    status: "Statut",
    competition: "Compétition"
  },
  en: {
    langCode: "EN",
    subtitle: "Live Scores & Standings",
    yesterday: "Yesterday",
    todayLive: "Today • LIVE",
    tomorrow: "Tomorrow",
    allLeagues: "All",
    liveOnly: "LIVE NOW",
    leagueCL: "Champions League",
    leaguePL: "Premier League",
    leaguePD: "La Liga",
    leagueSA: "Serie A",
    leagueBL1: "Bundesliga",
    standingsTitle: "Standings",
    settingsTitle: "API & App Settings",
    apiHint: "Matches are fetched from TheSportsDB with automatic caching.",
    apiPlaceholder: "Optional key (default: 1)...",
    saveKey: "Save API Key",
    keySaved: "API key saved successfully.",
    keyCleared: "Reset to default free key.",
    loadingMatches: "Loading matches...",
    loadingStandings: "Loading standings...",
    noMatches: "No matches found for this selection.",
    live: "LIVE",
    scheduled: "Upcoming",
    finished: "FT",
    pos: "#",
    team: "Team",
    played: "P",
    gd: "GD",
    pts: "PTS",
    navMatches: "Matches",
    navStandings: "Standings",
    navSettings: "Settings",
    adPlaceholder: "Ad Slot • SmA-SPorts",
    venue: "Venue",
    status: "Status",
    competition: "Competition"
  }
};

const SAMPLE_MATCHES = [
  {
    id: 101,
    league: "CL",
    leagueNameKey: "leagueCL",
    home: "Real Madrid",
    away: "Arsenal",
    homeLogo: "https://crests.football-data.org/86.png",
    awayLogo: "https://crests.football-data.org/57.png",
    homeScore: 2,
    awayScore: 1,
    state: "live",
    minute: "68'",
    venue: "Santiago Bernabéu"
  },
  {
    id: 102,
    league: "PL",
    leagueNameKey: "leaguePL",
    home: "Liverpool",
    away: "Manchester City",
    homeLogo: "https://crests.football-data.org/64.png",
    awayLogo: "https://crests.football-data.org/65.png",
    homeScore: 0,
    awayScore: 0,
    state: "scheduled",
    time: "20:00",
    venue: "Anfield"
  },
  {
    id: 103,
    league: "PD",
    leagueNameKey: "leaguePD",
    home: "Barcelona",
    away: "Atletico Madrid",
    homeLogo: "https://crests.football-data.org/81.png",
    awayLogo: "https://crests.football-data.org/78.png",
    homeScore: 3,
    awayScore: 1,
    state: "finished",
    venue: "Estadi Olímpic"
  }
];

const SAMPLE_STANDINGS = {
  PL: [
    { pos: 1, team: "Liverpool", played: 15, gd: 22, pts: 38 },
    { pos: 2, team: "Arsenal", played: 15, gd: 17, pts: 33 },
    { pos: 3, team: "Chelsea", played: 15, gd: 14, pts: 31 },
    { pos: 4, team: "Manchester City", played: 15, gd: 11, pts: 28 }
  ],
  PD: [
    { pos: 1, team: "Barcelona", played: 16, gd: 26, pts: 40 },
    { pos: 2, team: "Real Madrid", played: 15, gd: 21, pts: 36 },
    { pos: 3, team: "Atletico Madrid", played: 16, gd: 15, pts: 34 }
  ],
  SA: [
    { pos: 1, team: "Inter", played: 15, gd: 20, pts: 34 },
    { pos: 2, team: "Napoli", played: 15, gd: 16, pts: 32 }
  ],
  BL1: [
    { pos: 1, team: "Bayern Munich", played: 14, gd: 25, pts: 36 },
    { pos: 2, team: "Bayer Leverkusen", played: 14, gd: 13, pts: 29 }
  ]
};

function detectInitialLang() {
  const saved = localStorage.getItem("sma_lang");
  if (saved && TRANSLATIONS[saved]) return saved;
  const deviceLang = (navigator.language || "en").toLowerCase();
  if (deviceLang.startsWith("ar")) return "ar";
  if (deviceLang.startsWith("fr")) return "fr";
  return "en";
}

let state = {
  lang: detectInitialLang(),
  dateOffset: 0,
  league: "ALL",
  onlyFavs: false,
  favorites: JSON.parse(localStorage.getItem("sma_favs") || "[]"),
  apiKey: localStorage.getItem("sma_api_key") || "1"
};

function t(key) {
  return TRANSLATIONS[state.lang][key] || TRANSLATIONS.en[key] || key;
}

function applyLanguage() {
  const isArabic = state.lang === "ar";
  document.documentElement.lang = state.lang;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.body.style.fontFamily = isArabic ? "'Cairo', sans-serif" : "'Inter', sans-serif";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });

  const apiInput = document.getElementById("apiKeyInput");
  if (apiInput) apiInput.placeholder = t("apiPlaceholder");

  const langBtn = document.getElementById("langBtn");
  if (langBtn) langBtn.textContent = t("langCode");

  renderMatches(false);
  renderStandings();
}

function getDateString(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split("T")[0];
}

function mapLeagueCode(leagueName = "") {
  const s = leagueName.toLowerCase();
  if (s.includes("champions league")) return { code: "CL", key: "leagueCL" };
  if (s.includes("premier league")) return { code: "PL", key: "leaguePL" };
  if (s.includes("la liga") || s.includes("primera division")) return { code: "PD", key: "leaguePD" };
  if (s.includes("serie a")) return { code: "SA", key: "leagueSA" };
  if (s.includes("bundesliga")) return { code: "BL1", key: "leagueBL1" };
  return null;
}

function mapSportsDbEvents(events = []) {
  return events
    .filter((ev) => (ev.strSport || "").toLowerCase() === "soccer")
    .map((ev) => {
      const leagueInfo = mapLeagueCode(ev.strLeague || "");
      if (!leagueInfo) return null;

      const hasHomeScore = ev.intHomeScore !== null && ev.intHomeScore !== undefined && ev.intHomeScore !== "";
      const hasAwayScore = ev.intAwayScore !== null && ev.intAwayScore !== undefined && ev.intAwayScore !== "";
      const statusText = (ev.strStatus || "").toLowerCase();

      let matchState = "scheduled";
      if (statusText.includes("ft") || statusText.includes("finished") || statusText.includes("aet") || statusText.includes("pen")) {
        matchState = "finished";
      } else if (statusText.includes("live") || statusText.includes("1h") || statusText.includes("2h") || statusText.includes("ht") || statusText.includes("progress")) {
        matchState = "live";
      } else if (hasHomeScore && hasAwayScore) {
        matchState = "finished";
      }

      const rawTime = (ev.strTime || "20:00:00").slice(0, 5);

      return {
        id: Number(ev.idEvent) || Math.floor(Math.random() * 900000 + 100000),
        league: leagueInfo.code,
        leagueNameKey: leagueInfo.key,
        home: ev.strHomeTeam || "Home",
        away: ev.strAwayTeam || "Away",
        homeLogo: ev.strHomeTeamBadge || "",
        awayLogo: ev.strAwayTeamBadge || "",
        homeScore: hasHomeScore ? Number(ev.intHomeScore) : 0,
        awayScore: hasAwayScore ? Number(ev.intAwayScore) : 0,
        state: matchState,
        minute: matchState === "live" ? (ev.strProgress || ev.strStatus || t("live")) : undefined,
        time: rawTime,
        venue: ev.strVenue || "Stadium"
      };
    })
    .filter(Boolean);
}

async function fetchRealMatchesIfConfigured(forceRefresh = false) {
  const key = (state.apiKey || "1").trim() || "1";
  const dateStr = getDateString(state.dateOffset);
  const cacheKey = `sma_cache_tsdb_${dateStr}_${key}`;

  if (forceRefresh) {
    localStorage.removeItem(cacheKey);
  }

  const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
  const now = Date.now();

  if (!forceRefresh && cached && now - cached.timestamp < 90000) {
    return { source: "live", matches: cached.data };
  }

  try {
    const url = `https://www.thesportsdb.com/api/v1/json/${encodeURIComponent(key)}/eventsday.php?d=${dateStr}&s=Soccer`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const json = await res.json();
    const mapped = mapSportsDbEvents(json.events || []);
    localStorage.setItem(cacheKey, JSON.stringify({ timestamp: now, data: mapped }));
    return { source: "live", matches: mapped };
  } catch {
    return { source: "sample", matches: SAMPLE_MATCHES };
  }
}

async function renderMatches(forceRefresh = false) {
  const container = document.getElementById("matchesList");
  if (!container) return;
  container.innerHTML = `<div class="loading-box">${t("loadingMatches")}</div>`;

  const result = await fetchRealMatchesIfConfigured(forceRefresh);
  let list = result.matches || [];

  if (state.league === "LIVE") {
    list = list.filter((m) => m.state === "live");
  } else if (state.league !== "ALL") {
    list = list.filter((m) => m.league === state.league);
  }

  if (state.onlyFavs) {
    list = list.filter((m) => state.favorites.includes(m.id));
  }

  if (list.length === 0) {
    container.innerHTML = `<div class="loading-box">${t("noMatches")}</div>`;
    return;
  }

  const grouped = list.reduce((acc, item) => {
    if (!acc[item.league]) acc[item.league] = [];
    acc[item.league].push(item);
    return acc;
  }, {});

  container.innerHTML = Object.entries(grouped)
    .map(([leagueCode, matches]) => {
      const rows = matches
        .map((m) => {
          const isFav = state.favorites.includes(m.id);
          const scoreOrTime =
            m.state === "scheduled"
              ? `<span class="score-text">${m.time || "--:--"}</span><span class="status-normal">${t("scheduled")}</span>`
              : `<span class="score-text">${m.homeScore} - ${m.awayScore}</span><span class="${m.state === "live" ? "status-live" : "status-normal"}">${m.state === "live" ? (m.minute || t("live")) : t("finished")}</span>`;

          return `
            <div class="match-row" data-match-id="${m.id}">
              <div class="team-box">
                ${m.homeLogo ? `<img src="${m.homeLogo}" class="team-logo" alt="${m.home}" />` : ""}
                <span class="team-name">${m.home}</span>
              </div>
              <div class="score-box">${scoreOrTime}</div>
              <div class="team-box away">
                <span class="team-name">${m.away}</span>
                ${m.awayLogo ? `<img src="${m.awayLogo}" class="team-logo" alt="${m.away}" />` : ""}
              </div>
              <button class="fav-star ${isFav ? "active" : ""}" data-fav-id="${m.id}" aria-label="Favorite">★</button>
            </div>
          `;
        })
        .join("");

      return `
        <div class="league-group">
          <div class="league-banner">
            <span>${t(matches[0].leagueNameKey)}</span>
            <span>${matches.length}</span>
          </div>
          ${rows}
        </div>
      `;
    })
    .join("");

  container.querySelectorAll("[data-fav-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = Number(btn.getAttribute("data-fav-id"));
      if (state.favorites.includes(id)) {
        state.favorites = state.favorites.filter((x) => x !== id);
      } else {
        state.favorites.push(id);
      }
      localStorage.setItem("sma_favs", JSON.stringify(state.favorites));
      renderMatches(false);
    });
  });

  container.querySelectorAll("[data-match-id]").forEach((row) => {
    row.addEventListener("click", () => {
      const id = Number(row.getAttribute("data-match-id"));
      const match = list.find((m) => m.id === id);
      if (match) openMatchModal(match);
    });
  });
}

function openMatchModal(match) {
  const modal = document.getElementById("matchModal");
  const leagueEl = document.getElementById("modalLeague");
  const bodyEl = document.getElementById("modalBody");
  if (!modal || !leagueEl || !bodyEl) return;

  leagueEl.textContent = t(match.leagueNameKey);
  bodyEl.innerHTML = `
    <p style="margin-bottom:8px;"><strong>${match.home}</strong> vs <strong>${match.away}</strong></p>
    <p style="margin-bottom:6px;color:#94a3b8;">${t("status")}: ${match.state === "live" ? t("live") : match.state === "finished" ? t("finished") : t("scheduled")}</p>
    <p style="color:#94a3b8;">${t("venue")}: ${match.venue || "-"}</p>
  `;
  modal.classList.remove("hidden");
}

function renderStandings() {
  const select = document.getElementById("standingsLeagueSelect");
  const container = document.getElementById("standingsContainer");
  if (!select || !container) return;

  const code = select.value || "PL";
  const rows = SAMPLE_STANDINGS[code] || SAMPLE_STANDINGS.PL;

  container.innerHTML = `
    <table class="standings-table">
      <thead>
        <tr>
          <th>${t("pos")}</th>
          <th style="text-align:right;">${t("team")}</th>
          <th>${t("played")}</th>
          <th>${t("gd")}</th>
          <th>${t("pts")}</th>
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (r) => `
          <tr>
            <td>${r.pos}</td>
            <td class="team-cell">${r.team}</td>
            <td>${r.played}</td>
            <td>${r.gd > 0 ? `+${r.gd}` : r.gd}</td>
            <td><strong>${r.pts}</strong></td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  const apiInput = document.getElementById("apiKeyInput");
  if (apiInput && state.apiKey) apiInput.value = state.apiKey;

  document.getElementById("langBtn")?.addEventListener("click", () => {
    const order = ["ar", "fr", "en"];
    const next = order[(order.indexOf(state.lang) + 1) % order.length];
    state.lang = next;
    localStorage.setItem("sma_lang", next);
    applyLanguage();
  });

  document.querySelectorAll(".date-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".date-tab").forEach((x) => x.classList.remove("active"));
      tab.classList.add("active");
      state.dateOffset = Number(tab.getAttribute("data-offset") || 0);
      renderMatches(false);
    });
  });

  document.querySelectorAll(".pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".pill").forEach((x) => x.classList.remove("active"));
      pill.classList.add("active");
      state.league = pill.getAttribute("data-league") || "ALL";
      renderMatches(false);
    });
  });

  document.getElementById("favFilterBtn")?.addEventListener("click", (e) => {
    state.onlyFavs = !state.onlyFavs;
    e.currentTarget.classList.toggle("active", state.onlyFavs);
    renderMatches(false);
  });

  document.getElementById("refreshBtn")?.addEventListener("click", () => {
    renderMatches(true);
  });

  document.getElementById("standingsLeagueSelect")?.addEventListener("change", renderStandings);

  document.getElementById("saveApiBtn")?.addEventListener("click", () => {
    const val = (document.getElementById("apiKeyInput")?.value || "").trim();
    const statusEl = document.getElementById("apiStatus");
    state.apiKey = val;
    if (val) {
      localStorage.setItem("sma_api_key", val);
      if (statusEl) statusEl.textContent = t("keySaved");
    } else {
      localStorage.removeItem("sma_api_key");
      if (statusEl) statusEl.textContent = t("keyCleared");
    }
    renderMatches(true);
  });

  document.querySelectorAll(".nav-item").forEach((nav) => {
    nav.addEventListener("click", () => {
      document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("active"));
      nav.classList.add("active");
      const target = nav.getAttribute("data-target");
      document.querySelectorAll(".view-section").forEach((sec) => {
        sec.classList.toggle("active", sec.id === target);
      });
    });
  });

  document.getElementById("closeModalBtn")?.addEventListener("click", () => {
    document.getElementById("matchModal")?.classList.add("hidden");
  });

  applyLanguage();
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
