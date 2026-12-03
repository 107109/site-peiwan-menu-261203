/* 十七黔三陪玩团 · 菜单数据（老板可以直接改这里的价格） */
const GAMES = [
  { id: 'hok', name: '王者荣耀', sub: '排位上分 · 英雄陪练', cat: 'mobile', icon: '👑', price: 28 },
  { id: 'pubgm', name: '和平精英', sub: '刚枪吃鸡 · 稳定上分', cat: 'mobile', icon: '🪖', price: 28 },
  { id: 'lolm', name: '英雄联盟手游', sub: '双人路 · 野辅联动', cat: 'mobile', icon: '⚔️', price: 26 },
  { id: 'tft', name: '金铲铲之战', sub: '阵容教学 · 冲分', cat: 'mobile', icon: '♟️', price: 26 },
  { id: 'genshin', name: '原神', sub: '探索开荒 · 副本速通', cat: 'mobile', icon: '🌟', price: 25 },
  { id: 'hsr', name: '崩坏：星穹铁道', sub: '配队养成 · 深渊通关', cat: 'mobile', icon: '🚀', price: 25 },
  { id: 'mhxy', name: '梦幻西游', sub: '任务日常 · 装备搭配', cat: 'mobile', icon: '🐉', price: 30 },
  { id: 'dnfm', name: 'DNF 手游', sub: '搬砖刷图 · 角色养成', cat: 'mobile', icon: '🗡️', price: 30 },

  { id: 'cs2', name: 'CS2', sub: '反恐精英 2 · 竞技上分', cat: 'steam', icon: '🎯', price: 35 },
  { id: 'dota2', name: 'DOTA2', sub: '中单辅助 · 战术配合', cat: 'steam', icon: '🛡️', price: 32 },
  { id: 'pubg', name: 'PUBG', sub: '绝地求生 · 吃鸡搭子', cat: 'steam', icon: '🪂', price: 35 },
  { id: 'apex', name: 'Apex 英雄', sub: '三人小队 · 刚枪上分', cat: 'steam', icon: '🔥', price: 35 },
  { id: 'nara', name: '永劫无间', sub: '振刀连招 · 排位上分', cat: 'steam', icon: '⚔️', price: 32 },
  { id: 'elden', name: '艾尔登法环', sub: 'boss 攻略 · 剧情陪跑', cat: 'steam', icon: '🏰', price: 38 },
  { id: 'bg3', name: '博德之门 3', sub: '剧情选择 · 队伍配置', cat: 'steam', icon: '🧙', price: 38 },
  { id: 'gta5', name: 'GTA5', sub: '线上模式 · 任务陪伴', cat: 'steam', icon: '🚗', price: 30 },
  { id: 'r6', name: '彩虹六号：围攻', sub: '干员教学 · 战术上分', cat: 'steam', icon: '🚪', price: 35 },
  { id: 'stardew', name: '星露谷物语', sub: '农场规划 · 轻松陪伴', cat: 'steam', icon: '🌾', price: 22 },

  { id: 'lol', name: '英雄联盟', sub: '端游排位 · 双排上分', cat: 'pc', icon: '🏆', price: 28 },
  { id: 'valorant', name: '瓦罗兰特', sub: '枪法教学 · 竞技上分', cat: 'pc', icon: '🎯', price: 30 },
  { id: 'cf', name: '穿越火线', sub: '爆破团竞 · 枪法陪练', cat: 'pc', icon: '🔫', price: 26 },

  { id: 'egg', name: '蛋仔派对', sub: '闯关娱乐 · 开心陪伴', cat: 'casual', icon: '🥚', price: 22 },
  { id: 'minecraft', name: '我的世界', sub: '建造生存 · 联机陪伴', cat: 'casual', icon: '🧱', price: 22 },
  { id: 'werewolf', name: '狼人杀', sub: '组局陪玩 · 气氛担当', cat: 'casual', icon: '🌙', price: 20 }
];

const CAT_LABEL = { mobile: '手游', steam: 'STEAM', pc: '端游', casual: '休闲' };

const SERVICES = [
  { id: 'normal', name: '普通陪玩', mult: 1, note: '开心陪伴' },
  { id: 'pro', name: '高手带练', mult: 1.3, note: '稳稳上分' },
  { id: 'star', name: '指定大神', mult: 1.6, note: '点名安排' }
];

const HOURS = [
  { h: 1, discount: 1, label: '1 小时', note: '想玩就玩' },
  { h: 2, discount: 1, label: '2 小时', note: '人气选择' },
  { h: 3, discount: 1, label: '3 小时', note: '玩得更尽兴' },
  { h: 5, discount: 0.95, label: '5 小时', note: '95 折' },
  { h: 10, discount: 0.9, label: '10 小时', note: '9 折' }
];

const state = { gameId: 'cs2', service: 'normal', hours: 2, people: 1 };
const $ = (sel) => document.querySelector(sel);
const money = (n) => '¥' + Math.round(n);

/* 游戏列表 */
function renderGames(filter) {
  const list = filter && filter !== 'all' ? GAMES.filter((g) => g.cat === filter) : GAMES;
  $('#gameGrid').innerHTML = list.map((g) => `
    <article class="game-card ${g.id === state.gameId ? 'active' : ''}" data-id="${g.id}">
      <div class="game-icon">${g.icon}</div>
      <span class="game-tag ${g.cat}">${CAT_LABEL[g.cat]}</span>
      <h3>${g.name}</h3>
      <p class="sub">${g.sub}</p>
      <div class="game-price"><b>${money(g.price)}</b><small>/小时起</small></div>
      <button type="button" class="pick" data-id="${g.id}">${g.id === state.gameId ? '当前已选' : '选它'}</button>
    </article>
  `).join('');
}

$('#filters').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach((b) => {
    const active = b === btn;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  renderGames(btn.dataset.filter);
});

$('#gameGrid').addEventListener('click', (e) => {
  const btn = e.target.closest('.pick');
  if (!btn) return;
  state.gameId = btn.dataset.id;
  document.querySelectorAll('.game-card').forEach((card) => {
    const active = card.dataset.id === state.gameId;
    card.classList.toggle('active', active);
    const pick = card.querySelector('.pick');
    if (pick) pick.textContent = active ? '当前已选' : '选它';
  });
  update();
});

/* 玩法与时长 */
function renderChips() {
  $('#serviceChips').innerHTML = SERVICES.map((s) => `
    <button type="button" class="chip ${s.id === state.service ? 'active' : ''}" data-service="${s.id}">
      ${s.name}<small>${s.note}</small>
    </button>
  `).join('');

  $('#hourChips').innerHTML = HOURS.map((h) => `
    <button type="button" class="chip ${h.h === state.hours ? 'active' : ''}" data-hours="${h.h}">
      ${h.label}<small>${h.note}</small>
    </button>
  `).join('');
}

$('#serviceChips').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-service]');
  if (!btn) return;
  state.service = btn.dataset.service;
  renderChips();
  update();
});

$('#hourChips').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-hours]');
  if (!btn) return;
  state.hours = Number(btn.dataset.hours);
  renderChips();
  update();
});

$('#minusPeople').addEventListener('click', () => {
  if (state.people > 1) { state.people -= 1; update(); }
});
$('#plusPeople').addEventListener('click', () => {
  if (state.people < 4) { state.people += 1; update(); }
});

/* 自动算价 */
function current() {
  return {
    game: GAMES.find((g) => g.id === state.gameId),
    service: SERVICES.find((s) => s.id === state.service),
    hour: HOURS.find((h) => h.h === state.hours)
  };
}

function compute() {
  const { game, service, hour } = current();
  const base = game.price * hour.h * service.mult * state.people;
  const total = Math.round(base * hour.discount);
  const saved = Math.round(base - total);
  return { game, service, hour, base, total, saved };
}

function update() {
  const { game, service, hour, total, saved } = compute();
  $('#selectedGame').innerHTML = `
    <span class="sg-icon">${game.icon}</span>
    <div><b>${game.name}</b><small>${game.sub} · ${money(game.price)}/小时</small></div>
  `;
  $('#pcGame').textContent = `${game.name} · ${service.name} · ${state.people} 位`;

  const lines = [
    `<p><span>${money(game.price)}/小时 × ${hour.h} 小时 × ${state.people} 位</span><b>${money(game.price * hour.h * state.people)}</b></p>`,
    `<p><span>${service.name}${service.mult !== 1 ? ' · 安排费' : ''}</span><b>×${service.mult}</b></p>`
  ];
  if (saved > 0) {
    lines.push(`<p class="discount"><span>${hour.h} 小时优惠</span><b>−${money(saved)}</b></p>`);
  }
  $('#pcLines').innerHTML = lines.join('');
  $('#pcTotal').textContent = money(total);
  $('#pcSave').textContent = saved > 0 ? `已经帮你省下 ${money(saved)}` : '明码标价，放心下单';
  $('#peopleCount').textContent = state.people + ' 位';
  $('#minusPeople').disabled = state.people <= 1;
  $('#plusPeople').disabled = state.people >= 4;
}

/* 虚拟二维码收款 */
let lastOrderText = '';

function openModal() {
  const { game, service, hour, total } = compute();
  const discountText = hour.discount < 1 ? `（${Math.round(hour.discount * 100) / 10} 折）` : '';
  const rows = [
    ['游戏', game.name],
    ['玩法', service.name],
    ['时长', hour.h + ' 小时' + discountText],
    ['陪玩', state.people + ' 位']
  ];

  $('#orderBox').innerHTML = rows.map(([k, v]) => `<p><span>${k}</span><b>${v}</b></p>`).join('');
  $('#modalAmount').textContent = money(total);
  lastOrderText = `十七黔三陪玩团订单\n${rows.map((r) => r[0] + '：' + r[1]).join('\n')}\n应付：${money(total)}\n（虚拟演示码，请勿真实转账）`;

  const qr = $('#qrcode');
  qr.innerHTML = '';
  const payload = `VIRTUAL-PAY|十七黔三陪玩团|${game.name}|${service.name}|${hour.h}小时|${state.people}位|应付${money(total)}|演示码请勿真实转账`;

  if (typeof QRCode === 'function') {
    new QRCode(qr, {
      text: payload,
      width: 176,
      height: 176,
      colorDark: '#0b1020',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M
    });
  } else {
    qr.textContent = '收款码加载失败，请刷新页面';
  }

  $('#payModal').classList.add('show');
  $('#payModal').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  $('#payModal').classList.remove('show');
  $('#payModal').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

$('#payBtn').addEventListener('click', openModal);
$('#closeModal').addEventListener('click', closeModal);
$('#doneBtn').addEventListener('click', closeModal);
$('#payModal').addEventListener('click', (e) => {
  if (e.target === $('#payModal')) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

$('#copyBtn').addEventListener('click', async () => {
  const btn = $('#copyBtn');
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(lastOrderText);
    } else {
      const ta = document.createElement('textarea');
      ta.value = lastOrderText;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    btn.textContent = '已复制 ✓';
  } catch (err) {
    btn.textContent = '复制失败';
  }
  setTimeout(() => { btn.textContent = '复制订单'; }, 1600);
});

renderGames();
renderChips();
update();
