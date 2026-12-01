const STORAGE_KEY = "kunlik_vazifalar_state_v5";

function getTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function addDaysKey(dateStr, offsetDays) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, (m || 1) - 1, (d || 1) + offsetDays);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}

function getCurrentTuesdayKey(baseDateStr = getTodayKey()) {
  const [y, m, d] = baseDateStr.split("-").map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  const dayOfWeek = dt.getDay(); // 0=Yak, 1=Dush, 2=Sesh, ...
  const diffSinceTuesday = (dayOfWeek - 2 + 7) % 7;
  return addDaysKey(baseDateStr, -diffSinceTuesday);
}

const PRAYER_NAMES = {
  bomdod: "Bomdod",
  peshin: "Peshin",
  asr: "Asr",
  shom: "Shom",
  xufton: "Xufton",
  vitr: "Vitr"
};

function createDefaultQuranDays(baseDate = getTodayKey()) {
  const tuesdayStart = getCurrentTuesdayKey(baseDate);
  const schedule = [
    { weekday: "Seshanba", part: "1. Fotiha — Niso" },
    { weekday: "Chorshanba", part: "2. Moida — Tavba" },
    { weekday: "Payshanba", part: "3. Yunus — Nahl" },
    { weekday: "Juma", part: "4. Isro — Furqon" },
    { weekday: "Shanba", part: "5. Shuaro — Yasin" },
    { weekday: "Yakshanba", part: "6. Soffot — Hujurot" },
    { weekday: "Dushanba", part: "7. Qof — Nos" }
  ];

  return schedule.map((item, idx) => ({
    id: `qd_${idx + 1}`,
    dayNumber: idx + 1,
    weekday: item.weekday,
    date: addDaysKey(tuesdayStart, idx),
    title: `${idx + 1}-kun (${item.weekday}): ${item.part}`,
    done: false
  }));
}

const DEFAULT_STATE = {
  activeTab: "bugun",
  activeDate: getTodayKey(),
  zikrCategory: "all",
  selectedZikrId: "astaghfirulloh",
  qazoFilter: "all",

  zikrItems: [
    {
      id: "salatun_tunajjina",
      type: "salovat",
      title: "Salatun Tunajjina",
      arabic:
        "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ صَلوةً تُنْجِينَا بِهَا مِنْ جَمِيعِ الأهْوَالِ وَالآفَاتِ، وَتَقْضِي لَنَا بِهَا جَمِيعَ الْحَاجَاتِ، وَتُطَهِّرُنَا بِهَا مِنْ جَمِيعِ السَّيِّئَاتِ، وَتَرْفَعُنا بهَا عِنْدَكَ أعْلَى الدَّرَجَاتِ ، وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ، مِنْ جَمِيعِ الْخَيْرَاتِ، فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ، وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمْ تَسْلِيمًا كَثِيرًا.",
      transliteration: "Allohumma solli 'ala sayyidina Muhammadin solatan tunjina biha...",
      meaning:
        "«Allohim! Sayyidimiz Muhammad sollallohu alayhi vasallamga salovat va salomlar bo‘lsin. (Allohning fazli va marhamati bilan), o‘sha salovat sababli barcha qiyinchilik va balo ofatlardan najot ber. Salovat sababli barcha hojatlarimizni baroridan keltir. Salovat sababli barcha yomonliklardan bizni pokla. Salovat sababli Huzuringdagi darajalarga bizlarni yuksaltir. Rasulullohning oilalariga va sahobalariga ko‘plab salovat va salomlar bo‘lsin!».",
      target: 100,
      count: 0
    },
    {
      id: "malovan_salovati",
      type: "salovat",
      title: "Malovan salovati",
      arabic:
        "اَللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى الِهِ كُلَّمَا اخْتَلَفَ الْمَلَوَان وَتَعَاقَبَ الْعَصْرَانِ وَ كَرَّرَ الْجَديدَانِ وَ اسْتَقْبَلَ الْفَرْقَدَانَ وَأَضَاء الْقَمَرَانِ وَ بَلِّعْ رُوحَهُ وَ أَرْوَاحَ أَهْلِ بَيْتِهِ مِنَّا التَّحِيَّةَ وَ السَّلَامَ وَارْحَمْ وَبَارِكْ وَ سَلَّمْ عَلَيْهِ كَثِيرًا كَثِيرًا إِلَى يَوْمِ الْحَشْرِ وَ الْقَرَارِ",
      transliteration: "Allohumma solli 'ala sayyidina Muhammadin va 'ala alihi kullamaxtalafal malavan...",
      meaning:
        "«Ey Allohim! Sayyidimiz hazrati Muhammadga va ul zotning ahli baytlariga ikki kecha bilan kunduz o‘rin almashinishi davom ettunicha, ikki asr (zamonlar) bir-birining izidan keladigan muddatca, yangilanadigan ikki xilqat (quyosh va oy) takrorlanib turadigan vaqtcha, (janubiy va shimoliy) ikki qutb yulduzlari ko‘rinaveradigan muddatca uzluksiz salotu salom yog‘dir. Va bizdan ul zotga va ul zotning ahli baytlariga tahiyyat va salomlarni yetkaz!»",
      target: 100,
      count: 0
    },
    {
      id: "salatun_noriya",
      type: "salovat",
      title: "Salatun Noriya",
      arabic:
        "اللهُمَّ صَلّ صَلَاةً كَامِلَةً وَسَلَّمْ سَلَامًا تَامَّا عَلَى سَيّدِنَا مُحَمَّدِ الَّذِى تَنْحَلُّ بِهِ الْعُقَدُ، وَتَنْفَرِجُ بِهِ الْكُرَبُ، وَتُقْضَى بِهِ الْحَوَائِجُ ، وَتُنَالُ بِهِ الرَّغَائِبُ، وَحُسْنُ الْخَوَاتِمِ، وَيُسْتَسْقَى الْغَمَامُ بِوَجْهِهِ الْكَرِيمِ، وَعَلَى أَلِهِ وَصَحْبِهِ فِي كُلِّ لَمْحَةٍ وَنَفَسٍ بِعَدَدِ كُلِّ مَعْلُوْمٍ لَّكَ",
      transliteration: "Allohumma solli solatan kamilatan va sallim salaman tamman 'ala sayyidina Muhammadin...",
      meaning:
        "«Allohim! Sayyidimiz Muhammad sollallohu alayhi vasallamga mukammal, to‘liq salovat va salomlar bo‘lsin. Allohning fazli va marhamati bilan, o‘sha salovat sababli jumboqlar echilur, mashaqqatlar barham topur, hojatlar baroridan kelur, rag‘bat qilingan narsalar qo‘lga kiritilur, yaxshi xotimaga erishilur hamda bulutlardan yomg‘ir yog‘ur. U zotning oilalariga va sahobalariga ham salovotu salomlar bo‘lsin».",
      target: 100,
      count: 0
    },
    {
      id: "astaghfirulloh",
      type: "zikr",
      title: "Astaghfirulloh",
      arabic: "أَسْتَغْفِرُ اللَّهَ",
      transliteration: "Astaghfirulloh",
      meaning: "«Allohdan mag‘firat (kechirim) so‘rayman».",
      target: 1000,
      count: 0
    },
    {
      id: "subhanalloh",
      type: "zikr",
      title: "Subhanalloh",
      arabic: "سُبْحَانَ اللَّهِ",
      transliteration: "Subhanalloh",
      meaning: "«Alloh barcha nuqson va kamchiliklardan pokdir».",
      target: 1000,
      count: 0
    },
    {
      id: "alhamdulillah",
      type: "zikr",
      title: "Alhamdulillah",
      arabic: "الْحَمْدُ لِلَّهِ",
      transliteration: "Alhamdulillah",
      meaning: "«Barcha hamdu sanolar Allohga xosdir».",
      target: 1000,
      count: 0
    },
    {
      id: "allohu_akbar",
      type: "zikr",
      title: "Allohu akbar",
      arabic: "اللَّهُ أَكْبَرُ",
      transliteration: "Allohu akbar",
      meaning: "«Alloh eng buyukdir».",
      target: 1000,
      count: 0
    },
    {
      id: "iymon_kalimasi",
      type: "zikr",
      title: "Iymon kalimasi",
      arabic: "لَا إِلٰهَ إِلَّا اللَّهُ مُحَمَّدٌ رَسُولُ اللَّهِ",
      transliteration: "La ilaha illallohu Muhammadur rasululloh",
      meaning: "«Allohdan o‘zga iloh yo‘q, Muhammad Allohning elchisidir».",
      target: 500,
      count: 0
    },
    {
      id: "la_havla",
      type: "zikr",
      title: "La havla va la quvvata",
      arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ",
      transliteration: "La havla va la quvvata illa billahil aliyyil aziym",
      meaning: "«Oliy va buyuk Allohdan o‘zga kuch ham, quvvat ham yo‘qdir».",
      target: 500,
      count: 0
    }
  ],

  bugunTasks: [
    { id: "t1", label: "Kundalik zikr va salovatlarni bajarish", done: false },
    { id: "t2", label: "Qur'on 7 qismlik rejasini bajarish", done: false },
    { id: "t3", label: "5 vaqt namozni o‘z vaqtida ado etish", done: false },
    { id: "t4", label: "Kunduzgi dam olish va tartib", done: false }
  ],

  quran: {
    note: "7 qismlik Qur'on rejasi seshanbadan boshlanib 7 kunga bo‘lingan",
    days: createDefaultQuranDays(getTodayKey())
  },

  namoz: {
    bomdod: { farz: false, sunnat: false },
    peshin: { farz: false, sunnat: false },
    asr: { farz: false, sunnat: false },
    shom: { farz: false, sunnat: false },
    xufton: { farz: false, sunnat: false },
    vitr: false
  },

  tahajjud: {
    completed: false,
    rakats: 2,
    note: "Tungi uyg‘onish va sokin ibodat uchun tayyorlaning.",
    reflection: "Vijdon oldida rosti: bugungi tahajjud samimiy va shoshilmasdan o‘qildimi?",
    reminderEnabled: true,
    reminderTime: "04:00",
    lastNotifiedDate: ""
  },

  roza: {
    fastingToday: false,
    kind: "Nafl / Ixtiyoriy",
    totalDaysDone: 0
  },

  qazoEntries: [],
  processedDates: [],

  sikl: {
    cycleName: "Asosiy tartib sikli",
    currentDay: 1,
    totalDays: 30,
    note: "Uzilishsiz davomiylikni saqlash"
  }
};

const TABS = [
  { id: "bugun", label: "Bugun" },
  { id: "zikr", label: "Zikr/Salovat" },
  { id: "quron", label: "Qur'on" },
  { id: "namoz", label: "Namoz" },
  { id: "tahajjud", label: "Tahajjud" },
  { id: "roza", label: "Ro‘za" },
  { id: "qazo", label: "Qazo" },
  { id: "sikl", label: "Sikl" }
];

function cloneDefault() {
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefault();
    const parsed = JSON.parse(raw);
    const activeDate = parsed.activeDate || getTodayKey();
    const mergedQuran = { ...cloneDefault().quran, ...(parsed.quran || {}) };
    if (!Array.isArray(mergedQuran.days) || mergedQuran.days.length !== 7) {
      mergedQuran.days = createDefaultQuranDays(activeDate);
    }
    return {
      ...cloneDefault(),
      ...parsed,
      activeDate,
      zikrItems:
        Array.isArray(parsed.zikrItems) && parsed.zikrItems.length > 0
          ? parsed.zikrItems
          : cloneDefault().zikrItems,
      quran: mergedQuran,
      namoz: { ...DEFAULT_STATE.namoz, ...(parsed.namoz || {}) },
      tahajjud: { ...DEFAULT_STATE.tahajjud, ...(parsed.tahajjud || {}) },
      roza: { ...DEFAULT_STATE.roza, ...(parsed.roza || {}) },
      qazoEntries: Array.isArray(parsed.qazoEntries) ? parsed.qazoEntries : [],
      processedDates: Array.isArray(parsed.processedDates) ? parsed.processedDates : [],
      sikl: { ...DEFAULT_STATE.sikl, ...(parsed.sikl || {}) }
    };
  } catch {
    return cloneDefault();
  }
}

let state = loadState();
let statusMessage = "";

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function applyDarkTheme() {
  document.documentElement.setAttribute("data-theme", "dark");
  document.documentElement.style.colorScheme = "dark";
  if (window.Telegram && window.Telegram.WebApp) {
    try {
      const tg = window.Telegram.WebApp;
      tg.ready();
      tg.expand();
      if (typeof tg.setBackgroundColor === "function") tg.setBackgroundColor("#0b0d10");
      if (typeof tg.setHeaderColor === "function") tg.setHeaderColor("#0b0d10");
    } catch {}
  }
}

function addOrUpdateQazoEntry({ date, category, refKey, title, remaining }) {
  if (remaining <= 0) return;
  const idx = state.qazoEntries.findIndex(
    (e) => e.date === date && e.category === category && e.refKey === refKey
  );
  if (idx !== -1) {
    state.qazoEntries[idx].remaining = remaining;
    state.qazoEntries[idx].title = title;
  } else {
    state.qazoEntries.push({
      id: `${date}_${category}_${refKey}`,
      date,
      category,
      refKey,
      title,
      remaining
    });
  }
}

function captureDayIntoQazo(dateKey) {
  if (!dateKey || state.processedDates.includes(dateKey)) return;

  ["bomdod", "peshin", "asr", "shom", "xufton"].forEach((key) => {
    if (!state.namoz[key]?.farz) {
      addOrUpdateQazoEntry({
        date: dateKey,
        category: "namoz",
        refKey: key,
        title: `${PRAYER_NAMES[key]} namozi (farz)`,
        remaining: 1
      });
    }
  });
  if (!state.namoz.vitr) {
    addOrUpdateQazoEntry({
      date: dateKey,
      category: "namoz",
      refKey: "vitr",
      title: "Vitr namozi",
      remaining: 1
    });
  }

  state.zikrItems.forEach((item) => {
    const rem = Math.max(0, Number(item.target || 0) - Number(item.count || 0));
    if (rem > 0) {
      addOrUpdateQazoEntry({
        date: dateKey,
        category: item.type === "salovat" ? "salovat" : "zikr",
        refKey: item.id,
        title: `${item.title} (${item.type === "salovat" ? "Salovat" : "Zikr"})`,
        remaining: rem
      });
    }
  });

  state.quran.days.forEach((d) => {
    if (!d.done && d.date <= dateKey) {
      addOrUpdateQazoEntry({
        date: d.date,
        category: "quron",
        refKey: d.id,
        title: `Qur'on: ${d.title}`,
        remaining: 1
      });
    }
  });

  state.processedDates.push(dateKey);
}

function syncAutomaticScheduleAndQazo() {
  const realToday = getTodayKey();
  if (!state.activeDate) {
    state.activeDate = realToday;
  }

  if (state.activeDate !== realToday) {
    captureDayIntoQazo(state.activeDate);
    state.activeDate = realToday;

    const currentTue = getCurrentTuesdayKey(realToday);
    const firstDayDate = state.quran.days?.[0]?.date;
    if (!firstDayDate || firstDayDate !== currentTue) {
      state.quran.days = createDefaultQuranDays(realToday);
    }
    saveState();
  }
}

function getFilteredZikr() {
  if (state.zikrCategory === "salovat") return state.zikrItems.filter((i) => i.type === "salovat");
  if (state.zikrCategory === "zikr") return state.zikrItems.filter((i) => i.type === "zikr");
  return state.zikrItems;
}

function getSelectedZikr() {
  const list = getFilteredZikr();
  return (
    list.find((item) => item.id === state.selectedZikrId) ||
    state.zikrItems.find((item) => item.id === state.selectedZikrId) ||
    list[0] ||
    state.zikrItems[0]
  );
}

function incrementZikr(id, step = 1) {
  const item = state.zikrItems.find((i) => i.id === id);
  if (!item) return;
  item.count = Math.min(item.target, item.count + step);
  saveState();
  render();
}

function completeZikrToTarget(id) {
  const item = state.zikrItems.find((i) => i.id === id);
  if (!item) return;
  item.count = item.target;
  saveState();
  render();
}

function resetZikr(id) {
  const item = state.zikrItems.find((i) => i.id === id);
  if (!item) return;
  item.count = 0;
  saveState();
  render();
}

function renderNav() {
  return `
    <nav class="nav-tabs" aria-label="Asosiy bo‘limlar">
      ${TABS.map(
        (tab) => `
          <button type="button" class="nav-tab ${state.activeTab === tab.id ? "active" : ""}" data-tab="${tab.id}">
            ${escapeHtml(tab.label)}
          </button>
        `
      ).join("")}
    </nav>
  `;
}

function renderBugunSection() {
  const doneTasks = state.bugunTasks.filter((t) => t.done).length;
  const completedZikrCount = state.zikrItems.filter((z) => z.count >= z.target).length;
  const totalZikrDone = state.zikrItems.reduce((sum, z) => sum + z.count, 0);
  const totalZikrTarget = state.zikrItems.reduce((sum, z) => sum + z.target, 0);
  const qDaysDone = state.quran.days.filter((d) => d.done).length;
  const namozKeys = ["bomdod", "peshin", "asr", "shom", "xufton"];
  const farzDoneCount = namozKeys.filter((k) => state.namoz[k]?.farz).length;
  const totalQazoCount = state.qazoEntries.reduce((sum, e) => sum + (Number(e.remaining) || 0), 0);

  return `
    <section class="card">
      <div class="section-head">
        <h2>Kunlik vazifalar</h2>
        <span class="badge">${escapeHtml(state.activeDate)} • ${doneTasks}/${state.bugunTasks.length} vazifa</span>
      </div>
      <p class="muted">Bugungi asosiy ko‘rsatkichlar va kundalik vazifalar holati.</p>
      <div class="stats-grid">
        <div class="stat-box">
          <div class="stat-label">Zikr va Salovat</div>
          <div class="stat-value">${totalZikrDone} / ${totalZikrTarget}</div>
          <div class="stat-sub">${completedZikrCount} / ${state.zikrItems.length} turi yakunlangan</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">Farz namozlar</div>
          <div class="stat-value">${farzDoneCount} / 5</div>
          <div class="stat-sub">${state.namoz.vitr ? "Vitr o‘qilgan" : "Vitr kutilmoqda"}</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">Qur'on (Seshanba–Dushanba)</div>
          <div class="stat-value">${qDaysDone} / 7 kun</div>
          <div class="stat-sub">Avtomatik 7 kunlik jadval</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">Avto Qazo</div>
          <div class="stat-value">${totalQazoCount} ta</div>
          <div class="stat-sub">Sana o‘tganda avtomatik hisoblanadi</div>
        </div>
      </div>
      <div class="task-list">
        ${state.bugunTasks
          .map(
            (task) => `
              <label class="task-item">
                <input type="checkbox" data-toggle-task="${task.id}" ${task.done ? "checked" : ""} />
                <span>${escapeHtml(task.label)}</span>
              </label>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderZikrSection() {
  const filtered = getFilteredZikr();
  const active = getSelectedZikr();
  const pct = active && active.target > 0 ? Math.min(100, Math.round((active.count / active.target) * 100)) : 0;

  return `
    <section class="card">
      <div class="section-head">
        <h2>Zikr/Salovat</h2>
        <div class="filter-pills">
          <button type="button" class="pill ${state.zikrCategory === "all" ? "active" : ""}" data-zikr-filter="all">Barchasi (9)</button>
          <button type="button" class="pill ${state.zikrCategory === "salovat" ? "active" : ""}" data-zikr-filter="salovat">Salovat (3)</button>
          <button type="button" class="pill ${state.zikrCategory === "zikr" ? "active" : ""}" data-zikr-filter="zikr">Zikr/Kalima (6)</button>
        </div>
      </div>
      <div class="zikr-selector">
        ${filtered
          .map((item) => {
            const isSelected = active && active.id === item.id;
            return `
              <button type="button" class="zikr-chip ${isSelected ? "selected" : ""}" data-select-zikr="${item.id}">
                <span>${escapeHtml(item.title)}</span> (${item.count}/${item.target})
              </button>
            `;
          })
          .join("")}
      </div>
      ${
        active
          ? `
            <div class="zikr-focus-card">
              <div class="section-head">
                <span class="badge">${active.type === "salovat" ? "Salovat" : "Zikr / Kalima"}</span>
                <span class="muted">Maqsad: ${active.target}</span>
              </div>
              <div class="arabic-text" dir="rtl" lang="ar">${escapeHtml(active.arabic)}</div>
              <div class="transliteration">${escapeHtml(active.transliteration)}</div>
              <div class="meaning-box"><strong>Ma’nosi:</strong> ${escapeHtml(active.meaning)}</div>
              <div class="circle-counter-wrap">
                <button type="button" class="circle-counter" data-circle-inc="${active.id}">
                  <span class="circle-num">${active.count}</span>
                  <span class="circle-target">/ ${active.target}</span>
                  <span class="circle-pct">${pct}%</span>
                </button>
                <div class="muted">Har aytganda bosing (bittalab sanaydi)</div>
              </div>
              <div class="action-buttons">
                <button type="button" class="btn btn-primary" data-plus1-zikr="${active.id}">+1 (Bittalab)</button>
                <button type="button" class="btn btn-secondary" data-plus10-zikr="${active.id}">+10</button>
                <button type="button" class="btn btn-secondary" data-aytdim-zikr="${active.id}">Aytdim</button>
                <button type="button" class="btn btn-ghost" data-reset-zikr="${active.id}">Qayta boshlash</button>
              </div>
            </div>
          `
          : ""
      }
    </section>
  `;
}

function getQuranDayStatusLabel(dayItem) {
  if (dayItem.done) return "O‘qib bo‘lindi";
  if (dayItem.date > state.activeDate) return "Rejada";
  return "Bugungi kun";
}

function renderQuronSection() {
  const q = state.quran;
  const doneDays = q.days.filter((d) => d.done).length;

  return `
    <section class="card">
      <div class="section-head">
        <h2>Qur'on</h2>
        <span class="badge">${doneDays} / 7 kun bajarildi</span>
      </div>
      <p class="muted">7 ta qism seshanbadan boshlab 7 kunga avtomatik taqsimlangan. Hali kelmagan kunlar «Rejada» deb ko‘rsatiladi, «O‘qib bo‘ldim» tugmasi faqat kelgan kunda chiqadi.</p>

      <div class="qazo-list">
        ${q.days
          .map((d) => {
            const isUpcoming = d.date > state.activeDate;
            const statusLabel = getQuranDayStatusLabel(d);
            return `
              <div class="qazo-row">
                <div>
                  <div><strong>${escapeHtml(d.title)}</strong></div>
                  <div class="muted">Sana: ${escapeHtml(d.date)} • Holat: ${escapeHtml(statusLabel)}</div>
                </div>
                <div class="qazo-controls">
                  ${
                    d.done
                      ? `<span class="badge">O‘qib bo‘lindi</span>
                         <button type="button" class="btn-mini" data-quran-day-undo="${escapeHtml(d.id)}">Bekor</button>`
                      : isUpcoming
                        ? `<span class="badge">Rejada</span>`
                        : `<button type="button" class="btn btn-primary" data-quran-day-done="${escapeHtml(d.id)}">O‘qib bo‘ldim</button>`
                  }
                </div>
              </div>
            `;
          })
          .join("")}
      </div>

      <div class="form-grid">
        <label class="field">
          <span>Eslatma</span>
          <input type="text" id="quranNote" value="${escapeHtml(q.note)}" />
        </label>
      </div>
      <div class="action-buttons">
        <button type="button" class="btn btn-secondary" id="saveQuranBtn">Qur'on eslatmasini saqlash</button>
      </div>
    </section>
  `;
}

function renderNamozSection() {
  const prayers = [
    { key: "bomdod", name: "Bomdod" },
    { key: "peshin", name: "Peshin" },
    { key: "asr", name: "Asr" },
    { key: "shom", name: "Shom" },
    { key: "xufton", name: "Xufton" }
  ];
  return `
    <section class="card">
      <div class="section-head">
        <h2>Namoz</h2>
        <span class="badge">${escapeHtml(state.activeDate)}</span>
      </div>
      <div class="namoz-list">
        ${prayers
          .map((p) => {
            const item = state.namoz[p.key] || { farz: false, sunnat: false };
            return `
              <div class="namoz-row">
                <strong>${escapeHtml(p.name)}</strong>
                <div class="namoz-checks">
                  <label><input type="checkbox" data-namoz="${p.key}" data-part="farz" ${item.farz ? "checked" : ""} /> Farz</label>
                  <label><input type="checkbox" data-namoz="${p.key}" data-part="sunnat" ${item.sunnat ? "checked" : ""} /> Sunnat</label>
                </div>
              </div>
            `;
          })
          .join("")}
        <div class="namoz-row">
          <strong>Vitr</strong>
          <label><input type="checkbox" id="vitrToggle" ${state.namoz.vitr ? "checked" : ""} /> O‘qildi</label>
        </div>
      </div>
    </section>
  `;
}

function renderTahajjudSection() {
  const t = state.tahajjud;
  return `
    <section class="card">
      <div class="section-head">
        <h2>Tahajjud</h2>
        <span class="badge">${t.completed ? "Bajarildi" : "Eslatma: " + escapeHtml(t.reminderTime || "04:00")}</span>
      </div>
      <label class="task-item">
        <input type="checkbox" id="tahajjudDone" ${t.completed ? "checked" : ""} />
        <span>Bugungi Tahajjud namozi ado etildi</span>
      </label>
      <div class="form-grid">
        <label class="field">
          <span>Bildirishnoma vaqti</span>
          <input type="time" id="tahajjudReminderTime" value="${escapeHtml(t.reminderTime || "04:00")}" />
        </label>
        <label class="field">
          <span>Rakatlar soni</span>
          <input type="number" id="tahajjudRakats" min="2" max="20" step="2" value="${t.rakats}" />
        </label>
        <label class="task-item">
          <input type="checkbox" id="tahajjudReminderEnabled" ${t.reminderEnabled ? "checked" : ""} />
          <span>Belgilangan vaqtda bildirishnoma yuborish</span>
        </label>
        <label class="field">
          <span>Eslatma</span>
          <input type="text" id="tahajjudNote" value="${escapeHtml(t.note)}" />
        </label>
        <label class="field">
          <span>Vijdon bilan hisob</span>
          <input type="text" id="tahajjudReflection" value="${escapeHtml(t.reflection || "")}" />
        </label>
      </div>
      <div class="action-buttons">
        <button type="button" class="btn btn-primary" id="saveTahajjudBtn">Vaqt va ma’lumotni saqlash</button>
        <button type="button" class="btn btn-secondary" id="testTahajjudNotifBtn">Bildirishnomani tekshirish</button>
      </div>
    </section>
  `;
}

function renderRozaSection() {
  const r = state.roza;
  return `
    <section class="card">
      <div class="section-head">
        <h2>Ro‘za</h2>
        <span class="badge">Jami: ${r.totalDaysDone} kun</span>
      </div>
      <label class="task-item">
        <input type="checkbox" id="rozaToday" ${r.fastingToday ? "checked" : ""} />
        <span>Bugun ro‘zador</span>
      </label>
      <div class="form-grid">
        <label class="field">
          <span>Ro‘za turi</span>
          <input type="text" id="rozaKind" value="${escapeHtml(r.kind)}" />
        </label>
        <label class="field">
          <span>Jami tutilgan kunlar</span>
          <input type="number" id="rozaTotal" min="0" value="${r.totalDaysDone}" />
        </label>
      </div>
      <div class="action-buttons">
        <button type="button" class="btn btn-primary" id="saveRozaBtn">Ro‘za ma’lumotini saqlash</button>
        <button type="button" class="btn btn-secondary" id="rozaAddDayBtn">+1 kun qo‘shish</button>
      </div>
    </section>
  `;
}

function renderQazoSection() {
  const activeEntries = state.qazoEntries.filter((e) => Number(e.remaining) > 0);
  const filteredEntries =
    state.qazoFilter === "all"
      ? activeEntries
      : activeEntries.filter((e) => e.category === state.qazoFilter);

  const groupedByDate = filteredEntries.reduce((acc, entry) => {
    if (!acc[entry.date]) acc[entry.date] = [];
    acc[entry.date].push(entry);
    return acc;
  }, {});

  const sortedDates = Object.keys(groupedByDate).sort().reverse();
  const totalRemaining = activeEntries.reduce((sum, e) => sum + (Number(e.remaining) || 0), 0);

  return `
    <section class="card">
      <div class="section-head">
        <h2>Qazo (Avto • Sana bo‘yicha)</h2>
        <span class="badge">Jami qoldiq: ${totalRemaining}</span>
      </div>
      <p class="muted">Sana o‘zgarganda bajarilmay qolgan namoz, zikr/salovat va Qur'on qismlari sana bo‘yicha avtomatik qazoga yoziladi.</p>

      <div class="filter-pills">
        <button type="button" class="pill ${state.qazoFilter === "all" ? "active" : ""}" data-qazo-filter="all">Barchasi (${activeEntries.length})</button>
        <button type="button" class="pill ${state.qazoFilter === "namoz" ? "active" : ""}" data-qazo-filter="namoz">Namoz</button>
        <button type="button" class="pill ${state.qazoFilter === "zikr" ? "active" : ""}" data-qazo-filter="zikr">Zikr</button>
        <button type="button" class="pill ${state.qazoFilter === "salovat" ? "active" : ""}" data-qazo-filter="salovat">Salovat</button>
        <button type="button" class="pill ${state.qazoFilter === "quron" ? "active" : ""}" data-qazo-filter="quron">Qur'on</button>
      </div>

      ${
        sortedDates.length === 0
          ? `<div class="muted">Hozircha qazo qayd etilmagan. Sana o‘tganda bajarilmagan ibodatlar shu yerda avtomatik ko‘rinadi.</div>`
          : sortedDates
              .map(
                (dateKey) => `
                  <div class="zikr-focus-card">
                    <div class="section-head">
                      <strong>Sana: ${escapeHtml(dateKey)}</strong>
                      <span class="badge">${groupedByDate[dateKey].length} ta qoldiq</span>
                    </div>
                    <div class="qazo-list">
                      ${groupedByDate[dateKey]
                        .map(
                          (entry) => `
                            <div class="qazo-row">
                              <div>
                                <div><strong>${escapeHtml(entry.title)}</strong></div>
                                <div class="muted">${escapeHtml(entry.date)} sanada ${entry.remaining} ta qolgan</div>
                              </div>
                              <div class="qazo-controls">
                                <button type="button" class="btn-mini" data-qazo-entry-dec="${escapeHtml(entry.id)}">-1</button>
                                <strong>${entry.remaining}</strong>
                                <button type="button" class="btn-mini" data-qazo-entry-done="${escapeHtml(entry.id)}">Bajarildi</button>
                              </div>
                            </div>
                          `
                        )
                        .join("")}
                    </div>
                  </div>
                `
              )
              .join("")
      }
    </section>
  `;
}

function renderSiklSection() {
  const s = state.sikl;
  return `
    <section class="card">
      <div class="section-head">
        <h2>Sikl</h2>
        <span class="badge">${s.currentDay} / ${s.totalDays}-kun</span>
      </div>
      <div class="form-grid">
        <label class="field">
          <span>Sikl nomi</span>
          <input type="text" id="siklName" value="${escapeHtml(s.cycleName)}" />
        </label>
        <label class="field">
          <span>Joriy kun</span>
          <input type="number" id="siklCurrent" min="1" value="${s.currentDay}" />
        </label>
        <label class="field">
          <span>Jami kunlar</span>
          <input type="number" id="siklTotal" min="1" value="${s.totalDays}" />
        </label>
        <label class="field">
          <span>Sikl eslatmasi</span>
          <input type="text" id="siklNote" value="${escapeHtml(s.note)}" />
        </label>
      </div>
      <div class="action-buttons">
        <button type="button" class="btn btn-primary" id="saveSiklBtn">Sikl ma’lumotini saqlash</button>
        <button type="button" class="btn btn-secondary" id="siklNextDayBtn">Keyingi kun (+1)</button>
      </div>
    </section>
  `;
}

function renderActiveSection() {
  switch (state.activeTab) {
    case "zikr": return renderZikrSection();
    case "quron": return renderQuronSection();
    case "namoz": return renderNamozSection();
    case "tahajjud": return renderTahajjudSection();
    case "roza": return renderRozaSection();
    case "qazo": return renderQazoSection();
    case "sikl": return renderSiklSection();
    case "bugun":
    default: return renderBugunSection();
  }
}

function render() {
  applyDarkTheme();
  const appEl = document.getElementById("app");
  if (!appEl) return;
  const banner = statusMessage
    ? `<div class="card" style="background:#102419;border-color:#1f5135;color:#86efac;">${escapeHtml(statusMessage)}</div>`
    : "";
  appEl.innerHTML = `
    <div class="app-shell">
      <header class="app-header">
        <div>
          <h1 class="app-title">Kunlik vazifalar</h1>
          <p class="app-subtitle">Kundalik ibodat va tartib kuzatuvchisi</p>
        </div>
        <button type="button" class="btn btn-ghost" id="resetAllBtn">Barchasini tiklash</button>
      </header>
      ${renderNav()}
      <main class="main-content" style="display:grid;gap:12px;">
        ${renderActiveSection()}
        ${banner}
      </main>
    </div>
  `;
  bindEvents();
}

function bindEvents() {
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTab = btn.getAttribute("data-tab");
      statusMessage = "";
      saveState();
      render();
    });
  });

  document.querySelectorAll("[data-toggle-task]").forEach((cb) => {
    cb.addEventListener("change", () => {
      const task = state.bugunTasks.find((t) => t.id === cb.getAttribute("data-toggle-task"));
      if (task) { task.done = cb.checked; saveState(); render(); }
    });
  });

  document.querySelectorAll("[data-zikr-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.zikrCategory = btn.getAttribute("data-zikr-filter");
      const list = getFilteredZikr();
      if (list.length > 0 && !list.some((i) => i.id === state.selectedZikrId)) state.selectedZikrId = list[0].id;
      saveState();
      render();
    });
  });

  document.querySelectorAll("[data-select-zikr]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedZikrId = btn.getAttribute("data-select-zikr");
      saveState();
      render();
    });
  });

  document.querySelectorAll("[data-circle-inc]").forEach((btn) => {
    btn.addEventListener("click", () => incrementZikr(btn.getAttribute("data-circle-inc"), 1));
  });

  document.querySelectorAll("[data-plus1-zikr]").forEach((btn) => {
    btn.addEventListener("click", () => incrementZikr(btn.getAttribute("data-plus1-zikr"), 1));
  });

  document.querySelectorAll("[data-aytdim-zikr]").forEach((btn) => {
    btn.addEventListener("click", () => completeZikrToTarget(btn.getAttribute("data-aytdim-zikr")));
  });

  document.querySelectorAll("[data-plus10-zikr]").forEach((btn) => {
    btn.addEventListener("click", () => incrementZikr(btn.getAttribute("data-plus10-zikr"), 10));
  });

  document.querySelectorAll("[data-reset-zikr]").forEach((btn) => {
    btn.addEventListener("click", () => resetZikr(btn.getAttribute("data-reset-zikr")));
  });

  document.querySelectorAll("[data-quran-day-done]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-quran-day-done");
      const dayItem = state.quran.days.find((d) => d.id === id);
      if (dayItem && dayItem.date <= state.activeDate) {
        dayItem.done = true;
        statusMessage = `${dayItem.title} uchun «O‘qib bo‘lindi» belgilandi.`;
        saveState();
        render();
      }
    });
  });

  document.querySelectorAll("[data-quran-day-undo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-quran-day-undo");
      const dayItem = state.quran.days.find((d) => d.id === id);
      if (dayItem) {
        dayItem.done = false;
        statusMessage = `${dayItem.title} holati qayta tiklandi.`;
        saveState();
        render();
      }
    });
  });

  document.getElementById("saveQuranBtn")?.addEventListener("click", () => {
    state.quran.note = document.getElementById("quranNote")?.value.trim() || "";
    statusMessage = "Qur'on eslatmasi saqlandi.";
    saveState();
    render();
  });

  document.querySelectorAll("[data-namoz]").forEach((cb) => {
    cb.addEventListener("change", () => {
      const key = cb.getAttribute("data-namoz");
      const part = cb.getAttribute("data-part");
      if (!state.namoz[key]) state.namoz[key] = { farz: false, sunnat: false };
      state.namoz[key][part] = cb.checked;
      saveState();
      render();
    });
  });

  document.getElementById("vitrToggle")?.addEventListener("change", (e) => {
    state.namoz.vitr = e.target.checked;
    saveState();
    render();
  });

  document.querySelectorAll("[data-qazo-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.qazoFilter = btn.getAttribute("data-qazo-filter");
      saveState();
      render();
    });
  });

  document.querySelectorAll("[data-qazo-entry-dec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-qazo-entry-dec");
      const entry = state.qazoEntries.find((e) => e.id === id);
      if (entry) {
        entry.remaining = Math.max(0, Number(entry.remaining) - 1);
        state.qazoEntries = state.qazoEntries.filter((e) => e.remaining > 0);
        saveState();
        render();
      }
    });
  });

  document.querySelectorAll("[data-qazo-entry-done]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-qazo-entry-done");
      state.qazoEntries = state.qazoEntries.filter((e) => e.id !== id);
      statusMessage = "Qazo bajarildi deb o‘chirildi.";
      saveState();
      render();
    });
  });

  document.getElementById("tahajjudDone")?.addEventListener("change", (e) => {
    state.tahajjud.completed = e.target.checked;
    saveState();
    render();
  });

  document.getElementById("saveTahajjudBtn")?.addEventListener("click", async () => {
    const newTime = document.getElementById("tahajjudReminderTime")?.value || "04:00";
    const enabled = Boolean(document.getElementById("tahajjudReminderEnabled")?.checked);
    if (state.tahajjud.reminderTime !== newTime) state.tahajjud.lastNotifiedDate = "";
    state.tahajjud.completed = Boolean(document.getElementById("tahajjudDone")?.checked);
    state.tahajjud.reminderTime = newTime;
    state.tahajjud.reminderEnabled = enabled;
    state.tahajjud.rakats = Math.max(2, Number(document.getElementById("tahajjudRakats")?.value) || 2);
    state.tahajjud.note = document.getElementById("tahajjudNote")?.value.trim() || "";
    state.tahajjud.reflection = document.getElementById("tahajjudReflection")?.value.trim() || "";
    statusMessage = `Tahajjud bildirishnoma vaqti ${newTime} ga saqlandi.`;
    saveState();
    render();
  });

  document.getElementById("testTahajjudNotifBtn")?.addEventListener("click", () => {
    const currentInputTime = document.getElementById("tahajjudReminderTime")?.value;
    if (currentInputTime) { state.tahajjud.reminderTime = currentInputTime; saveState(); }
    statusMessage = `Tahajjud vaqti: ${state.tahajjud.reminderTime} — ${state.tahajjud.note}`;
    render();
  });

  document.getElementById("rozaToday")?.addEventListener("change", (e) => {
    state.roza.fastingToday = e.target.checked;
    saveState();
    render();
  });

  document.getElementById("saveRozaBtn")?.addEventListener("click", () => {
    state.roza.fastingToday = Boolean(document.getElementById("rozaToday")?.checked);
    state.roza.kind = document.getElementById("rozaKind")?.value.trim() || "Nafl / Ixtiyoriy";
    state.roza.totalDaysDone = Math.max(0, Number(document.getElementById("rozaTotal")?.value) || 0);
    statusMessage = "Ro‘za ma’lumoti saqlandi.";
    saveState();
    render();
  });

  document.getElementById("rozaAddDayBtn")?.addEventListener("click", () => {
    state.roza.totalDaysDone = (Number(state.roza.totalDaysDone) || 0) + 1;
    saveState();
    render();
  });

  document.getElementById("saveSiklBtn")?.addEventListener("click", () => {
    state.sikl.cycleName = document.getElementById("siklName")?.value.trim() || "Asosiy tartib sikli";
    state.sikl.currentDay = Math.max(1, Number(document.getElementById("siklCurrent")?.value) || 1);
    state.sikl.totalDays = Math.max(1, Number(document.getElementById("siklTotal")?.value) || 30);
    state.sikl.note = document.getElementById("siklNote")?.value.trim() || "";
    statusMessage = "Sikl ma’lumoti saqlandi.";
    saveState();
    render();
  });

  document.getElementById("siklNextDayBtn")?.addEventListener("click", () => {
    if (state.sikl.currentDay < state.sikl.totalDays) state.sikl.currentDay += 1;
    else state.sikl.currentDay = 1;
    saveState();
    render();
  });

  document.getElementById("resetAllBtn")?.addEventListener("click", () => {
    state = cloneDefault();
    statusMessage = "Barcha ma’lumotlar boshlang‘ich holatga qaytarildi.";
    saveState();
    render();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  syncAutomaticScheduleAndQazo();
  render();
  setInterval(() => {
    const prevDate = state.activeDate;
    syncAutomaticScheduleAndQazo();
    if (state.activeDate !== prevDate) {
      render();
    }
  }, 20000);
});
