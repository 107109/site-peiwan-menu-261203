/* 铁炉陪玩团 · 菜单数据（老板可以直接改这里的价格） */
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
  { id: 'normal', name: '普通陪玩', mult: 1 },
  { id: 'pro', name: '高手带练', mult: 1.3 },
  { id: 'star', name: '指定大神', mult: 1.6 }
];

const HOURS = [
  { h: 1, discount: 1, label: '1小时' },
  { h: 2, discount: 1, label: '2小时' },
  { h: 3, discount: 1, label: '3小时' },
  { h: 5, discount: 0.95, label: '5小时 · 95折' },
  { h: 10, discount: 0.9, label: '10小时 · 9折' }
];

const state = { items: [] };
let currentFilter = 'all';
let lastOrderText = '';

const $ = (sel) => document.querySelector(sel);
const money = (n) => '¥' + Math.round(n);
const gameOf = (id) => GAMES.find((g) => g.id === id);
const serviceOf = (id) => SERVICES.find((s) => s.id === id);
const hourOf = (h) => HOURS.find((x) => x.h === h);

/* 单项与整单计算 */
function calcLine(item) {
  const game = gameOf(item.id);
  const service = serviceOf(item.service);
  const hour = hourOf(item.hours);
  const base = game.price * hour.h * service.mult * item.people;
  const total = Math.round(base * hour.discount);
  return { item, game, service, hour, base, total, saved: Math.round(base - total) };
}

function summary() {
  const lines = state.items.map(calcLine);
  const subtotal = lines.reduce((sum, l) => sum + l.base, 0);
  const saved = lines.reduce((sum, l) => sum + l.saved, 0);
  const total = lines.reduce((sum, l) => sum + l.total, 0);
  return { lines, subtotal, saved, total };
}

/* 游戏列表（支持多选） */
function renderGames(filter) {
  currentFilter = filter || 'all';
  const list = currentFilter === 'all' ? GAMES : GAMES.filter((g) => g.cat === currentFilter);
  $('#gameGrid').innerHTML = list.map((g) => {
    const selected = state.items.some((i) => i.id === g.id);
    return `
      <article class="game-card ${selected ? 'active' : ''}" data-id="${g.id}">
        <div class="game-icon">${g.icon}</div>
        <span class="game-tag ${g.cat}">${CAT_LABEL[g.cat]}</span>
        <h3>${g.name}</h3>
        <p class="sub">${g.sub}</p>
        <div class="game-price"><b>${money(g.price)}</b><small>/小时起</small></div>
        <button type="button" class="pick" data-id="${g.id}">${selected ? '✓ 已加入' : '＋ 加入订单'}</button>
      </article>
    `;
  }).join('');
}

function toggleGame(id) {
  const idx = state.items.findIndex((i) => i.id === id);
  const isNew = idx < 0;
  if (isNew) state.items.push({ id, service: 'normal', hours: 2, people: 1 });
  else state.items.splice(idx, 1);
  renderGames(currentFilter);
  renderOrder();
  if (isNew && state.items.length === 1) openDrawer();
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
  if (btn) toggleGame(btn.dataset.id);
});

/* 订单小窗口 */
function renderOrder() {
  const { lines, subtotal, saved, total } = summary();
  const count = state.items.length;

  $('#barCount').textContent = count ? `已选 ${count} 项 · ${money(total)}` : '还没选游戏';
  $('#barHint').textContent = count ? (saved > 0 ? `已经帮你省下 ${money(saved)}` : '点开看看每一项') : '多选后一起算价';
  $('#subtotalVal').textContent = money(subtotal);
  $('#savedVal').textContent = '−' + money(saved);
  $('#grandTotal').textContent = money(total);
  $('#payBtn').disabled = count === 0;
  $('#clearBtn').disabled = count === 0;

  if (!count) {
    $('#orderList').innerHTML = `
      <div class="empty-order">
        <span>🧾</span>
        <p>还没选游戏，回菜单点几款吧。</p>
      </div>
    `;
    return;
  }

  $('#orderList').innerHTML = lines.map((l) => {
    const serviceChips = SERVICES.map((s) => `
      <button type="button" class="mini-chip ${s.id === l.item.service ? 'active' : ''}" data-field="service" data-value="${s.id}">${s.name}</button>
    `).join('');
    const hourChips = HOURS.map((h) => `
      <button type="button" class="mini-chip ${h.h === l.item.hours ? 'active' : ''}" data-field="hours" data-value="${h.h}">${h.label}</button>
    `).join('');

    return `
      <div class="order-item" data-id="${l.item.id}">
        <div class="oi-head">
          <span class="oi-icon">${l.game.icon}</span>
          <div><b>${l.game.name}</b><small>${money(l.game.price)}/小时 · ${l.game.sub}</small></div>
          <b class="oi-price">${money(l.total)}</b>
          <button type="button" class="oi-remove" data-remove="${l.item.id}" aria-label="移除${l.game.name}">×</button>
        </div>
        <div class="oi-controls">
          <div class="oi-row"><label>玩法</label><div class="mini-chips">${serviceChips}</div></div>
          <div class="oi-row"><label>时长</label><div class="mini-chips">${hourChips}</div></div>
          <div class="oi-row">
            <label>人数</label>
            <div class="mini-stepper">
              <button type="button" data-step="-1" aria-label="减少一位" ${l.item.people <= 1 ? 'disabled' : ''}>−</button>
              <span>${l.item.people} 位</span>
              <button type="button" data-step="1" aria-label="增加一位" ${l.item.people >= 4 ? 'disabled' : ''}>+</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

$('#orderList').addEventListener('click', (e) => {
  const card = e.target.closest('.order-item');
  if (!card) return;
  const item = state.items.find((i) => i.id === card.dataset.id);
  if (!item) return;

  const remove = e.target.closest('[data-remove]');
  if (remove) {
    state.items = state.items.filter((i) => i.id !== remove.dataset.remove);
    renderGames(currentFilter);
    renderOrder();
    return;
  }

  const chip = e.target.closest('[data-field]');
  if (chip) {
    item[chip.dataset.field] = chip.dataset.field === 'hours' ? Number(chip.dataset.value) : chip.dataset.value;
    renderOrder();
    return;
  }

  const step = e.target.closest('[data-step]');
  if (step) {
    const delta = Number(step.dataset.step);
    item.people = Math.min(4, Math.max(1, item.people + delta));
    renderOrder();
  }
});

$('#clearBtn').addEventListener('click', () => {
  state.items = [];
  renderGames(currentFilter);
  renderOrder();
});

/* 抽屉开关 */
function openDrawer() {
  $('#orderDrawer').classList.add('open');
  $('#orderDrawer').setAttribute('aria-hidden', 'false');
  $('#drawerBackdrop').classList.add('show');
}
function closeDrawer() {
  $('#orderDrawer').classList.remove('open');
  $('#orderDrawer').setAttribute('aria-hidden', 'true');
  $('#drawerBackdrop').classList.remove('show');
}
$('#barToggle').addEventListener('click', openDrawer);
$('#headerOrderBtn').addEventListener('click', openDrawer);
$('#heroOrderBtn').addEventListener('click', openDrawer);
$('#drawerClose').addEventListener('click', closeDrawer);
$('#drawerBackdrop').addEventListener('click', closeDrawer);

/* 付款弹窗 */
function openModal() {
  if (!state.items.length) return;
  const { lines, saved, total } = summary();

  $('#modalOrder').innerHTML = lines.map((l) => `
    <div class="mo-line">
      <span>${l.game.name} · ${l.service.name} · ${l.hour.h}小时 · ${l.item.people}位</span>
      <b>${money(l.total)}</b>
    </div>
  `).join('') + (saved > 0 ? `
    <div class="mo-line"><span>已优惠</span><b>−${money(saved)}</b></div>
  ` : '') + `
    <div class="mo-line total"><span>合计</span><b>${money(total)}</b></div>
  `;
  $('#modalAmount').textContent = money(total);

  lastOrderText = '铁炉陪玩团订单\n' + lines.map((l) =>
    `${l.game.name} · ${l.service.name} · ${l.hour.h}小时 · ${l.item.people}位：${money(l.total)}`
  ).join('\n') + (saved > 0 ? `\n已优惠：${money(saved)}` : '') + `\n合计：${money(total)}`;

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
  if (e.key !== 'Escape') return;
  closeModal();
  closeDrawer();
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
renderOrder();
