<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<meta name="theme-color" content="#1f2937">
<title>Финансы</title>
<link rel="manifest" id="manifestLink">
<style>
:root {
  --bg:#121212; --card:#1e1e1e; --card2:#262626; --border:#333;
  --text:#e5e7eb; --muted:#9ca3af; --primary:#3b82f6;
  --red:#ef4444; --green:#22c55e; --yellow:#eab308; --blue:#60a5fa;
}
* { box-sizing:border-box; -webkit-tap-highlight-color:transparent; }
body { margin:0; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; background:var(--bg); color:var(--text); padding-bottom:130px; }
.topbar { background:#1f2937; padding:10px 14px; display:flex; align-items:center; justify-content:space-between; gap:8px; position:sticky; top:0; z-index:20; border-bottom:1px solid var(--border); }
.topbar h1 { margin:0; font-size:17px; font-weight:600; }
.topbar .sub { font-size:12px; color:var(--muted); }
.top-actions { display:flex; gap:6px; align-items:center; }
.container { padding:10px; max-width:700px; margin:0 auto; }

.total-card { background:linear-gradient(135deg,#1e3a8a,#1e293b); border-radius:14px; padding:14px 16px; margin-bottom:10px; border:1px solid #2b4a8b; }
.total-card .lbl { font-size:12px; color:#bfdbfe; }
.total-card .val { font-size:26px; font-weight:800; color:#86efac; margin-top:4px; }

.date-header { background:#334155; color:#e2e8f0; padding:6px 12px; font-size:13px; font-weight:500; border-radius:6px; margin:12px 0 6px; }
.op-card { background:var(--card); border-radius:10px; padding:10px 12px; margin-bottom:6px; cursor:pointer; border-left:3px solid transparent; }
.op-top { display:flex; justify-content:space-between; align-items:center; gap:8px; }
.op-account { font-weight:700; font-size:14px; }
.op-time { font-size:12px; color:var(--muted); white-space:nowrap; }
.op-mid { display:flex; align-items:center; gap:6px; margin-top:4px; font-size:13px; color:var(--muted); min-height:18px; }
.op-icon { font-size:14px; font-weight:700; width:16px; text-align:center; }
.op-note { color:#cbd5e1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.op-bottom { display:flex; justify-content:space-between; align-items:baseline; margin-top:6px; gap:8px; }
.op-cat { font-size:13px; color:#cbd5e1; }
.op-amount { font-size:16px; font-weight:700; white-space:nowrap; }
.op-amount.neg { color:var(--red); }
.op-amount.pos { color:var(--yellow); }
.op-amount.transfer-pos { color:var(--yellow); }
.op-amount.transfer-neg { color:#f87171; }

.card { background:var(--card); border-radius:12px; padding:14px; margin-bottom:10px; }
.row { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:8px 0; border-bottom:1px solid #2a2a2a; }
.row:last-child { border-bottom:none; }
.muted { color:var(--muted); font-size:12px; }
.mono { font-variant-numeric:tabular-nums; }

.group-header { background:#2a2a2a; color:#fff; font-weight:700; padding:8px 12px; border-radius:8px; margin:10px 0 6px; display:flex; justify-content:space-between; align-items:center; }
.cat-row { display:flex; justify-content:space-between; align-items:center; padding:9px 14px; border-bottom:1px solid #262626; font-size:14px; gap:8px; }
.cat-row:last-child { border-bottom:none; }

.report-meta { font-style:italic; color:#cbd5e1; font-size:13px; line-height:1.6; margin-bottom:10px; padding:0 4px; }
.report-table { border:1px solid #444; border-radius:4px; overflow:hidden; background:#181818; margin-bottom:12px; }
.report-row { display:flex; justify-content:space-between; gap:8px; padding:7px 10px; border-bottom:1px solid #333; font-size:13px; }
.report-row:last-child { border-bottom:none; }
.report-row.group { background:#2b2b2b; font-weight:700; font-size:14px; }
.report-row.subgroup { background:#222; font-weight:600; padding-left:18px; }
.report-row.item { padding-left:26px; color:#cbd5e1; }
.report-row.total { background:#262626; font-weight:700; font-size:15px; }
.report-row .val { font-variant-numeric:tabular-nums; white-space:nowrap; }
.report-table.cols .report-row { display:grid; grid-template-columns: 78px 1.4fr 0.9fr 0.9fr 0.9fr; font-size:11px; }
.report-table.cols .report-row.header { background:#2563eb; color:#fff; font-weight:600; }

.modal { position:fixed; inset:0; background:rgba(0,0,0,.7); display:none; align-items:flex-end; z-index:50; }
.modal.open { display:flex; }
.modal-content { background:#1e1e1e; width:100%; border-radius:18px 18px 0 0; padding:16px; max-height:92vh; overflow-y:auto; }
.modal-content h2 { margin:0 0 12px; font-size:17px; text-align:center; }
.type-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:6px; margin-bottom:12px; }
.type-grid button { padding:8px 2px; border:1px solid #444; background:#262626; color:var(--muted); border-radius:8px; font-size:12px; cursor:pointer; text-align:center; }
.type-grid button.active { background:#1d4ed8; color:#fff; border-color:#3b82f6; }
.field { margin-bottom:10px; }
.field label { display:block; font-size:12px; color:var(--muted); margin-bottom:4px; }
.field input, .field select { width:100%; padding:10px; border:1px solid #444; border-radius:8px; font-size:15px; background:#262626; color:#fff; font-family:inherit; }
.cat-list { max-height:160px; overflow-y:auto; border:1px solid #333; border-radius:8px; background:#181818; padding:4px; }
.cat-opt { padding:7px 8px; border-radius:6px; font-size:14px; cursor:pointer; display:flex; justify-content:space-between; }
.cat-opt.selected { background:#1e3a8a; color:#fff; }
.save-btn { width:100%; padding:12px; background:#2563eb; color:#fff; border:none; border-radius:10px; font-size:15px; font-weight:600; cursor:pointer; margin-top:8px; }
.cancel-btn { width:100%; padding:10px; background:none; border:none; color:var(--muted); font-size:14px; cursor:pointer; margin-top:4px; }
.del-btn { width:100%; padding:10px; background:#7f1d1d; color:#fecaca; border:none; border-radius:10px; font-size:14px; font-weight:600; cursor:pointer; margin-top:6px; }

.action-modal { position:fixed; inset:0; background:rgba(0,0,0,.65); display:none; align-items:center; justify-content:center; z-index:60; padding:20px; }
.action-modal.open { display:flex; }
.action-menu { background:#334155; color:#fff; border-radius:10px; width:100%; max-width:300px; overflow:hidden; box-shadow:0 8px 24px rgba(0,0,0,.6); }
.action-menu-title { padding:10px 14px; font-size:12px; color:#cbd5e1; border-bottom:1px solid #475569; }
.action-menu button { display:flex; align-items:center; gap:12px; width:100%; padding:12px 16px; background:none; border:none; color:#fff; font-size:15px; text-align:left; cursor:pointer; border-bottom:1px solid #475569; }
.action-menu button:last-child { border-bottom:none; }
.action-menu button:active { background:#475569; }
.action-menu button .ic { width:22px; text-align:center; font-size:16px; }
.action-menu button.danger { color:#fca5a5; }

.tabs { position:fixed; bottom:0; left:0; right:0; background:#1f2937; display:flex; border-top:1px solid var(--border); z-index:30; padding-bottom:env(safe-area-inset-bottom); }
.tabs button { flex:1; padding:8px 0 6px; background:none; border:none; color:var(--muted); display:flex; flex-direction:column; align-items:center; gap:2px; font-size:10px; cursor:pointer; }
.tabs button .emoji { font-size:18px; }
.tabs button.active { color:#60a5fa; }

.fab { position:fixed; bottom:72px; right:16px; width:54px; height:54px; border-radius:50%; background:#2563eb; color:#fff; border:none; font-size:28px; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,.5); z-index:25; cursor:pointer; }
.empty { text-align:center; color:var(--muted); padding:30px 16px; font-size:14px; }
.small-btn { padding:6px 10px; border-radius:8px; border:1px solid #444; background:#262626; color:#fff; font-size:12px; cursor:pointer; }
.small-btn.active { background:#1d4ed8; border-color:#3b82f6; }
.badge { display:inline-block; width:10px; height:10px; border-radius:50%; margin-right:6px; vertical-align:middle; }
.filter-bar { background:#1e3a8a; color:#dbeafe; padding:8px 12px; border-radius:10px; margin-bottom:10px; font-size:13px; display:flex; justify-content:space-between; align-items:center; gap:8px; }
.check-grid { display:grid; grid-template-columns:1fr 1fr; gap:6px; max-height:180px; overflow-y:auto; border:1px solid #333; border-radius:8px; padding:6px; background:#181818; }
.check-item { display:flex; align-items:center; gap:6px; font-size:13px; padding:4px; }
.check-item input { width:16px; height:16px; }
.rep-tabs { display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:10px; }
.rep-tabs button { padding:8px; font-size:12px; border-radius:8px; border:1px solid #444; background:#262626; color:#cbd5e1; cursor:pointer; }
.rep-tabs button.active { background:#1d4ed8; color:#fff; border-color:#3b82f6; }
.diagram-wrap { display:flex; flex-direction:column; align-items:center; gap:10px; padding:10px; }
.legend { width:100%; font-size:12px; }
.legend-item { display:flex; justify-content:space-between; padding:3px 0; }
.dot { display:inline-block; width:10px; height:10px; border-radius:2px; margin-right:6px; }

.tpl-card { background:var(--card); border-radius:10px; padding:10px 12px; margin-bottom:8px; display:flex; justify-content:space-between; align-items:center; gap:8px; border-left:3px solid #60a5fa; }
.tpl-info { flex:1; min-width:0; }
.tpl-title { font-weight:600; font-size:14px; }
.tpl-sub { font-size:12px; color:var(--muted); margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.tpl-amt { font-weight:700; font-size:14px; white-space:nowrap; }
.toast { position:fixed; bottom:135px; left:50%; transform:translateX(-50%); background:#2563eb; color:#fff; padding:10px 16px; border-radius:10px; font-size:13px; z-index:100; opacity:0; transition:opacity .25s; pointer-events:none; }
.toast.show { opacity:1; }

.pin-overlay { position:fixed; inset:0; background:#121212; z-index:200; display:none; flex-direction:column; align-items:center; justify-content:center; padding:24px; }
.pin-overlay.open { display:flex; }
.pin-title { font-size:18px; font-weight:600; margin-bottom:16px; }
.pin-input { width:160px; text-align:center; font-size:28px; letter-spacing:10px; padding:12px; background:#1e1e1e; border:2px solid #3b82f6; color:#fff; border-radius:12px; outline:none; }
.pin-btn { margin-top:16px; width:160px; padding:12px; background:#2563eb; color:#fff; border:none; border-radius:10px; font-size:15px; font-weight:600; cursor:pointer; }
.pin-err { color:#ef4444; font-size:13px; margin-top:10px; min-height:18px; }

.acc-row { display:flex; justify-content:space-between; align-items:center; gap:10px; cursor:pointer; }
.acc-row.hidden-acc { opacity:.65; }
.acc-right { display:flex; align-items:center; gap:8px; }
.move-btns { display:flex; flex-direction:column; gap:4px; }
.move-btn { width:28px; height:24px; padding:0; border-radius:6px; border:1px solid #444; background:#262626; color:#cbd5e1; font-size:10px; cursor:pointer; display:flex; align-items:center; justify-content:center; }
.move-btn:active { background:#374151; }
.snap-item { display:flex; justify-content:space-between; align-items:center; gap:8px; padding:9px 12px; border-bottom:1px solid #262626; font-size:13px; }
.snap-item:last-child { border-bottom:none; }
.snap-meta { color:var(--muted); font-size:11px; }
</style>
</head>
<body>

<div class="topbar">
  <div>
    <h1 id="topTitle">Операции</h1>
    <div class="sub" id="topSub">Все счета</div>
  </div>
  <div class="top-actions">
    <button class="small-btn" id="lockNowBtn" style="display:none;" title="Заблокировать">🔒</button>
    <button class="small-btn" id="filterBtn">⏳ Отбор</button>
    <button class="small-btn" id="quickTransferBtn">⇄</button>
  </div>
</div>

<div class="container" id="app"></div>
<button class="fab" id="fab">+</button>

<div class="modal" id="modal">
  <div class="modal-content" id="modalContent"></div>
</div>

<div class="action-modal" id="actionModal">
  <div class="action-menu" id="actionMenu"></div>
</div>

<div class="pin-overlay" id="pinOverlay">
  <div class="pin-title">Введите PIN-код</div>
  <input type="password" inputmode="numeric" maxlength="4" class="pin-input" id="pinInput" placeholder="••••">
  <button class="pin-btn" id="pinUnlockBtn">Войти</button>
  <div class="pin-err" id="pinErr"></div>
</div>

<div class="tabs">
  <button data-tab="ops" class="active"><span class="emoji">📋</span>Операции</button>
  <button data-tab="templates"><span class="emoji">🧩</span>Шаблоны</button>
  <button data-tab="accounts"><span class="emoji">💳</span>Счета</button>
  <button data-tab="cats"><span class="emoji">🏷️</span>Категории</button>
  <button data-tab="reports"><span class="emoji">📊</span>Отчеты</button>
  <button data-tab="settings"><span class="emoji">⚙️</span>База</button>
</div>

<div class="toast" id="toast"></div>

<script>
(function setupManifest(){
  const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <rect width="100" height="100" rx="22" fill="#1f2937"/>
    <text x="50" y="68" font-size="52" text-anchor="middle" fill="#60a5fa" font-family="Arial, sans-serif" font-weight="700">₽</text>
  </svg>`;
  const iconUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(iconSvg);
  const manifest = {
    name: 'Мои Финансы',
    short_name: 'Финансы',
    start_url: './',
    scope: './',
    display: 'standalone',
    background_color: '#121212',
    theme_color: '#1f2937',
    icons: [{ src: iconUrl, sizes: 'any', type: 'image/svg+xml', purpose: 'any' }]
  };
  try {
    const blob = new Blob([JSON.stringify(manifest)], { type: 'application/manifest+json' });
    document.getElementById('manifestLink').href = URL.createObjectURL(blob);
  } catch(e) {}
})();

const STORAGE_KEY = 'fin_app_v5';
const SNAPSHOT_KEY = 'fin_app_snapshots_v1';
let currentTab = 'ops';

function defaultAccounts() {
  return [
    { id:'lena_maestro', name:'Карта Лена Maestro', color:'#e5e7eb', initialBalance:0, hidden:false },
    { id:'lesha_card', name:'Карта Леша', color:'#e5e7eb', initialBalance:0, hidden:false },
    { id:'cash_lesha', name:'Наличные Леша', color:'#22c55e', initialBalance:0, hidden:false },
    { id:'cash_lena', name:'Наличные Лена', color:'#22c55e', initialBalance:0, hidden:false },
    { id:'creditka', name:'Кредитка', color:'#ef4444', initialBalance:0, hidden:false },
    { id:'nam_dolzhny', name:'Нам должны', color:'#60a5fa', initialBalance:0, hidden:false },
    { id:'rs_lesha', name:'р/с Леша', color:'#e5e7eb', initialBalance:0, hidden:false },
    { id:'credit_flat', name:'Кредит квартира', color:'#f97316', initialBalance:0, hidden:false },
    { id:'credit_car', name:'Кредит автомобиль', color:'#f97316', initialBalance:0, hidden:false },
    { id:'visa_lena', name:'Visa Лена Electron', color:'#e5e7eb', initialBalance:0, hidden:false },
    { id:'rs_lena', name:'р/с Лена', color:'#e5e7eb', initialBalance:0, hidden:false },
    { id:'rs_prb', name:'р/с ПРБ', color:'#e5e7eb', initialBalance:0, hidden:false },
    { id:'trast', name:'Траст', color:'#a855f7', initialBalance:0, hidden:false },
    { id:'pereezd', name:'Переезд', color:'#9ca3af', initialBalance:0, hidden:false },
    { id:'prb_lesha', name:'ПРБ Леша', color:'#e5e7eb', initialBalance:0, hidden:false },
    { id:'psb', name:'Промсвязьбанк', color:'#e5e7eb', initialBalance:0, hidden:false },
    { id:'vtb', name:'ВТБ', color:'#60a5fa', initialBalance:0, hidden:false },
    { id:'otdat', name:'Отдать', color:'#f59e0b', initialBalance:0, hidden:false },
    { id:'tink_plat', name:'Тинькоф Платинум', color:'#eab308', initialBalance:0, hidden:false },
    { id:'alfa_credit', name:'Альфа Кредитка', color:'#ef4444', initialBalance:0, hidden:false },
    { id:'broker_tink', name:'Брокер Тинькоф', color:'#eab308', initialBalance:0, hidden:false },
    { id:'tink_ip', name:'Тинькоф ИП Назаров', color:'#f59e0b', initialBalance:0, hidden:false },
    { id:'credit_ip', name:'Кредит ИП', color:'#f97316', initialBalance:0, hidden:false },
    { id:'avtokredit', name:'Автокредит', color:'#f97316', initialBalance:0, hidden:false },
    { id:'ip_creditka', name:'ИП Кредитка', color:'#ef4444', initialBalance:0, hidden:false },
    { id:'fresh_air', name:'Свежий воздух', color:'#9ca3af', initialBalance:0, hidden:false },
    { id:'tink_black', name:'Тинькоф Блек', color:'#eab308', initialBalance:0, hidden:false },
    { id:'tochka', name:'ТОЧКА', color:'#e5e7eb', initialBalance:0, hidden:false },
    { id:'filter_acc', name:'Фильтр', color:'#e5e7eb', initialBalance:0, hidden:false }
  ];
}

function defaultCategories() {
  return {
    expense: [
      '%','Вредные привычки','Дача','Детский сад','Здоровье',
      'Квартира Фамилия','Квартплата П','Квартплата СА','Квартплата Фамилия',
      'Командировка личные','Машина','Одежда','Отдых','Подарки и прочее',
      'Продукты','Проезд','Прочее','Ремонт','Связь','Техника','Хозтовары'
    ],
    income: [
      'Аренда','Ветеранские','ЗП РЗМК','ЗПИ','ЗПЭ',
      'Зарплата Лена','Командировки','Проценты по вкладу','Прочее'
    ],
    invest: [
      'Акции','Алмазка','Аренда','Бизиборд','Гараж','Консультант',
      'Металлоконструкции','Обучение','П18','Парковка','Сетка','Фильтр'
    ],
    debt: [
      'Долг я взял','Долг я дал','Кредит квартира','Кредит машина'
    ]
  };
}

function defaultData() {
  return {
    accounts: defaultAccounts(),
    categories: defaultCategories(),
    transactions: [],
    templates: [],
    settings: { pin: '' }
  };
}

function normalizeState(d) {
  if (!d.accounts) d.accounts = defaultAccounts();
  else {
    const def = defaultAccounts();
    d.accounts.forEach(a => {
      if (typeof a.initialBalance !== 'number') a.initialBalance = 0;
      if (typeof a.hidden !== 'boolean') a.hidden = false;
    });
    def.forEach(a => {
      if (!d.accounts.find(x => x.id === a.id || x.name === a.name)) d.accounts.push(a);
    });
  }
  if (!d.categories) d.categories = defaultCategories();
  else {
    const defC = defaultCategories();
    Object.keys(defC).forEach(g => {
      if (!d.categories[g]) d.categories[g] = [];
      defC[g].forEach(c => { if (!d.categories[g].includes(c)) d.categories[g].push(c); });
    });
  }
  if (!Array.isArray(d.transactions)) d.transactions = [];
  if (!Array.isArray(d.templates)) d.templates = [];
  if (!d.settings) d.settings = { pin: '' };
  if (typeof d.settings.pin !== 'string') d.settings.pin = '';
  return d;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
      || localStorage.getItem('fin_app_v4')
      || localStorage.getItem('fin_app_v3')
      || localStorage.getItem('fin_app_v2');
    if (raw) return normalizeState(JSON.parse(raw));
  } catch(e) {}
  return defaultData();
}
let state = loadState();

function getSnapshots() {
  try {
    const raw = localStorage.getItem(SNAPSHOT_KEY);
    if (raw) { const arr = JSON.parse(raw); if (Array.isArray(arr)) return arr; }
  } catch(e) {}
  return [];
}
function saveSnapshots(arr) {
  try { localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(arr.slice(0, 5))); } catch(e) {}
}
let lastAutoSnap = 0;
function pushSnapshot(label) {
  const snaps = getSnapshots();
  const copy = JSON.parse(JSON.stringify(state));
  snaps.unshift({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2,4),
    time: new Date().toLocaleString('ru-RU'),
    label: label || 'Авто',
    txCount: state.transactions.length,
    data: copy
  });
  saveSnapshots(snaps);
  lastAutoSnap = Date.now();
}
function saveState(reason) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (reason === 'critical') { pushSnapshot('Перед изменением'); return; }
  if (!lastAutoSnap || Date.now() - lastAutoSnap > 10 * 60 * 1000) {
    pushSnapshot('Авто');
  }
}

let filter = { from: '', to: '', op: 'all', accounts: [], categories: [] };
const GROUP_LABELS = { expense:'Расход', income:'Доход', invest:'Инвестиции', debt:'Долг' };

function fmt(n) {
  const abs = Math.abs(n);
  const s = new Intl.NumberFormat('ru-RU', { minimumFractionDigits:2, maximumFractionDigits:2 }).format(abs);
  return (n < 0 ? '-' : '') + s + ' руб.';
}
function fmtPlain(n) {
  return new Intl.NumberFormat('ru-RU', { minimumFractionDigits:2, maximumFractionDigits:2 }).format(n);
}
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
function todayStr() { const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function nowTime() { const d=new Date(); return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); }
function uid() { return Date.now().toString(36)+Math.random().toString(36).slice(2,6); }
function getAccount(id) { return state.accounts.find(a => a.id === id) || {name:'?', color:'#888', initialBalance:0, hidden:false}; }

let toastTimer = null;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2000);
}

function txSignedAmount(t) {
  if (t.kind === 'transfer') return 0;
  if (t.group === 'expense') return -Math.abs(t.amount);
  if (t.group === 'income') return Math.abs(t.amount);
  return (t.sign || 1) * Math.abs(t.amount);
}

function accountBalance(accId) {
  const acc = state.accounts.find(a => a.id === accId);
  let bal = acc ? (acc.initialBalance || 0) : 0;
  for (const t of state.transactions) {
    if (t.kind === 'transfer') {
      if (t.accountId === accId) bal -= Math.abs(t.amount);
      if (t.toAccountId === accId) bal += Math.abs(t.amount);
    } else if (t.accountId === accId) {
      bal += txSignedAmount(t);
    }
  }
  return bal;
}

function totalActiveBalance() {
  return state.accounts.filter(a => !a.hidden).reduce((s,a) => s + accountBalance(a.id), 0);
}

function isFilterActive() {
  return !!(filter.from || filter.to || filter.op !== 'all' || filter.accounts.length || filter.categories.length);
}

function matchesFilter(t) {
  if (filter.from && t.date < filter.from) return false;
  if (filter.to && t.date > filter.to) return false;
  if (filter.op !== 'all') {
    if (filter.op === 'transfer') { if (t.kind !== 'transfer') return false; }
    else {
      if (t.kind === 'transfer' || t.group !== filter.op) return false;
    }
  }
  if (filter.accounts.length) {
    const ok = filter.accounts.includes(t.accountId) || (t.toAccountId && filter.accounts.includes(t.toAccountId));
    if (!ok) return false;
  }
  if (filter.categories.length) {
    if (!t.category || !filter.categories.includes(t.category)) return false;
  }
  return true;
}

function render() {
  document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === currentTab));
  document.getElementById('filterBtn').classList.toggle('active', isFilterActive());
  document.getElementById('lockNowBtn').style.display = state.settings.pin ? 'inline-block' : 'none';
  const app = document.getElementById('app');
  if (currentTab === 'ops') renderOps(app);
  else if (currentTab === 'templates') renderTemplates(app);
  else if (currentTab === 'accounts') renderAccounts(app);
  else if (currentTab === 'cats') renderCats(app);
  else if (currentTab === 'reports') renderReports(app);
  else renderSettings(app);
}

function filterSummaryHtml() {
  if (!isFilterActive()) return '';
  const parts = [];
  if (filter.from || filter.to) parts.push(`${filter.from ? filter.from.split('-').reverse().join('.') : '...'} — ${filter.to ? filter.to.split('-').reverse().join('.') : '...'}`);
  if (filter.op !== 'all') parts.push(filter.op === 'transfer' ? 'Переводы' : GROUP_LABELS[filter.op]);
  if (filter.accounts.length) parts.push('счетов: ' + filter.accounts.length);
  if (filter.categories.length) parts.push('категорий: ' + filter.categories.length);
  return `<div class="filter-bar"><span>Отбор: ${parts.join(' • ')}</span><button class="small-btn" id="clearFilterBar">Сбросить</button></div>`;
}

function bindFilterBar(app) {
  const b = app.querySelector('#clearFilterBar');
  if (b) b.onclick = () => { filter = { from:'', to:'', op:'all', accounts:[], categories:[] }; render(); };
}

function renderOps(app) {
  document.getElementById('topTitle').textContent = 'Операции';
  document.getElementById('topSub').textContent = 'Все счета';

  const allSorted = [...state.transactions]
    .filter(matchesFilter)
    .sort((a,b) => (b.date + ' ' + (b.time||'')).localeCompare(a.date + ' ' + (a.time||'')) || b.id.localeCompare(a.id));

  let html = filterSummaryHtml();
  if (!allSorted.length) {
    html += `<div class="empty">Операций по выбранному отбору нет.<br>Нажми «+» или «Отбор», чтобы изменить условия.</div>`;
    app.innerHTML = html;
    bindFilterBar(app);
    return;
  }
  const byDate = {};
  allSorted.forEach(t => { (byDate[t.date] = byDate[t.date] || []).push(t); });
  for (const date of Object.keys(byDate)) {
    const dObj = new Date(date + 'T00:00:00');
    const label = dObj.toLocaleDateString('ru-RU', { day:'numeric', month:'long', year:'numeric', weekday:'long' });
    html += `<div class="date-header">${label}</div>`;
    for (const t of byDate[date]) {
      if (t.kind === 'transfer') {
        const from = getAccount(t.accountId), to = getAccount(t.toAccountId);
        const timeStr = `${t.date.split('-').reverse().join('.')} ${t.time||''}`;
        html += `
          <div class="op-card" data-id="${t.id}">
            <div class="op-top"><span class="op-account" style="color:${from.color}">${esc(from.name)}</span><span class="op-time">${timeStr}</span></div>
            <div class="op-mid"><span class="op-icon" style="color:#f87171">↘</span><span class="op-note">${esc(t.note||'Перевод')}</span></div>
            <div class="op-bottom"><span class="op-cat">Перевод</span><span class="op-amount transfer-neg">${fmt(-Math.abs(t.amount))}</span></div>
          </div>
          <div class="op-card" data-id="${t.id}">
            <div class="op-top"><span class="op-account" style="color:${to.color}">${esc(to.name)}</span><span class="op-time">${timeStr}</span></div>
            <div class="op-mid"><span class="op-icon" style="color:#60a5fa">↗</span><span class="op-note">${esc(t.note||'Перевод')}</span></div>
            <div class="op-bottom"><span class="op-cat">Перевод</span><span class="op-amount transfer-pos">${fmt(Math.abs(t.amount))}</span></div>
          </div>`;
      } else {
        const acc = getAccount(t.accountId);
        const signed = txSignedAmount(t);
        const isNeg = signed < 0;
        const icon = isNeg ? '⊖' : '⊕';
        const iconColor = isNeg ? '#ef4444' : '#60a5fa';
        const timeStr = `${t.date.split('-').reverse().join('.')} ${t.time||''}`;
        html += `
          <div class="op-card" data-id="${t.id}" style="border-left-color:${acc.color}">
            <div class="op-top"><span class="op-account" style="color:${acc.color}">${esc(acc.name)}</span><span class="op-time">${timeStr}</span></div>
            <div class="op-mid"><span class="op-icon" style="color:${iconColor}">${icon}</span><span class="op-note">${esc(t.note||'')}</span></div>
            <div class="op-bottom"><span class="op-cat">${esc(t.category || GROUP_LABELS[t.group])}</span><span class="op-amount ${isNeg?'neg':'pos'}">${isNeg?'':'+'}${fmt(signed)}</span></div>
          </div>`;
      }
    }
  }
  app.innerHTML = html;
  bindFilterBar(app);
  app.querySelectorAll('.op-card').forEach(el => el.onclick = () => openActionMenu(el.dataset.id));
}

function renderTemplates(app) {
  document.getElementById('topTitle').textContent = 'Шаблоны';
  document.getElementById('topSub').textContent = 'Быстрое добавление операций';
  if (!state.templates.length) {
    app.innerHTML = `<div class="empty">Шаблонов пока нет.<br>Открой любую операцию → «Создать шаблон операции».</div>`;
    return;
  }
  let html = '';
  state.templates.forEach(tpl => {
    const acc = getAccount(tpl.accountId);
    const signed = txSignedAmount(tpl);
    html += `<div class="tpl-card" style="border-left-color:${acc.color}">
      <div class="tpl-info">
        <div class="tpl-title"><span class="badge" style="background:${acc.color}"></span>${esc(acc.name)} • ${esc(tpl.category || GROUP_LABELS[tpl.group])}</div>
        <div class="tpl-sub">${esc(tpl.note || GROUP_LABELS[tpl.group])}</div>
      </div>
      <div class="tpl-amt" style="color:${signed<0?'#ef4444':'#eab308'}">${fmt(signed)}</div>
      <button class="small-btn" data-del-tpl="${tpl.id}">✕</button>
    </div>`;
  });
  app.innerHTML = html;
  app.querySelectorAll('.tpl-card').forEach(el => el.onclick = e => {
    if (e.target.dataset.delTpl) return;
    const idx = [...app.querySelectorAll('.tpl-card')].indexOf(el);
    const tpl = state.templates[idx];
    if (tpl) openAddTxModal(tpl.group, tpl);
  });
  app.querySelectorAll('[data-del-tpl]').forEach(btn => btn.onclick = e => {
    e.stopPropagation();
    const id = btn.dataset.delTpl;
    if (!confirm('Удалить шаблон?')) return;
    state.templates = state.templates.filter(x => x.id !== id);
    saveState(); render();
  });
}

function openActionMenu(id) {
  const t = state.transactions.find(x => x.id === id);
  if (!t) return;
  const modal = document.getElementById('actionModal');
  const menu = document.getElementById('actionMenu');
  if (t.kind === 'transfer') {
    menu.innerHTML = `
      <div class="action-menu-title">Перевод между счетами</div>
      <button data-act="edit-transfer"><span class="ic">✏️</span>Изменить</button>
      <button data-act="copy"><span class="ic">📋</span>Скопировать операцию</button>
      <button data-act="delete" class="danger"><span class="ic">🗑</span>Удалить</button>
    `;
  } else {
    menu.innerHTML = `
      <div class="action-menu-title">${esc(t.category || GROUP_LABELS[t.group])} • ${fmt(txSignedAmount(t))}</div>
      <button data-act="add"><span class="ic">➕</span>Добавить</button>
      <button data-act="edit"><span class="ic">✏️</span>Изменить</button>
      <button data-act="copy"><span class="ic">📋</span>Скопировать операцию</button>
      <button data-act="transfer"><span class="ic">⇄</span>Перевод</button>
      <button data-act="template"><span class="ic">🧩</span>Создать шаблон операции</button>
      <button data-act="delete" class="danger"><span class="ic">🗑</span>Удалить</button>
    `;
  }
  modal.classList.add('open');
  menu.querySelectorAll('button').forEach(btn => btn.onclick = () => {
    const act = btn.dataset.act;
    modal.classList.remove('open');
    if (act === 'add') {
      openAddTxModal(t.group, { accountId: t.accountId, category: t.category, note: t.note, amount: t.amount, sign: t.sign });
    } else if (act === 'edit') {
      openEditTxModalDirect(id);
    } else if (act === 'edit-transfer') {
      openEditTransferModal(id);
    } else if (act === 'copy') {
      if (t.kind === 'transfer') {
        openTransferModal({ fromId: t.accountId, toId: t.toAccountId, amount: t.amount, note: t.note || '' });
      } else {
        openAddTxModal(t.group, {
          group: t.group, accountId: t.accountId, category: t.category,
          amount: t.amount, note: t.note || '', sign: t.sign || (t.group==='income'?1:-1),
          date: todayStr(), time: nowTime(), isCopy: true
        });
      }
    } else if (act === 'transfer') {
      openTransferModal({ fromId: t.accountId, amount: t.amount, note: t.note || '' });
    } else if (act === 'template') {
      state.templates.push({
        id: uid(), group: t.group, accountId: t.accountId,
        category: t.category, amount: t.amount, note: t.note || '', sign: t.sign || 1
      });
      saveState(); toast('Шаблон сохранён');
    } else if (act === 'delete') {
      if (!confirm('Удалить операцию?')) return;
      pushSnapshot('Перед удалением');
      state.transactions = state.transactions.filter(x => x.id !== id);
      saveState(); render(); toast('Удалено');
    }
  });
}

/* ================= ACCOUNTS & REORDER ================= */
let showHiddenAccounts = false;

function moveAccount(accId, dir) {
  const idx = state.accounts.findIndex(a => a.id === accId);
  if (idx === -1) return;
  const current = state.accounts[idx];
  let targetIdx = idx + dir;
  while (targetIdx >= 0 && targetIdx < state.accounts.length && state.accounts[targetIdx].hidden !== current.hidden) {
    targetIdx += dir;
  }
  if (targetIdx < 0 || targetIdx >= state.accounts.length) return;
  const tmp = state.accounts[idx];
  state.accounts[idx] = state.accounts[targetIdx];
  state.accounts[targetIdx] = tmp;
  saveState();
  render();
}

function renderAccounts(app) {
  document.getElementById('topTitle').textContent = 'Счета';
  document.getElementById('topSub').textContent = 'Нажми на счёт для изменения, ▲▼ для порядка';
  const active = state.accounts.filter(a => !a.hidden);
  const hidden = state.accounts.filter(a => a.hidden);

  let html = `<div class="total-card"><div class="lbl">Всего денег по счетам</div><div class="val">${fmt(totalActiveBalance())}</div></div>`;
  active.forEach(a => {
    const bal = accountBalance(a.id);
    html += `<div class="card acc-row" data-acc-id="${a.id}">
      <div style="flex:1;min-width:0;">
        <div><span class="badge" style="background:${a.color}"></span><b>${esc(a.name)}</b></div>
        ${a.initialBalance ? `<div class="muted" style="margin-left:16px;">нач. остаток: ${fmt(a.initialBalance)}</div>` : ''}
      </div>
      <div class="acc-right">
        <div class="mono" style="font-weight:700;color:${bal<0?'#ef4444':'#e5e7eb'}">${fmt(bal)}</div>
        <div class="move-btns">
          <button class="move-btn" data-move="-1" data-id="${a.id}" title="Выше">▲</button>
          <button class="move-btn" data-move="1" data-id="${a.id}" title="Ниже">▼</button>
        </div>
      </div>
    </div>`;
  });

  if (hidden.length) {
    html += `<button class="small-btn" id="toggleHiddenBtn" style="width:100%;margin:6px 0;padding:8px;">${showHiddenAccounts ? 'Скрыть закрытые счета' : 'Показать скрытые счета (' + hidden.length + ')'}</button>`;
    if (showHiddenAccounts) {
      hidden.forEach(a => {
        const bal = accountBalance(a.id);
        html += `<div class="card acc-row hidden-acc" data-acc-id="${a.id}">
          <div style="flex:1;min-width:0;">
            <div><span class="badge" style="background:${a.color}"></span><b>${esc(a.name)}</b> <span class="muted">(скрыт)</span></div>
          </div>
          <div class="acc-right">
            <div class="mono" style="font-weight:700;">${fmt(bal)}</div>
            <div class="move-btns">
              <button class="move-btn" data-move="-1" data-id="${a.id}" title="Выше">▲</button>
              <button class="move-btn" data-move="1" data-id="${a.id}" title="Ниже">▼</button>
            </div>
          </div>
        </div>`;
      });
    }
  }

  html += `<button class="save-btn" id="addAccBtn" style="margin-top:8px;">+ Добавить счёт</button>`;
  app.innerHTML = html;
  app.querySelector('#addAccBtn').onclick = () => openAccountModal(null);
  const tgl = app.querySelector('#toggleHiddenBtn');
  if (tgl) tgl.onclick = () => { showHiddenAccounts = !showHiddenAccounts; render(); };
  app.querySelectorAll('.acc-row').forEach(el => el.onclick = () => openAccountModal(el.dataset.accId));
  app.querySelectorAll('.move-btn').forEach(btn => btn.onclick = e => {
    e.stopPropagation();
    moveAccount(btn.dataset.id, Number(btn.dataset.move));
  });
}

function openAccountModal(accId) {
  const acc = accId ? state.accounts.find(a => a.id === accId) : null;
  const c = document.getElementById('modalContent');
  c.innerHTML = `
    <h2>${acc ? 'Счёт: ' + esc(acc.name) : 'Новый счёт'}</h2>
    <div class="field"><label>Название</label><input id="accName" value="${acc ? esc(acc.name) : ''}" placeholder="Например: Наличные"></div>
    <div class="field"><label>Цвет</label><input type="color" id="accColor" value="${acc ? acc.color : '#60a5fa'}" style="height:42px;"></div>
    <div class="field"><label>Начальный остаток (руб.)</label><input type="number" id="accInit" step="0.01" value="${acc ? (acc.initialBalance || 0) : 0}" placeholder="0.00"></div>
    ${acc ? `<div class="field"><label><input type="checkbox" id="accHidden" ${acc.hidden ? 'checked' : ''} style="width:auto;margin-right:8px;">Скрыть счёт (не показывать в выборе и общем балансе)</label></div>` : ''}
    <button class="save-btn" id="ok">${acc ? 'Сохранить' : 'Добавить'}</button>
    ${acc ? `<button class="del-btn" id="delAcc">Удалить счёт</button>` : ''}
    <button class="cancel-btn" onclick="closeModal()">Отмена</button>
  `;
  c.querySelector('#ok').onclick = () => {
    const name = c.querySelector('#accName').value.trim();
    const color = c.querySelector('#accColor').value;
    const init = parseFloat(c.querySelector('#accInit').value) || 0;
    if (!name) return;
    if (acc) {
      acc.name = name; acc.color = color; acc.initialBalance = init;
      if (c.querySelector('#accHidden')) acc.hidden = c.querySelector('#accHidden').checked;
    } else {
      state.accounts.push({ id: uid(), name, color, initialBalance: init, hidden: false });
    }
    saveState(); closeModal(); render();
  };
  if (acc) {
    c.querySelector('#delAcc').onclick = () => {
      const used = state.transactions.some(t => t.accountId === acc.id || t.toAccountId === acc.id);
      if (used) { alert('По счёту есть операции. Удалить нельзя — можно только скрыть.'); return; }
      if (!confirm('Удалить счёт?')) return;
      state.accounts = state.accounts.filter(a => a.id !== acc.id);
      saveState(); closeModal(); render();
    };
  }
  openModal();
}

/* ================= CATEGORIES ================= */
function renderCats(app) {
  document.getElementById('topTitle').textContent = 'Категории';
  document.getElementById('topSub').textContent = 'Справочник по группам';
  let html = '';
  ['debt','income','invest','expense'].forEach(g => {
    html += `<div class="group-header"><span>${GROUP_LABELS[g]}</span><span class="muted">${state.categories[g].length}</span></div>`;
    html += `<div class="card" style="padding:0;overflow:hidden;">`;
    state.categories[g].forEach((c, idx) => {
      html += `<div class="cat-row"><span>${esc(c)}</span><button class="small-btn" data-del-cat="${g}|${idx}">✕</button></div>`;
    });
    html += `<div class="cat-row"><input id="newCat_${g}" placeholder="Новая категория..." style="flex:1;background:#262626;border:1px solid #444;color:#fff;padding:6px;border-radius:6px;margin-right:6px;"><button class="small-btn" data-add-cat="${g}">+</button></div>`;
    html += `</div>`;
  });
  app.innerHTML = html;
  app.querySelectorAll('[data-del-cat]').forEach(b => b.onclick = () => {
    const [g, idx] = b.dataset.delCat.split('|');
    if (!confirm('Удалить категорию «' + state.categories[g][idx] + '»?')) return;
    state.categories[g].splice(Number(idx), 1);
    saveState(); render();
  });
  app.querySelectorAll('[data-add-cat]').forEach(b => b.onclick = () => {
    const g = b.dataset.addCat;
    const inp = app.querySelector('#newCat_' + g);
    const val = inp.value.trim();
    if (!val) return;
    state.categories[g].push(val);
    saveState(); render();
  });
}

/* ================= FILTER ================= */
function openFilterModal() {
  const c = document.getElementById('modalContent');
  let accSel = new Set(filter.accounts);
  let catSel = new Set(filter.categories);
  c.innerHTML = `
    <h2>Отбор</h2>
    <div class="field"><label>Период с</label><input type="date" id="fltFrom" value="${filter.from}"></div>
    <div class="field"><label>Период по</label><input type="date" id="fltTo" value="${filter.to}"></div>
    <div class="field"><label>Операция</label>
      <select id="fltOp">
        <option value="all">Все</option>
        <option value="income">Доход</option>
        <option value="expense">Расход</option>
        <option value="invest">Инвестиции</option>
        <option value="debt">Долг</option>
        <option value="transfer">Переводы</option>
      </select>
    </div>
    <div class="field"><label>Счета (ничего не выбрано = все)</label><div class="check-grid" id="fltAccGrid"></div></div>
    <div class="field"><label>Категории (ничего не выбрано = все)</label><div class="check-grid" id="fltCatGrid"></div></div>
    <button class="save-btn" id="fltApply">Применить</button>
    <button class="del-btn" id="fltReset">Сбросить отбор</button>
    <button class="cancel-btn" onclick="closeModal()">Отмена</button>
  `;
  c.querySelector('#fltOp').value = filter.op;
  c.querySelector('#fltAccGrid').innerHTML = state.accounts.map(a =>
    `<label class="check-item"><input type="checkbox" data-acc="${a.id}" ${accSel.has(a.id)?'checked':''}><span>${esc(a.name)}${a.hidden?' (скрыт)':''}</span></label>`
  ).join('');
  let catHtml = '';
  ['debt','income','invest','expense'].forEach(g => {
    state.categories[g].forEach(cat => {
      catHtml += `<label class="check-item"><input type="checkbox" data-cat="${esc(cat)}" ${catSel.has(cat)?'checked':''}><span>${esc(cat)}</span></label>`;
    });
  });
  c.querySelector('#fltCatGrid').innerHTML = catHtml;
  c.querySelector('#fltApply').onclick = () => {
    filter.from = c.querySelector('#fltFrom').value;
    filter.to = c.querySelector('#fltTo').value;
    filter.op = c.querySelector('#fltOp').value;
    filter.accounts = [...c.querySelectorAll('#fltAccGrid input:checked')].map(i => i.dataset.acc);
    filter.categories = [...c.querySelectorAll('#fltCatGrid input:checked')].map(i => i.dataset.cat);
    closeModal(); render();
  };
  c.querySelector('#fltReset').onclick = () => {
    filter = { from:'', to:'', op:'all', accounts:[], categories:[] };
    closeModal(); render();
  };
  openModal();
}

/* ================= REPORTS ================= */
let reportFrom = '', reportTo = '', reportType = 'balance', balanceMode = 'day';
(function initPeriod(){
  const d = new Date();
  const first = new Date(d.getFullYear(), d.getMonth(), 1);
  const last = new Date(d.getFullYear(), d.getMonth()+1, 0);
  const f = x => x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
  reportFrom = f(first); reportTo = f(last);
})();

function renderReports(app) {
  document.getElementById('topTitle').textContent = 'Отчеты';
  document.getElementById('topSub').textContent = 'По счетам и категориям';
  app.innerHTML = `
    <div class="card">
      <div class="row" style="border:none;padding:4px 0;">
        <div style="flex:1"><label class="muted">Период с</label><input type="date" id="repFrom" value="${filter.from || reportFrom}" style="width:100%;background:#262626;border:1px solid #444;color:#fff;padding:6px;border-radius:6px;"></div>
        <div style="flex:1"><label class="muted">по</label><input type="date" id="repTo" value="${filter.to || reportTo}" style="width:100%;background:#262626;border:1px solid #444;color:#fff;padding:6px;border-radius:6px;"></div>
      </div>
      <div class="rep-tabs">
        <button data-rt="balance">1. Баланс по дням</button>
        <button data-rt="acc_cat">2. Счета и категории</button>
        <button data-rt="acc_grp">3. Счета и группы</button>
        <button data-rt="grp_cat">4. По категориям</button>
        <button data-rt="diagram" style="grid-column:span 2;">5. Диаграмма</button>
      </div>
      <div id="balanceModeWrap" style="margin-bottom:8px;display:none;">
        <button class="small-btn" id="modeDay">По дням</button>
        <button class="small-btn" id="modeMonth">По месяцам</button>
      </div>
      <button class="small-btn" id="applyRep" style="width:100%;padding:10px;background:#2563eb;border:none;">Построить отчёт</button>
    </div>
    ${filterSummaryHtml()}
    <div id="reportOut"></div>
  `;
  bindFilterBar(app);
  const setActiveTab = () => {
    app.querySelectorAll('.rep-tabs button').forEach(b => b.classList.toggle('active', b.dataset.rt === reportType));
    app.querySelector('#balanceModeWrap').style.display = (reportType === 'balance') ? 'block' : 'none';
    app.querySelector('#modeDay').classList.toggle('active', balanceMode === 'day');
    app.querySelector('#modeMonth').classList.toggle('active', balanceMode === 'month');
  };
  app.querySelectorAll('.rep-tabs button').forEach(b => b.onclick = () => { reportType = b.dataset.rt; setActiveTab(); build(); });
  app.querySelector('#modeDay').onclick = () => { balanceMode = 'day'; setActiveTab(); build(); };
  app.querySelector('#modeMonth').onclick = () => { balanceMode = 'month'; setActiveTab(); build(); };
  function build() {
    const from = app.querySelector('#repFrom').value;
    const to = app.querySelector('#repTo').value;
    reportFrom = from; reportTo = to;
    drawCurrentReport(app.querySelector('#reportOut'), from, to);
  }
  app.querySelector('#applyRep').onclick = build;
  setActiveTab(); build();
}

function filterTxForReport(from, to) {
  return state.transactions.filter(t => {
    if (t.date < from || t.date > to) return false;
    if (filter.accounts.length) {
      if (!(filter.accounts.includes(t.accountId) || (t.toAccountId && filter.accounts.includes(t.toAccountId)))) return false;
    }
    if (filter.categories.length) {
      if (!t.category || !filter.categories.includes(t.category)) return false;
    }
    if (filter.op !== 'all' && filter.op !== 'transfer' && t.group !== filter.op) return false;
    return true;
  });
}

function reportMetaHtml(from, to) {
  return `<div class="report-meta">
    Период с: ${from.split('-').reverse().join('.')} по: ${to.split('-').reverse().join('.')}<br>
    Операция: ${filter.op === 'all' ? 'Все' : (filter.op === 'transfer' ? 'Переводы' : GROUP_LABELS[filter.op])}<br>
    Валюта: RUB<br>
    Счет: ${filter.accounts.length ? filter.accounts.length + ' выбр.' : 'Все'}<br>
    Категория: ${filter.categories.length ? filter.categories.length + ' выбр.' : 'Все'}
  </div>`;
}

function drawCurrentReport(out, from, to) {
  const txs = filterTxForReport(from, to);
  let html = reportMetaHtml(from, to);
  if (reportType === 'grp_cat') html += buildGroupCatReport(txs);
  else if (reportType === 'acc_grp') html += buildAccGroupReport(txs);
  else if (reportType === 'acc_cat') html += buildAccCatReport(txs);
  else if (reportType === 'balance') html += buildBalanceReport(from, to);
  else if (reportType === 'diagram') html += buildDiagramReport(txs);
  out.innerHTML = html;
}

function buildGroupCatReport(txs) {
  let total = 0;
  let html = `<div class="report-table">`;
  ['expense','income','invest','debt'].forEach(g => {
    const list = txs.filter(t => t.kind !== 'transfer' && t.group === g);
    if (!list.length) return;
    const gTotal = list.reduce((s,t) => s + txSignedAmount(t), 0);
    total += gTotal;
    html += `<div class="report-row group"><span>${GROUP_LABELS[g]}</span><span class="val">${fmtPlain(gTotal)}</span></div>`;
    const byCat = {};
    list.forEach(t => { const c = t.category || 'Прочее'; byCat[c] = (byCat[c]||0) + txSignedAmount(t); });
    Object.entries(byCat).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).forEach(([c,sum]) => {
      html += `<div class="report-row item"><span>${esc(c)}</span><span class="val">${fmtPlain(sum)}</span></div>`;
    });
  });
  html += `<div class="report-row total"><span>Итого:</span><span class="val">${fmtPlain(total)}</span></div></div>`;
  return html;
}

function buildAccGroupReport(txs) {
  const byAcc = {};
  state.accounts.forEach(a => { if ((!a.hidden || filter.accounts.includes(a.id)) && (!filter.accounts.length || filter.accounts.includes(a.id))) byAcc[a.id] = []; });
  txs.forEach(t => {
    if (t.kind === 'transfer') return;
    if (byAcc[t.accountId]) byAcc[t.accountId].push({ group:t.group, amount:txSignedAmount(t) });
  });
  let html = `<div class="report-table">`;
  state.accounts.forEach(a => {
    if (!byAcc[a.id]) return;
    const list = byAcc[a.id];
    if (!list.length) return;
    const accTotal = list.reduce((s,x) => s + x.amount, 0);
    html += `<div class="report-row group"><span>${esc(a.name)}</span><span class="val">${fmtPlain(accTotal)}</span></div>`;
    ['income','invest','expense','debt'].forEach(g => {
      const sub = list.filter(x => x.group === g);
      if (!sub.length) return;
      const sum = sub.reduce((s,x) => s + x.amount, 0);
      html += `<div class="report-row subgroup"><span>${GROUP_LABELS[g]}</span><span class="val">${fmtPlain(sum)}</span></div>`;
    });
  });
  html += `</div>`;
  return html;
}

function buildAccCatReport(txs) {
  const byAcc = {};
  state.accounts.forEach(a => { if ((!a.hidden || filter.accounts.includes(a.id)) && (!filter.accounts.length || filter.accounts.includes(a.id))) byAcc[a.id] = []; });
  txs.forEach(t => {
    if (t.kind === 'transfer') return;
    if (byAcc[t.accountId]) byAcc[t.accountId].push({ group:t.group, category:t.category || 'Прочее', amount:txSignedAmount(t) });
  });
  let html = `<div class="report-table">`;
  state.accounts.forEach(a => {
    if (!byAcc[a.id]) return;
    const list = byAcc[a.id];
    if (!list.length) return;
    const accTotal = list.reduce((s,x) => s + x.amount, 0);
    html += `<div class="report-row group"><span>${esc(a.name)}</span><span class="val">${fmtPlain(accTotal)}</span></div>`;
    ['income','invest','expense','debt'].forEach(g => {
      const sub = list.filter(x => x.group === g);
      if (!sub.length) return;
      const groupLabel = g === 'income' ? 'Доходы' : g === 'expense' ? 'Расходы' : g === 'invest' ? 'Инвестиции' : 'Долг';
      const sum = sub.reduce((s,x) => s + x.amount, 0);
      html += `<div class="report-row subgroup"><span>${groupLabel}</span><span class="val">${fmtPlain(sum)}</span></div>`;
      const byCat = {};
      sub.forEach(x => { byCat[x.category] = (byCat[x.category]||0) + x.amount; });
      Object.entries(byCat).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).forEach(([c,s]) => {
        html += `<div class="report-row item"><span>${esc(c)}</span><span class="val">${fmtPlain(s)}</span></div>`;
      });
    });
  });
  html += `</div>`;
  return html;
}

function buildBalanceReport(from, to) {
  const accs = state.accounts.filter(a => (!a.hidden || filter.accounts.includes(a.id)) && (!filter.accounts.length || filter.accounts.includes(a.id)));
  const dates = [];
  if (balanceMode === 'day') {
    let cur = new Date(from + 'T00:00:00');
    const end = new Date(to + 'T00:00:00');
    while (cur <= end) { dates.push(cur.toISOString().slice(0,10)); cur.setDate(cur.getDate()+1); }
  } else {
    let cur = new Date(from.slice(0,7) + '-01T00:00:00');
    const end = new Date(to.slice(0,7) + '-01T00:00:00');
    while (cur <= end) { dates.push(cur.toISOString().slice(0,7)); cur.setMonth(cur.getMonth()+1); }
  }
  const opening = {};
  accs.forEach(a => opening[a.id] = (a.initialBalance || 0));
  state.transactions.forEach(t => {
    if (t.date >= from) return;
    if (t.kind === 'transfer') {
      if (opening[t.accountId] !== undefined) opening[t.accountId] -= Math.abs(t.amount);
      if (opening[t.toAccountId] !== undefined) opening[t.toAccountId] += Math.abs(t.amount);
    } else if (opening[t.accountId] !== undefined) {
      opening[t.accountId] += txSignedAmount(t);
    }
  });
  let html = `<div class="report-table cols">
    <div class="report-row header"><span>Дата</span><span>Счет</span><span>Нач.ост.</span><span>Приход</span><span>Расход</span></div>`;
  let grandIncome = 0, grandExpense = 0;
  dates.forEach(dKey => {
    const rows = [];
    accs.forEach(a => {
      let inc = 0, exp = 0, transferDelta = 0;
      state.transactions.forEach(t => {
        if (balanceMode === 'day' ? t.date !== dKey : !t.date.startsWith(dKey)) return;
        if (t.kind === 'transfer') {
          if (t.accountId === a.id) transferDelta -= Math.abs(t.amount);
          if (t.toAccountId === a.id) transferDelta += Math.abs(t.amount);
        } else if (t.accountId === a.id) {
          const s = txSignedAmount(t);
          if (s >= 0) inc += s; else exp += Math.abs(s);
        }
      });
      if (inc || exp || transferDelta) {
        grandIncome += inc; grandExpense += exp;
        const start = opening[a.id];
        const end = start + inc - exp + transferDelta;
        opening[a.id] = end;
        rows.push({ date:dKey, acc:a.name, start, inc, exp });
      }
    });
    rows.forEach(r => {
      html += `<div class="report-row"><span>${r.date}</span><span>${esc(r.acc)}</span><span>${fmtPlain(r.start)}</span><span>${fmtPlain(r.inc)}</span><span>${fmtPlain(r.exp)}</span></div>`;
    });
  });
  html += `<div class="report-row total"><span>Итого оборот</span><span></span><span></span><span>${fmtPlain(grandIncome)}</span><span>${fmtPlain(grandExpense)}</span></div></div>`;
  return html;
}

function buildDiagramReport(txs) {
  const expenses = txs.filter(t => t.kind !== 'transfer' && txSignedAmount(t) < 0);
  const byCat = {};
  let total = 0;
  expenses.forEach(t => {
    const s = Math.abs(txSignedAmount(t));
    byCat[t.category || 'Прочее'] = (byCat[t.category || 'Прочее'] || 0) + s;
    total += s;
  });
  const entries = Object.entries(byCat).sort((a,b)=>b[1]-a[1]);
  if (!entries.length) return `<div class="empty">Нет расходных операций за период</div>`;
  const colors = ['#60a5fa','#f87171','#fbbf24','#34d399','#a78bfa','#f472b6','#fb923c','#2dd4bf','#94a3b8'];
  let acc = 0;
  const r = 70, cx = 100, cy = 100;
  const circles = entries.map(([cat, sum], i) => {
    const frac = sum / total;
    const dash = frac * 2 * Math.PI * r;
    const gap = 2 * Math.PI * r - dash;
    const offset = -acc;
    acc += dash;
    const color = colors[i % colors.length];
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="24" stroke-dasharray="${dash} ${gap}" stroke-dashoffset="${offset}" transform="rotate(-90 ${cx} ${cy})"/>`;
  }).join('');
  const legend = entries.map(([cat,sum], i) =>
    `<div class="legend-item"><span><span class="dot" style="background:${colors[i%colors.length]}"></span>${esc(cat)}</span><span>${fmt(sum)} (${(sum/total*100).toFixed(1)}%)</span></div>`
  ).join('');
  return `<div class="diagram-wrap">
    <svg width="200" height="200" viewBox="0 0 200 200">${circles}
      <text x="100" y="96" text-anchor="middle" fill="#9ca3af" font-size="11">Расходы</text>
      <text x="100" y="112" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">${fmtPlain(total)}</text>
    </svg>
    <div class="legend">${legend}</div>
  </div>`;
}

/* ================= SETTINGS & BACKUPS & PIN ================= */
function renderSettings(app) {
  document.getElementById('topTitle').textContent = 'База данных';
  document.getElementById('topSub').textContent = 'Сохранение, PIN и резервные копии';
  const snaps = getSnapshots();
  let snapHtml = '';
  if (!snaps.length) snapHtml = `<div class="empty" style="padding:12px;">Снимков пока нет</div>`;
  else {
    snapHtml = `<div class="card" style="padding:0;overflow:hidden;">` + snaps.map((s, i) => `
      <div class="snap-item">
        <div>
          <div><b>${esc(s.label || 'Снимок')}</b></div>
          <div class="snap-meta">${esc(s.time)} • операций: ${s.txCount}</div>
        </div>
        <button class="small-btn" data-restore-snap="${i}">Откатить</button>
      </div>`).join('') + `</div>`;
  }

  app.innerHTML = `
    <div class="card">
      <button class="save-btn" id="expJson">📥 Архив базы (JSON)</button>
      <button class="save-btn" id="expCsv" style="background:#374151;margin-top:8px;">📊 Экспорт в Excel (CSV)</button>
      <button class="save-btn" id="impBtn" style="background:#374151;margin-top:8px;">📤 Восстановить из JSON</button>
      <button class="save-btn" id="pinBtn" style="background:#374151;margin-top:8px;">${state.settings.pin ? '🔓 Изменить / снять PIN' : '🔒 Установить PIN-код'}</button>
      <button class="del-btn" id="clearBtn" style="margin-top:12px;">🗑 Очистить все операции</button>
      <input type="file" id="fileIn" accept=".json" style="display:none">
    </div>
    <div class="group-header"><span>Локальные снимки (макс. 5)</span><button class="small-btn" id="makeSnapBtn">+ Снимок</button></div>
    ${snapHtml}
    <div class="muted" style="text-align:center;padding:10px;">
      Счетов: ${state.accounts.length} • Операций: ${state.transactions.length} • Шаблонов: ${state.templates.length}
    </div>
  `;
  app.querySelector('#expJson').onclick = () => download(JSON.stringify(state, null, 2), `finance_backup_${todayStr()}.json`, 'application/json');
  app.querySelector('#expCsv').onclick = () => {
    const rows = [['Дата','Время','Тип','Счет','Категория','Сумма','Комментарий']];
    state.transactions.forEach(t => {
      if (t.kind === 'transfer') {
        rows.push([t.date, t.time, 'Перевод', getAccount(t.accountId).name + ' → ' + getAccount(t.toAccountId).name, '', -Math.abs(t.amount), t.note||'']);
      } else {
        rows.push([t.date, t.time, GROUP_LABELS[t.group], getAccount(t.accountId).name, t.category||'', txSignedAmount(t), t.note||'']);
      }
    });
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(';')).join('\n');
    download('\uFEFF' + csv, `finance_${todayStr()}.csv`, 'text/csv;charset=utf-8');
  };
  app.querySelector('#impBtn').onclick = () => app.querySelector('#fileIn').click();
  app.querySelector('#fileIn').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = ev => {
      try {
        const d = JSON.parse(ev.target.result);
        if (!d.accounts || !d.transactions) throw 0;
        if (!confirm('Заменить текущие данные?')) return;
        pushSnapshot('Перед импортом');
        state = normalizeState(d);
        saveState(); render();
        toast('Импорт завершён');
      } catch { alert('Неверный файл'); }
    };
    r.readAsText(f);
  };
  app.querySelector('#pinBtn').onclick = openPinModal;
  app.querySelector('#clearBtn').onclick = () => {
    if (!confirm('Удалить все операции?')) return;
    pushSnapshot('Перед очисткой');
    state.transactions = []; saveState(); render();
  };
  app.querySelector('#makeSnapBtn').onclick = () => { pushSnapshot('Ручной'); render(); toast('Снимок сохранён'); };
  app.querySelectorAll('[data-restore-snap]').forEach(b => b.onclick = () => {
    const idx = Number(b.dataset.restoreSnap);
    const snapsNow = getSnapshots();
    if (!snapsNow[idx]) return;
    if (!confirm('Откатить базу к снимку «' + (snapsNow[idx].label || '') + '» (' + snapsNow[idx].time + ')?')) return;
    const currentCopy = JSON.parse(JSON.stringify(state));
    state = normalizeState(snapsNow[idx].data);
    const upd = getSnapshots();
    upd.unshift({
      id: uid(), time: new Date().toLocaleString('ru-RU'),
      label: 'Перед откатом', txCount: currentCopy.transactions.length, data: currentCopy
    });
    saveSnapshots(upd);
    saveState(); render(); toast('База восстановлена');
  });
}
function download(content, name, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], {type}));
  a.download = name; a.click();
}

/* ================= PIN MODAL & LOCK ================= */
function openPinModal() {
  const c = document.getElementById('modalContent');
  const hasPin = !!state.settings.pin;
  c.innerHTML = `
    <h2>${hasPin ? 'Изменить / снять PIN' : 'Установить PIN-код'}</h2>
    ${hasPin ? `<div class="field"><label>Текущий PIN</label><input type="password" inputmode="numeric" maxlength="4" id="curPin"></div>` : ''}
    <div class="field"><label>Новый PIN (4 цифры; оставь пустым, чтобы снять)</label><input type="password" inputmode="numeric" maxlength="4" id="newPin"></div>
    <button class="save-btn" id="ok">Сохранить</button>
    <button class="cancel-btn" onclick="closeModal()">Отмена</button>
  `;
  c.querySelector('#ok').onclick = () => {
    if (hasPin) {
      const cur = c.querySelector('#curPin').value;
      if (cur !== state.settings.pin) { alert('Неверный текущий PIN'); return; }
    }
    const nw = c.querySelector('#newPin').value.trim();
    if (nw && !/^\d{4}$/.test(nw)) { alert('PIN должен быть из 4 цифр'); return; }
    state.settings.pin = nw;
    saveState(); closeModal(); render();
    toast(nw ? 'PIN установлен' : 'PIN снят');
  };
  openModal();
}

function showPinLock() {
  const ov = document.getElementById('pinOverlay');
  const inp = document.getElementById('pinInput');
  document.getElementById('pinErr').textContent = '';
  inp.value = '';
  ov.classList.add('open');
  setTimeout(() => inp.focus(), 100);
}
function hidePinLock() { document.getElementById('pinOverlay').classList.remove('open'); }
function tryUnlock() {
  const inp = document.getElementById('pinInput');
  if (inp.value === state.settings.pin) {
    hidePinLock();
  } else {
    document.getElementById('pinErr').textContent = 'Неверный PIN';
    inp.value = '';
    inp.focus();
  }
}

/* ================= MODALS ADD/EDIT ================= */
function openModal() { document.getElementById('modal').classList.add('open'); }
function closeModal() { document.getElementById('modal').classList.remove('open'); }

function openAddTxModal(presetGroup, preset) {
  const c = document.getElementById('modalContent');
  const activeAccs = state.accounts.filter(a => !a.hidden || (preset && preset.accountId === a.id));
  const accList = activeAccs.length ? activeAccs : state.accounts;
  let group = (preset && preset.group) || presetGroup || 'expense';
  let sign = (preset && preset.sign) || (group === 'income' ? 1 : (group === 'expense' ? -1 : 1));
  let selectedCat = (preset && preset.category) || '';

  c.innerHTML = `
    <h2>${preset && preset.isCopy ? 'Копия операции' : 'Новая операция'}</h2>
    <div class="type-grid" id="typeGrid"></div>
    <div class="field" id="signField"></div>
    <div class="field"><label>Сумма</label><input type="number" id="amount" inputmode="decimal" step="0.01" min="0" placeholder="0.00" value="${preset && preset.amount ? preset.amount : ''}"></div>
    <div class="field"><label>Счёт</label><select id="accSel"></select></div>
    <div class="field"><label>Категория</label><div class="cat-list" id="catList"></div></div>
    <div class="field"><label>Комментарий</label><input id="note" placeholder="Например: зел сад 380 оптим" value="${preset && preset.note ? esc(preset.note) : ''}"></div>
    <div class="row" style="border:none;">
      <div style="flex:1"><label class="muted">Дата</label><input type="date" id="date" value="${preset && preset.date ? preset.date : todayStr()}" style="width:100%;background:#262626;border:1px solid #444;color:#fff;padding:8px;border-radius:8px;"></div>
      <div style="flex:1"><label class="muted">Время</label><input type="time" id="time" value="${preset && preset.time ? preset.time : nowTime()}" style="width:100%;background:#262626;border:1px solid #444;color:#fff;padding:8px;border-radius:8px;"></div>
    </div>
    <button class="save-btn" id="ok">Сохранить</button>
    <button class="cancel-btn" onclick="closeModal()">Отмена</button>
  `;
  function refresh() {
    c.querySelector('#typeGrid').innerHTML = ['expense','income','invest','debt'].map(g =>
      `<button data-g="${g}" class="${g===group?'active':''}">${GROUP_LABELS[g]}</button>`).join('');
    c.querySelectorAll('#typeGrid button').forEach(b => b.onclick = () => {
      group = b.dataset.g; sign = group === 'income' ? 1 : (group === 'expense' ? -1 : 1); selectedCat = ''; refresh();
    });
    if (group === 'invest' || group === 'debt') {
      c.querySelector('#signField').innerHTML = `<label>Знак операции</label>
        <select id="signSel" style="width:100%;padding:10px;background:#262626;border:1px solid #444;color:#fff;border-radius:8px;">
          <option value="1" ${sign>0?'selected':''}>Приход (+)</option>
          <option value="-1" ${sign<0?'selected':''}>Расход (-)</option>
        </select>`;
      c.querySelector('#signSel').onchange = e => sign = Number(e.target.value);
    } else c.querySelector('#signField').innerHTML = '';

    c.querySelector('#accSel').innerHTML = accList.map(a =>
      `<option value="${a.id}" ${preset && preset.accountId === a.id ? 'selected' : ''}>${esc(a.name)}${a.hidden?' (скрыт)':''}</option>`).join('');

    const cats = state.categories[group] || [];
    c.querySelector('#catList').innerHTML = cats.map(cat =>
      `<div class="cat-opt ${cat===selectedCat?'selected':''}" data-cat="${esc(cat)}">${esc(cat)}</div>`).join('');
    c.querySelectorAll('.cat-opt').forEach(el => el.onclick = () => {
      selectedCat = el.dataset.cat;
      c.querySelectorAll('.cat-opt').forEach(x => x.classList.toggle('selected', x.dataset.cat === selectedCat));
    });
  }
  refresh();
  c.querySelector('#ok').onclick = () => {
    const amount = parseFloat(c.querySelector('#amount').value);
    const accountId = c.querySelector('#accSel').value;
    const note = c.querySelector('#note').value.trim();
    const date = c.querySelector('#date').value;
    const time = c.querySelector('#time').value;
    if (!(amount > 0) || !accountId || !selectedCat) { alert('Укажи сумму, счёт и категорию'); return; }
    state.transactions.push({
      id: uid(), kind:'op', group, accountId, category: selectedCat,
      amount: Math.abs(amount), sign: group==='income'?1:(group==='expense'?-1:sign),
      date, time, note
    });
    saveState(); closeModal(); render();
  };
  openModal();
}

function openTransferModal(preset) {
  const c = document.getElementById('modalContent');
  const activeAccs = state.accounts.filter(a => !a.hidden || (preset && (preset.fromId === a.id || preset.toId === a.id)));
  const accList = activeAccs.length >= 2 ? activeAccs : state.accounts;
  c.innerHTML = `
    <h2>Перевод между счетами</h2>
    <div class="field"><label>Сумма</label><input type="number" id="amount" step="0.01" min="0" placeholder="0.00" value="${preset && preset.amount ? preset.amount : ''}"></div>
    <div class="field"><label>Откуда (списание)</label><select id="fromSel"></select></div>
    <div class="field"><label>Куда (зачисление)</label><select id="toSel"></select></div>
    <div class="field"><label>Комментарий</label><input id="note" placeholder="Перевод" value="${preset && preset.note ? esc(preset.note) : ''}"></div>
    <div class="row" style="border:none;">
      <div style="flex:1"><label class="muted">Дата</label><input type="date" id="date" value="${todayStr()}" style="width:100%;background:#262626;border:1px solid #444;color:#fff;padding:8px;border-radius:8px;"></div>
      <div style="flex:1"><label class="muted">Время</label><input type="time" id="time" value="${nowTime()}" style="width:100%;background:#262626;border:1px solid #444;color:#fff;padding:8px;border-radius:8px;"></div>
    </div>
    <button class="save-btn" id="ok">Перевести</button>
    <button class="cancel-btn" onclick="closeModal()">Отмена</button>
  `;
  const opts = accList.map(a => `<option value="${a.id}">${esc(a.name)}${a.hidden?' (скрыт)':''}</option>`).join('');
  c.querySelector('#fromSel').innerHTML = opts;
  c.querySelector('#toSel').innerHTML = opts;
  if (preset && preset.fromId) c.querySelector('#fromSel').value = preset.fromId;
  if (preset && preset.toId) c.querySelector('#toSel').value = preset.toId;
  else {
    const curFrom = c.querySelector('#fromSel').value;
    const alt = accList.find(a => a.id !== curFrom);
    if (alt) c.querySelector('#toSel').value = alt.id;
  }

  c.querySelector('#ok').onclick = () => {
    const amount = parseFloat(c.querySelector('#amount').value);
    const accountId = c.querySelector('#fromSel').value;
    const toAccountId = c.querySelector('#toSel').value;
    if (!(amount > 0) || accountId === toAccountId) { alert('Укажи сумму и разные счета'); return; }
    state.transactions.push({
      id: uid(), kind:'transfer', accountId, toAccountId,
      amount: Math.abs(amount), date: c.querySelector('#date').value,
      time: c.querySelector('#time').value, note: c.querySelector('#note').value.trim()
    });
    saveState(); closeModal(); render();
  };
  openModal();
}

function openEditTransferModal(id) {
  const t = state.transactions.find(x => x.id === id); if (!t) return;
  const c = document.getElementById('modalContent');
  c.innerHTML = `
    <h2>Перевод</h2>
    <div class="field"><label>Сумма</label><input type="number" id="amount" value="${t.amount}" step="0.01"></div>
    <div class="field"><label>Откуда</label><select id="fromSel">${state.accounts.map(a=>`<option value="${a.id}" ${a.id===t.accountId?'selected':''}>${esc(a.name)}</option>`).join('')}</select></div>
    <div class="field"><label>Куда</label><select id="toSel">${state.accounts.map(a=>`<option value="${a.id}" ${a.id===t.toAccountId?'selected':''}>${esc(a.name)}</option>`).join('')}</select></div>
    <div class="field"><label>Комментарий</label><input id="note" value="${esc(t.note||'')}"></div>
    <button class="save-btn" id="ok">Сохранить</button>
    <button class="del-btn" id="del">Удалить</button>
    <button class="cancel-btn" onclick="closeModal()">Отмена</button>
  `;
  c.querySelector('#ok').onclick = () => {
    t.amount = Math.abs(parseFloat(c.querySelector('#amount').value) || 0);
    t.accountId = c.querySelector('#fromSel').value;
    t.toAccountId = c.querySelector('#toSel').value;
    t.note = c.querySelector('#note').value.trim();
    saveState(); closeModal(); render();
  };
  c.querySelector('#del').onclick = () => {
    if (!confirm('Удалить перевод?')) return;
    pushSnapshot('Перед удалением перевода');
    state.transactions = state.transactions.filter(x => x.id !== id);
    saveState(); closeModal(); render();
  };
  openModal();
}

function openEditTxModalDirect(id) {
  const t = state.transactions.find(x => x.id === id); if (!t) return;
  const c = document.getElementById('modalContent');
  let group = t.group;
  let sign = t.sign || (group === 'income' ? 1 : (group === 'expense' ? -1 : 1));
  let selectedCat = t.category || '';

  c.innerHTML = `
    <h2>Операция</h2>
    <div class="field"><label>Группа</label><select id="grp" style="width:100%;padding:10px;background:#262626;border:1px solid #444;color:#fff;border-radius:8px;">
      ${['expense','income','invest','debt'].map(g => `<option value="${g}" ${g===group?'selected':''}>${GROUP_LABELS[g]}</option>`).join('')}
    </select></div>
    <div class="field" id="signFieldEdit"></div>
    <div class="field"><label>Сумма</label><input type="number" id="amount" value="${t.amount}" step="0.01"></div>
    <div class="field"><label>Счёт</label><select id="accSel">${state.accounts.map(a=>`<option value="${a.id}" ${a.id===t.accountId?'selected':''}>${esc(a.name)}${a.hidden?' (скрыт)':''}</option>`).join('')}</select></div>
    <div class="field"><label>Категория</label><select id="catSel"></select></div>
    <div class="field"><label>Комментарий</label><input id="note" value="${esc(t.note||'')}"></div>
    <div class="row" style="border:none;">
      <div style="flex:1"><label class="muted">Дата</label><input type="date" id="date" value="${t.date}" style="width:100%;background:#262626;border:1px solid #444;color:#fff;padding:8px;border-radius:8px;"></div>
      <div style="flex:1"><label class="muted">Время</label><input type="time" id="time" value="${t.time||''}" style="width:100%;background:#262626;border:1px solid #444;color:#fff;padding:8px;border-radius:8px;"></div>
    </div>
    <button class="save-btn" id="ok">Сохранить</button>
    <button class="cancel-btn" onclick="closeModal()">Отмена</button>
  `;

  function refreshSignAndCat() {
    const signField = c.querySelector('#signFieldEdit');
    if (group === 'invest' || group === 'debt') {
      signField.innerHTML = `<label>Знак операции</label>
        <select id="signSel" style="width:100%;padding:10px;background:#262626;border:1px solid #444;color:#fff;border-radius:8px;">
          <option value="1" ${sign>0?'selected':''}>Приход (+)</option>
          <option value="-1" ${sign<0?'selected':''}>Расход (-)</option>
        </select>`;
      signField.querySelector('#signSel').onchange = e => sign = Number(e.target.value);
    } else {
      signField.innerHTML = '';
    }
    const cats = [...(state.categories[group] || [])];
    if (selectedCat && !cats.includes(selectedCat)) cats.push(selectedCat);
    c.querySelector('#catSel').innerHTML = cats.map(cat =>
      `<option value="${esc(cat)}" ${cat===selectedCat?'selected':''}>${esc(cat)}</option>`).join('');
  }

  c.querySelector('#grp').onchange = e => {
    group = e.target.value;
    sign = group === 'income' ? 1 : (group === 'expense' ? -1 : 1);
    const cats = state.categories[group] || [];
    selectedCat = cats[0] || '';
    refreshSignAndCat();
  };
  refreshSignAndCat();

  c.querySelector('#ok').onclick = () => {
    t.group = c.querySelector('#grp').value;
    t.amount = Math.abs(parseFloat(c.querySelector('#amount').value) || 0);
    t.accountId = c.querySelector('#accSel').value;
    t.category = c.querySelector('#catSel').value;
    t.note = c.querySelector('#note').value.trim();
    t.date = c.querySelector('#date').value;
    t.time = c.querySelector('#time').value;
    t.sign = t.group === 'income' ? 1 : (t.group === 'expense' ? -1 : sign);
    saveState(); closeModal(); render();
  };
  openModal();
}

document.getElementById('fab').onclick = () => openAddTxModal();
document.getElementById('filterBtn').onclick = openFilterModal;
document.getElementById('quickTransferBtn').onclick = () => openTransferModal();
document.getElementById('lockNowBtn').onclick = () => showPinLock();
document.getElementById('modal').onclick = e => { if (e.target.id === 'modal') closeModal(); };
document.getElementById('actionModal').onclick = e => { if (e.target.id === 'actionModal') e.target.classList.remove('open'); };
document.getElementById('pinUnlockBtn').onclick = tryUnlock;
document.getElementById('pinInput').addEventListener('keydown', e => { if (e.key === 'Enter') tryUnlock(); });
document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { currentTab = b.dataset.tab; render(); });

if (location.protocol === 'https:' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

render();
if (state.settings.pin) showPinLock();
</script>
</body>
</html>
