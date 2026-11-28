// The simulated game and the calculator have separate save records.
(() => {
  const $ = id => document.getElementById(id);
  const choices = [...bakeryPools, ...pools, ...ponyPools];
  const artFor = id => simPoolArt[id] || ponyPoolArt[id];
  const wallets = [['hearts', '心鑽'], ['limitedTickets', '限時展演通票'], ['tickets', '展演通票'], ['crystals', '月光水晶']];
  const standardSeries = [
    ['零時圓舞曲', [['dancer','零時圓舞曲·舞者'],['guard','零時圓舞曲·衛兵'],['curtain','零時圓舞曲·幕啟']]],
    ['奶油華爾滋', [['cream-overture','奶油華爾滋·序曲'],['cream-finale','奶油華爾滋·終章'],['cream-concerto','奶油華爾滋·樂饗']]]
  ];
  const standardPools = standardSeries.flatMap(([,entries]) => entries);
  const modal = $('modal');
  const colorChoices = new Map();
  let couponChoice = 'auto';
  // Centers measured on the 1861 × 1065 Traditional Chinese Bread screen.
  const bakeryCenters = [
    [50.1,71.2], [33.6,77.1], [68.4,66.8], [19.2,71.1], [82.5,58.5],
    [82.6,35.2], [93.3,44.4], [34.0,55.6], [9.8,55.2], [22.2,49.0]
  ];
  // Reward order on the two-row Moonlight Treasure Box display.
  const moonCells = [2,3,1,4,5,6,7,8,9,10,11,12];
  const requested = new URLSearchParams(location.search);
  let pool = choices.find(entry => entry.id === requested.get('pool')) || choices[0];
  let variant = Number(requested.get('color')) || 1;
  if (!Number.isInteger(variant) || variant < 1 || variant > artFor(pool.id).variants.length) variant = 1;
  colorChoices.set(pool.id, variant);
  let busy = false;
  let skipConfirmation = false;
  let animationSkip = false;
  let focusBeforeDialog;
  let state;
  const variants = () => artFor(pool.id).variants;
  const isBakery = () => bakeryPools.includes(pool);
  const isPony = () => ponyPools.includes(pool);
  const label = () => isPony() ? '' : variants()[variant-1];
  const boxName = () => pool.title + (label() ? '（' + label() + '）' : '');
  const itemFor = id => pool.items.find(item => item.id === id);
  const grand = () => pool.grandPrizeId || pool.items[0].id;
  const currencyImg = name => '<img class="currency-icon" src="' + (simCurrencyArt[name] || simCurrencyArt['展演通票']) + '" alt="' + name + '">';
  const pct = value => value.toFixed(4) + '%';
  const action = (text, fn, primary = false) => ({text, fn, primary});
  const dismiss = () => modal.close();
  const done = () => action('關閉', dismiss, true);

  for (const option of choices) $('pool').add(new Option(option.title, option.id));
  for (const [name, entries] of standardSeries) {
    const group = document.createElement('optgroup');
    group.label = name;
    for (const [id,title] of entries) group.append(new Option(title,'waltz-' + id));
    $('pool').append(group);
  }
  $('pool').value = pool.id;
  try {
    document.documentElement.dataset.theme = localStorage.getItem('heartopia-theme') || 'system';
    skipConfirmation = sessionStorage.getItem('heartopia.sim.noConfirm') === '1';
    $('skip').checked = localStorage.getItem('heartopia.sim.skip') === '1' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch { /* The game also works with storage disabled. */ }

  $('themeChoice').value = document.documentElement.dataset.theme || 'system';
  $('themeChoice').onchange = () => {
    document.documentElement.dataset.theme = $('themeChoice').value;
    try {localStorage.setItem('heartopia-theme', $('themeChoice').value);} catch {}
  };

  function dialog(title, body, actions = [done()], kind = '') {
    $('modalTitle').textContent = title;
    $('modalBody').innerHTML = body;
    modal.className = kind;
    $('modalActions').replaceChildren(...actions.map(({text, fn, primary}) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = text;
      if (primary) button.className = 'primary';
      button.onclick = fn;
      return button;
    }));
    if (!modal.open) {
      focusBeforeDialog = document.activeElement;
      modal.showModal();
    }
  }

  function renderVariants() {
    $('variants').hidden = isPony();
    $('mobileVariants').hidden = isPony();
    if (isPony()) {
      $('variants').replaceChildren();
      $('mobileVariants').replaceChildren();
      return;
    }
    const buttons = variants().map((color, i) => {
      const selected = i + 1 === variant;
      const main = '<img src="' + getSimItemIcon(pool,pool.items[0],i+1) + '" alt="">';
      const thumbs = pool.id === 'bread' ? '<span class="pair">' + main + '<img src="' + getSimItemIcon(pool,pool.items[1],i+1) + '" alt=""></span>' : main;
      const complete = HeartopiaSim.view(pool,i+1).complete;
      return '<button type="button" data-color="' + (i + 1) + '" aria-label="' + color + '色' + (complete ? '，已集齊' : '') +
        '" aria-pressed="' + selected + '" title="' + color + '色">' + thumbs +
        (complete ? '<span class="variant-complete" aria-hidden="true">✓</span>' : '') + '</button>';
    });
    $('variants').innerHTML = buttons.join('');
    $('mobileVariants').innerHTML = '<span>配色</span>' + variants().map((color,i) => '<button data-color="' + (i+1) + '" aria-pressed="' + (i+1===variant) + '">' + color + '色</button>').join('');
  }

  function renderSlots() {
    const order = isPony() ? artFor(pool.id).slotOrder : isBakery() ? [1,2,3,4,5,8,7,6,9,10] : moonCells;
    const items = order.map(index => pool.items[index-1]);
    const nodes = items.map((item, i) => {
      const owned = state.obtained.includes(item.id);
      const prize = item.id === grand();
      const [x,y] = isPony() ? artFor(pool.id).centers[i] : isBakery() ? bakeryCenters[i] : [35.65 + (i % 6) * 9.63, 46.88 + Math.floor(i / 6) * 17.22];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot' + (owned ? ' obtained' : '') + (prize ? ' grand' : '');
      btn.dataset.item = item.id;
      btn.style.left = x + '%';
      btn.style.top = y + '%';
      btn.title = item.name + (owned ? '（已取得）' : '');
      btn.setAttribute('aria-label', '查看' + btn.title);
      btn.innerHTML = '<img src="' + getSimItemIcon(pool,item,variant) + '" alt="">' +
        (prize ? '<span class="rank">' + (isBakery() || isPony() ? '風物奇珍' : '月光特品') + '</span>' : '') +
        (owned ? '<span class="check" aria-hidden="true">✓</span>' : '');
      return btn;
    });
    $('slots').replaceChildren(...nodes);
  }

  function render() {
    state = HeartopiaSim.view(pool, variant, couponChoice);
    const bakery = isBakery();
    const boards = {
      bread: ['bread-board', 'bread-green-board', 'bread-blue-board'],
      cream: ['cream-brown-board', 'cream-green-board', 'cream-blue-board'],
      blade: ['moon-red-board', 'blade-green-board', 'moon-board'],
      book: ['book-red-board', 'book-green-board', 'book-blue-board']
    };
    const board = isPony() ? 'pony-' + pool.id + '-board' : boards[pool.id][variant-1];
    const family = isPony() ? 'pony' : bakery ? 'bakery' : 'moon';
    $('toCalculator').href = 'index.html?pool=' + encodeURIComponent(pool.id);
    $('stage').className = 'stage ' + family;
    if (isPony()) {
      $('stage').style.setProperty('--pony-frame','url(sim-assets/pony-frame-' + pool.id + '.svg)');
      $('stage').style.setProperty('--pony-prize-frame','url(sim-assets/pony-frame-' + pool.id + '-grand.svg)');
    }
    $('stage').dataset.pool = pool.id;
    $('board').src = 'sim-assets/' + board + '.webp';
    const series = pool.title.split(/[·・]/)[0];
    $('title').textContent = isPony() ? series : pool.title;
    if (family !== 'bakery') {
      const logo = new Image();
      logo.src = 'sim-assets/logo-' + pool.id + '.webp';
      logo.alt = pool.title;
      $('title').replaceChildren(logo);
    }
    document.querySelector('.cabinet').dataset.family = family;
    const groups = [['焦香糖餅屋',bakeryPools], ['果核空間',pools], ['雙曜小馬',ponyPools.slice(0,2)], ['虹能小馬',ponyPools.slice(2)]];
    if (!$('poolMenu').children.length) {
      $('poolMenu').innerHTML = groups.map(([title, group]) =>
        '<div class="exhibition-group"><h3>' + title + '</h3>' +
        group.map(entry => '<button type="button" data-pool="' + entry.id + '">' + entry.title + '</button>').join('') + '</div>').join('');
    }
    if (!$('poolMenu').querySelector('a')) {
      const menu = standardSeries.map(([name,entries]) => '<div class="exhibition-group"><h3>' + name + '</h3>' +
        entries.map(([id,title]) => '<a href="waltz.html?pool=' + id + '">' + title + '</a>').join('') + '</div>').join('');
      $('poolMenu').insertAdjacentHTML('afterbegin', menu);
    }
    for (const button of $('poolMenu').querySelectorAll('[data-pool]')) button.setAttribute('aria-pressed', button.dataset.pool === pool.id);

    $('info').textContent = family === 'moon' ? '?' : pool.title.split(/[·・]/).pop() + '　?';
    $('info').setAttribute('aria-label', '查看' + pool.title + '展演說明');
    $('prizeRule').innerHTML = family !== 'moon' ? '抽中<b>風物奇珍</b>立即獲得該展演所有獎勵！' : '抽中<b>月光特品</b>即獲得該月光寶盒所有寶物！';
    $('guarantee').textContent = '寶物不會重複獲得，' + pool.items.length + '次以內必得所有寶物';
    const ends = new Date(isPony() ? '2026-12-28T06:00:00+08:00' : '2026-12-03T06:00:00+08:00').getTime();
    $('period').title = '正式展演結束時間（台北）' + new Date(ends - 60000).toLocaleString('zh-TW',{timeZone:'Asia/Taipei'});
    const hours = Math.floor((ends - Date.now()) / 3600000);
    $('period').textContent = hours >= 0 ? Math.floor(hours / 24) + '天' + hours % 24 + '小時' : '展演回顧';
    $('coupon').hidden = $('mobileCoupon').hidden = !state.payment;
    $('wallet').innerHTML = wallets.filter(([key]) => key === 'hearts' || (state.payment ?
      key === 'tickets' || (key === 'limitedTickets' && state.wallet.limitedTickets > 0) : key === 'crystals')).map(([key,name]) => '<button type="button" title="開啟模擬錢包" aria-label="模擬' + name + '餘額 ' + state.wallet[key] + '，開啟錢包">' + currencyImg(name) + state.wallet[key].toLocaleString('zh-TW') + (key === 'limitedTickets' ? ' ◷' : ' ＋') + '</button>').join('');
    renderVariants();
    renderSlots();
    $('draw').innerHTML = state.complete ? '已集齊' : currencyImg(state.currency) + (state.coupon ? '<del>' + state.baseCost + '</del> ' : '') + state.cost + ' 抽取';
    $('draw').disabled = busy || state.complete;
    $('draw').setAttribute('aria-label', state.complete ? '此配色已集齊' : '消耗 ' + state.cost + ' ' + state.currency + '抽取一次');
    $('progress').textContent = boxName() + '　' + state.obtained.length + ' / ' + pool.items.length;
    $('spent').textContent = '已抽 ' + state.drawCount + ' 次，累計使用 ' + state.spent + ' ' + state.currency;
  }

  function wallet(message = '') {
    const lines = wallets.map(([key,name]) => '<p>' + currencyImg(name) + ' ' + name + '　<strong>' + state.wallet[key].toLocaleString('zh-TW') + '</strong></p>').join('');
    dialog('模擬錢包', '<div class="center">' + lines + '<p>10 心鑽可兌換 1 張展演通票。抽取時優先使用限時展演通票。</p>' +
      '<label class="exchange">兌換 <input type="number" id="quantity" value="1" min="1" step="1"> 張</label><p role="status">' + message + '</p></div>',
      [action('關閉', dismiss), action('免費補滿', async () => {
        await HeartopiaSim.refill(pool,variant); render(); wallet('模擬資源已補滿。');
      }), action('兌換通票', async () => {
        const count = $('quantity').valueAsNumber;
        const result = await HeartopiaSim.exchangeTickets(pool,variant,count);
        render();
        wallet(result.ok ? '已兌換 ' + count + ' 張展演通票。' : '請輸入正整數，並確認心鑽餘額足夠。');
      }, true)]);
  }

  function rates() {
    const rows = state.rates.map(({id,direct,inclusive}) => '<tr><td>' + itemFor(id).name + '</td><td>' + pct(direct) + '</td><td>' + pct(inclusive) + '</td></tr>').join('');
    const prices = pool.draws.map((n,i) => '<tr><td>第 ' + (i + 1) + ' 抽</td><td>' + n + '</td><td>' + pool.items[0].rate[i].toFixed(4) + '%</td></tr>').join('');
    const official = pool.items.map(item => '<tr><td>' + item.name + '</td>' + item.rate.map(rate => '<td>' + pct(rate) + '</td>').join('') + '</tr>').join('');
    dialog('展演詳情', '<p><strong>' + boxName() + '</strong></p><p>' + pool.note + '</p>' +
      '<p class="modal-note">依官方逐抽欄位，在剩餘展品間按比例估算。含大獎贈送的數字包含直接抽中的機率。</p>' +
      '<table><thead><tr><th>展品</th><th>當前抽到機率</th><th>含大獎贈送</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<details><summary>每抽費用與大獎公告機率</summary><table><tr><th>次數</th><th>' + state.currency + '</th><th>大獎</th></tr>' + prices + '</table></details>' +
      '<details><summary>官方逐抽機率完整表</summary><div class="rate-scroll"><table><thead><tr><th>展品</th>' + pool.draws.map((_,i)=>'<th>第 '+(i+1)+' 抽</th>').join('') + '</tr></thead><tbody>' + official + '</tbody></table></div></details>');
  }

  function showItem(id) {
    const item = itemFor(id);
    const rate = state.rates.find(r => r.id === id);
    dialog(item.name, '<div class="receipt"><div class="reward-grid"><div class="reward"><img src="' + getSimItemIcon(pool,item,variant) + '" alt=""></div></div><p>' + item.type + ' ・ ' + (state.obtained.includes(id) ? '已取得' : '尚未取得') + '</p><p>當前抽到機率 ' + pct(rate.direct) + '<br>含大獎贈送 ' + pct(rate.inclusive) + '</p></div>');
  }

  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
  async function animate(before, itemId) {
    if ($('skip').checked || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cells = [...$('slots').children].filter(btn => !before.obtained.includes(btn.dataset.item));
    const winner = cells.find(btn => btn.dataset.item === itemId);
    if (!winner) return;
    $('draw').disabled = true;
    $('draw').textContent = '抽取中…';
    const winnerIndex = cells.indexOf(winner);
    const steps = Math.max(16, 2 * cells.length + 3);
    const start = (winnerIndex - (steps - 1) % cells.length + cells.length) % cells.length;
    for (let step = 0; step < steps && !animationSkip; step++) {
      const cell = cells[(start + step) % cells.length];
      cell.classList.add('lit');
      const progress = step / (steps - 1);
      await delay(65 + 200 * progress ** 3);
      cell.classList.remove('lit');
    }
    if (!animationSkip) {
      winner.classList.add('lit','winner');
      await delay(520);
      winner.classList.remove('lit','winner');
    }
  }

  async function draw(quote, quotedCost) {
    if (busy) return;
    busy = true;
    animationSkip = false;
    if (modal.open) dismiss();
    const before = state;
    $('pool').disabled = true;
    $('draw').disabled = true;
    $('message').textContent = '';
    try {
      const result = await HeartopiaSim.draw(pool,variant,quote,couponChoice,quotedCost);
      if (!result.ok) {
        render();
        if (result.reason === 'funds') wallet('模擬餘額不足，可以免費補滿。');
        else $('message').textContent = '這個配色的進度已更新，請查看目前的抽取費用。';
        return;
      }
      await animate(before,result.itemId);
      render();
      const rewards = result.granted.map((id,i) => {
        const item = itemFor(id);
        return '<div class="reward"><img src="' + getSimItemIcon(pool,item,variant) + '" alt=""><div>' + item.name + '</div>' + (i ? '<em>大獎贈送</em>' : '') + '</div>';
      }).join('');
      const jackpot = result.itemId === grand();
      const confetti = jackpot ? '<div class="confetti" aria-hidden="true">' + Array.from({length:24}, (_,i) =>
        '<i style="--x:' + (i*47%100) + '%;--delay:' + (i%9)*-.21 + 's;--tilt:' + (i*29) + 'deg;--c:' + ['#ffba4a','#fd8798','#76d8c4','#a99ce9'][i%4] + '"></i>').join('') + '</div>' : '';
      dialog(jackpot ? '恭喜！' : '獲得物品', confetti + '<div class="reward-grid">' + rewards + '</div><p class="center modal-note">' +
        (result.itemId === grand() ? '抽中大獎！此配色已集齊。' : boxName()) +
        '</p><p class="center modal-note">點擊空白處關閉</p>', [action('收下',dismiss,true)], jackpot ? 'result jackpot' : 'result');
    } catch {
      $('message').textContent = '無法顯示本次結果，請查看抽取紀錄及目前餘額。';
    } finally {
      busy = false;
      $('pool').disabled = false;
      render();
    }
  }

  $('draw').onclick = () => {
    if (busy || state.complete) return;
    if (state.balance < state.cost) return wallet('模擬餘額不足，可以免費補滿。');
    const quoted = state.drawCount;
    const quotedCost = state.cost;
    if (skipConfirmation && !state.coupon) return draw(quoted, quotedCost);
    const discount = state.coupon ? '<p class="center discount">' + state.coupon.name +
      '　<del>' + state.baseCost + '</del> → ' + state.cost + ' 張</p>' : '';
    dialog('確定進行1次展演紀念品抽取嗎', '<p class="center"><span class="price-pill">' +
      currencyImg(state.currency) + state.cost + '</span></p>' + discount +
      '<label class="no-prompt"><input id="noConfirm" type="checkbox"' + (skipConfirmation ? ' checked' : '') +
      '> 本次登入不再提示</label>',
      [action('取消',dismiss), action('確定',() => {skipConfirmation = $('noConfirm').checked;
        try {sessionStorage.setItem('heartopia.sim.noConfirm', skipConfirmation ? '1' : '0');} catch {}
        draw(quoted,quotedCost);},true)], 'draw-confirm');
  };
  $('coupon').onclick = () => {
    if (busy) return;
    const options = [['auto','自動使用符合條件的折扣券'], ['none','不使用折扣券']];
    for (const c of state.coupons) options.push([c.id,c.name + ' ×' + c.count + '（滿 ' + c.minimum + ' 張可折抵 ' + c.discount + ' 張）']);
    dialog('折扣券', '<form class="coupon-list">' + options.map(([key,text]) =>
      '<label><input type="radio" name="couponChoice" value="' + key + '"' + (couponChoice===key?' checked':'') + '> ' + text + '</label>').join('') +
      '</form><p class="modal-note">每抽最多使用一張。模擬錢包贈送的折扣券可免費補充並持續使用。</p>',
      [action('取消',dismiss), action('確定',() => {couponChoice = $('modalBody').querySelector(':checked').value;render();dismiss();},true)]);
  };
  $('skip').onchange = () => {
    animationSkip = $('skip').checked;
    try {localStorage.setItem('heartopia.sim.skip', $('skip').checked ? '1':'0');} catch {}
  };
  $('history').onclick = () => {
    if (busy) return;
    const rows = state.history.map((entry,i) => '<tr><td>' + (i+1) + '</td><td>' + itemFor(entry.itemId).name +
      (entry.granted.length>1 ? '<br><small>另贈 ' + entry.granted.slice(1).map(id=>itemFor(id).name).join('、') + '</small>' : '') + '</td><td>' + entry.cost +
      (entry.payment?.limitedTickets ? '<br><small>限時 ' + entry.payment.limitedTickets + '、一般 ' + entry.payment.tickets + '</small>' : '') +
      (entry.coupon ? '<br><small>' + entry.coupon.name + '</small>' : '') + '</td></tr>');
    dialog('抽取紀錄', '<p>' + boxName() + '</p>' + (rows.length ?
      '<table><tr><th>抽數</th><th>獲得物品</th><th>' + state.currency + '</th></tr>' + rows.join('') + '</table>' : '<p>尚無抽取紀錄。</p>'));
  };
  $('restart').onclick = () => {
    if (busy) return;
    dialog('重新試抽', '<p>清除「' + boxName() + '」的模擬收藏和抽取紀錄？</p>',
      [action('取消',dismiss),action('重新開始',async () => {await HeartopiaSim.reset(pool,variant); render();dismiss();},true)]);
  };
  $('rules').onclick = $('info').onclick = () => {if (!busy) rates();};
  $('wallet').onclick = () => {if (!busy) wallet();};
  $('sources').onclick = () => {
    if (busy) return;
    const art = artFor(pool.id);
    const playVideo = isPony() ? art.gameplay || art.announcement : isBakery() ? 'https://www.youtube.com/watch?v=ktnFTW9CeqE&t=16s' : 'https://www.youtube.com/watch?v=dQeQAtECFSA&t=40s';
    dialog('畫面與資料來源', '<p>本頁依遊戲截圖、展品圖及實機錄影重建。背景遮擋處經補繪，亮框與領獎轉場由網頁重製。</p>' +
      '<ul><li><a target="_blank" rel="noopener" href="' + playVideo + '">' + (isPony() ? '小馬展演實機參考' : '繁中玩家抽卡實錄（含抽取與領獎）') + '</a></li><li><a target="_blank" rel="noopener" href="' + art.announcement + '">心動小鎮台灣官方展演影片</a></li><li><a target="_blank" rel="noopener" href="' + art.probabilitySource + '">官方逐抽機率公告</a></li><li><a target="_blank" rel="noopener" href="' + art.catalog + '">繁中展品圖鑑與逐抽消耗</a></li></ul><p class="modal-note">遊戲美術與名稱歸原權利人。本站提供免費模擬體驗。</p>');
  };
  $('slots').onclick = event => {
    const item = event.target.closest('[data-item]');
    if (item && !busy) showItem(item.dataset.item);
  };
  function updateAddress() {
    const url = new URL(location.href);
    url.searchParams.set('pool', pool.id);
    if (variant === 1) url.searchParams.delete('color');
    else url.searchParams.set('color',variant);
    history.replaceState(null,'',url);
  }
  function selectColor(event) {
    const button = event.target.closest('[data-color]');
    if (!button || busy) return;
    variant = Number(button.dataset.color);
    colorChoices.set(pool.id,variant);
    updateAddress();
    $('message').textContent = '';
    render();
  }
  $('variants').onclick = $('mobileVariants').onclick = selectColor;
  $('poolMenu').onclick = event => {
    if (busy) {event.preventDefault();return;}
    const button = event.target.closest('[data-pool]');
    if (busy || !button) return;
    $('pool').value = button.dataset.pool;
    $('pool').onchange();
  };
  $('catalog').onclick = () => {
    if (busy) return;
    const art = artFor(pool.id);
    const vehicle = art.vehicle ? '<img class="vehicle-preview" src="' + art.vehicle + '" alt="本展演載具">' : '';
    dialog('查看展品', '<div class="catalog-look"><img src="' + art.suits[variant-1] + '" alt="' + pool.title +
      '套裝">' + vehicle + '<p><strong>' + boxName() + '</strong><br>已取得 ' + state.obtained.length + '／' + pool.items.length +
      ' 件</p></div><div class="catalog-grid">' +
      pool.items.map(item => '<button type="button" data-show="' + item.id + '"><img src="' + getSimItemIcon(pool,item,variant) +
        '" alt=""><span>' + item.name + '</span><small>' + (state.obtained.includes(item.id) ? '已取得' : item.type) + '</small></button>').join('') + '</div>');
    $('modalBody').querySelector('.catalog-grid').onclick = event => {
      const btn = event.target.closest('[data-show]');
      if (btn) showItem(btn.dataset.show);
    };
  };
  $('mobileCoupon').onclick = () => $('coupon').click();
  $('preview').onclick = () => $('catalog').click();
  $('full').hidden = !document.fullscreenEnabled;
  $('full').onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { $('message').textContent = '此瀏覽器無法切換全螢幕，可將手機橫放以放大獎池。'; }
  };
  $('leaveFull').onclick = () => document.exitFullscreen();
  document.addEventListener('fullscreenchange', () => {$('full').textContent = document.fullscreenElement ? '離開全螢幕' : '全螢幕';});
  $('pool').onchange = () => {
    const standard = standardPools.find(([id]) => $('pool').value === 'waltz-' + id);
    if (standard) {location.href = 'waltz.html?pool=' + standard[0];return;}
    pool = choices.find(entry => entry.id === $('pool').value);
    variant = colorChoices.get(pool.id) || 1;
    updateAddress();
    $('message').textContent = '';
    render();
  };
  modal.onclick = event => {
    if (event.target === modal || (modal.classList.contains('result') && !event.target.closest('button'))) dismiss();
  };
  modal.onclose = () => {if (focusBeforeDialog?.isConnected) focusBeforeDialog.focus({preventScroll:true});};
  function revealSelectedExhibition() {
    const nav = $('poolMenu').parentElement;
    const selected = $('poolMenu').querySelector('button[aria-pressed=true]');
    if (!selected || !nav.clientHeight) return;
    const offset = selected.getBoundingClientRect().top - nav.getBoundingClientRect().top;
    if (offset + selected.offsetHeight > nav.clientHeight || offset < 0) {
      nav.scrollTop += offset - nav.clientHeight / 2 + selected.offsetHeight / 2;
    }
  }
  window.addEventListener('storage', event => {
    if (event.key === 'heartopia-theme') document.documentElement.dataset.theme = $('themeChoice').value = event.newValue || 'system';
    if (!busy) render();
  });
  render();
  requestAnimationFrame(revealSelectedExhibition);
})();
