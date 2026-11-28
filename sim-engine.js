// Shared by the simulated draw screen. The calculator uses separate storage keys.
const HeartopiaSim = (() => {
  // The shared starting funds and free refills are practice resources.
  const startingWallet = Object.freeze({hearts: 3600, tickets: 360, crystals: 2620, limitedTickets: 18});
  // The bakery recording at https://www.youtube.com/watch?v=ktnFTW9CeqE&t=19s
  // shows both coupons, limited tickets spent first, and a 9-ticket draw reduced to 4.
  const discountCoupons = [
    {id: '60-30', name: '60-30折扣券', minimum: 60, discount: 30},
    {id: '6-5', name: '6-5折扣券', minimum: 6, discount: 5}
  ];
  const startingCoupons = {'60-30': 1, '6-5': 1};
  const saveKey = 'heartopia-simulator.wallet.v1';
  const ticketPrice = 10;
  let memory;
  let storage;
  try {
    storage = window.localStorage;
  } catch {
    // A private window may allow play but deny storage.
  }

  function sessionKey(pool, variant) {
    return `${encodeURIComponent(pool.id)}/${encodeURIComponent(variant)}`;
  }

  function read() {
    let raw = memory;
    if (storage) {
      try {
        raw = storage.getItem(saveKey);
      } catch {
        storage = undefined;
      }
    }
    if (typeof raw === 'string') {
      try {
        const record = JSON.parse(raw);
        if (record?.wallet && record.sessions && typeof record.sessions === 'object') {
          // Saves from before the coupon feature already have regular funds and history.
          record.wallet.limitedTickets ??= startingWallet.limitedTickets;
          record.coupons ??= {...startingCoupons};
          const validCount = value => Number.isSafeInteger(value) && value >= 0;
          if (Object.keys(startingWallet).every(key => validCount(record.wallet[key])) &&
              discountCoupons.every(coupon => validCount(record.coupons[coupon.id]))) return record;
        }
      } catch {
        // Rebuild an unreadable practice save.
      }
    }
    return {wallet: {...startingWallet}, coupons: {...startingCoupons}, sessions: {}};
  }

  function write(record) {
    const raw = JSON.stringify(record);
    memory = raw;
    if (storage) {
      try {
        storage.setItem(saveKey, raw);
      } catch {
        storage = undefined;
      }
    }
  }

  // Historical entries remember the coupon and ticket split used at confirmation.
  // Older item-ID entries were charged at full price from the permanent wallet.
  function snapshot(pool, record, key, couponChoice = 'auto') {
    const grandPrizeId = pool.grandPrizeId ?? pool.items.find(item => item.type.includes('大獎'))?.id;
    if (!pool.items.some(item => item.id === grandPrizeId)) {
      throw new Error(`找不到「${pool.title}」的大獎資料`);
    }

    const obtained = new Set();
    const history = [];
    let spent = 0;
    const draws = record.sessions[key];
    for (const turnRecord of Array.isArray(draws) ? draws : []) {
      const id = turnRecord?.itemId ?? turnRecord;
      const turn = history.length;
      const item = pool.items.find(candidate => candidate.id === id);
      if (!item || obtained.has(id) || !(item.rate[turn] > 0)) break;
      const baseCost = pool.draws[turn];
      const coupon = discountCoupons.find(entry => entry.id === turnRecord?.couponId);
      const cost = baseCost - (coupon?.discount ?? 0);
      const granted = [id];
      if (id === grandPrizeId) {
        for (const other of pool.items) {
          if (other.id !== id && !obtained.has(other.id)) granted.push(other.id);
        }
      }
      granted.forEach(reward => obtained.add(reward));
      spent += cost;
      const limitedTickets = turnRecord?.limitedTickets ?? 0;
      const payment = pool.currency === '展演通票' ? {limitedTickets, tickets: cost - limitedTickets} : null;
      history.push({itemId: id, baseCost, cost, coupon: coupon ?? null, payment, granted});
    }

    const drawCount = history.length;
    const complete = obtained.size === pool.items.length;
    const currency = pool.currency ?? '月光水晶';
    const resource = resourceKey(currency);
    const usesTickets = resource === 'tickets';
    const baseCost = complete ? 0 : pool.draws[drawCount];
    const {coupons, coupon, cost, payment} = ticketQuote(record, baseCost, couponChoice, usesTickets);
    const remaining = pool.items.filter(item => !obtained.has(item.id));
    const weight = remaining.reduce((sum, item) => sum + item.rate[drawCount], 0);
    if (!complete && !(weight > 0)) throw new Error('本抽缺少機率資料');

    // Same conditional estimate as the calculator. Only the direct outcomes
    // form a distribution; the inclusive rates also count the grand-prize gifts.
    const direct = new Map(remaining.map(item => [item.id, 100 * item.rate[drawCount] / weight]));
    const giftRate = direct.get(grandPrizeId) ?? 0;
    const rates = pool.items.map(item => {
      const own = direct.get(item.id) ?? 0;
      const gift = !obtained.has(item.id) && item.id !== grandPrizeId ? giftRate : 0;
      return {id: item.id, direct: own, inclusive: Math.min(100, own + gift)};
    });

    return {
      drawCount, complete, spent, history, rates, obtained: [...obtained],
      wallet: {...record.wallet}, balance: record.wallet[resource] + (usesTickets ? record.wallet.limitedTickets : 0),
      baseCost, cost, coupons, coupon, payment, currency
    };
  }

  function ticketQuote(record, baseCost, couponChoice, usesTickets = true) {
    const coupons = discountCoupons.map(coupon => ({
      ...coupon,
      count: record.coupons[coupon.id],
      eligible: usesTickets && baseCost >= coupon.minimum && record.coupons[coupon.id] > 0
    }));
    const coupon = coupons.find(entry => entry.eligible && (couponChoice === 'auto' || couponChoice === entry.id)) ?? null;
    const cost = baseCost - (coupon?.discount ?? 0);
    const limitedTickets = usesTickets ? Math.min(record.wallet.limitedTickets, cost) : 0;
    const payment = usesTickets ? {limitedTickets, tickets: cost - limitedTickets} : null;
    return {baseCost, coupons, coupon, cost, payment};
  }

  function resourceKey(currency) {
    if (currency === '展演通票') return 'tickets';
    if (currency === '月光水晶') return 'crystals';
    if (currency === '心鑽') return 'hearts';
    throw new Error(`無法辨識消耗資源「${currency}」`);
  }

  function view(pool, variant = '1', couponChoice = 'auto') {
    return snapshot(pool, read(), sessionKey(pool, variant), couponChoice);
  }

  // Browsers that support Web Locks serialize draws across tabs.
  async function change(pool, variant, action) {
    const key = sessionKey(pool, variant);
    const update = () => action(key, read());
    if (typeof navigator !== 'undefined' && navigator.locks) {
      return navigator.locks.request(saveKey, update);
    }
    return update();
  }

  // Pass drawCount, coupon choice, and cost from the confirmed view. A price
  // changed by another tab consuming a coupon also requires a fresh quote.
  async function draw(pool, variant = '1', expectedDrawCount, couponChoice = 'auto', expectedCost) {
    return change(pool, variant, (key, record) => {
      const before = snapshot(pool, record, key, couponChoice);
      if ((expectedDrawCount !== undefined && expectedDrawCount !== before.drawCount) ||
          (expectedCost !== undefined && expectedCost !== before.cost)) {
        return {ok: false, reason: 'changed', view: before};
      }
      if (before.complete) return {ok: false, reason: 'complete', view: before};
      if (before.balance < before.cost) return {ok: false, reason: 'funds', view: before};

      const possible = before.rates.filter(item => item.direct > 0);
      let roll = Math.random() * 100;
      let selected = possible[possible.length - 1];
      for (const candidate of possible) {
        roll -= candidate.direct;
        if (roll < 0) {
          selected = candidate;
          break;
        }
      }

      const turn = {itemId: selected.id};
      if (before.payment) {
        turn.limitedTickets = before.payment.limitedTickets;
        record.wallet.limitedTickets -= before.payment.limitedTickets;
        record.wallet.tickets -= before.payment.tickets;
      } else {
        record.wallet[resourceKey(before.currency)] -= before.cost;
      }
      if (before.coupon) {
        turn.couponId = before.coupon.id;
        record.coupons[before.coupon.id] -= 1;
      }
      const previous = before.drawCount ? record.sessions[key].slice(0, before.drawCount) : [];
      record.sessions[key] = [...previous, turn];
      const after = snapshot(pool, record, key, couponChoice);
      write(record);
      return {ok: true, ...after.history[after.drawCount - 1], view: after};
    });
  }

  async function reset(pool, variant = '1') {
    return change(pool, variant, (key, record) => {
      delete record.sessions[key];
      write(record);
      return snapshot(pool, record, key);
    });
  }

  async function refill(pool, variant = '1') {
    return change(pool, variant, (key, record) => {
      for (const [resource, minimum] of Object.entries(startingWallet)) {
        record.wallet[resource] = Math.max(minimum, record.wallet[resource]);
      }
      for (const [id, minimum] of Object.entries(startingCoupons)) {
        record.coupons[id] = Math.max(minimum, record.coupons[id]);
      }
      write(record);
      return pool.pity ? exhibitionView(pool, record) : snapshot(pool, record, key);
    });
  }

  async function exchangeTickets(pool, variant, count) {
    return change(pool, variant, (key, record) => {
      const current = pool.pity ? exhibitionView(pool, record) : snapshot(pool, record, key);
      if (!Number.isSafeInteger(count) || count < 1 ||
          !Number.isSafeInteger(record.wallet.tickets + count)) {
        return {ok: false, reason: 'quantity', view: current};
      }
      if (count > Math.floor(record.wallet.hearts / ticketPrice)) {
        return {ok: false, reason: 'funds', view: current};
      }
      record.wallet.hearts -= count * ticketPrice;
      record.wallet.tickets += count;
      write(record);
      return {ok: true, view: pool.pity ? exhibitionView(pool, record) : snapshot(pool, record, key)};
    });
  }


  // Repeatable exhibitions have independent pity and collections, and share
  // the same virtual ticket wallet and coupon balances as the limited boxes.
  function exhibitionView(pool, record, batch = 1, couponChoice = 'auto') {
    if (![1, 10].includes(batch)) throw new RangeError('展演可抽取1次或10次');
    const today = new Date(Date.now() + 2 * 3600000).toISOString().slice(0, 10);
    const prior = record.exhibitions?.[pool.id];
    const state = prior ?? {
      drawCount: 0, since: 0, seenRare: false, counts: {}, spent: 0, stubs: 0,
      unknownStubs: 0, last: [], day: today, daily: 0
    };
    const dayState = state.day === today ? {} : {day: today, daily: 0};
    const checkpoints = [15, 50, 100, pool.pity === 30 ? 200 : 150].map((at, index) => ({
      at, tickets: index === 3 ? 60 : 30, claimed: Boolean(state.claimed?.includes(at))
    }));
    const claimable = checkpoints.reduce((total, c) => total + (state.drawCount >= c.at && !c.claimed ? c.tickets : 0), 0);
    return {checkpoints, claimable,
      ...state, ...dayState, wallet: {...record.wallet}, balance: record.wallet.tickets + record.wallet.limitedTickets,
      ...ticketQuote(record, 6 * batch, couponChoice),
      nextGuarantee: (state.seenRare ? pool.pity : 10) - state.since
    };
  }

  function viewExhibition(pool, batch = 1, couponChoice = 'auto') {
    return exhibitionView(pool, read(), batch, couponChoice);
  }

  function sampleExhibit(pool, state) {
    const rare = pool.items.filter(item => item.rare);
    const uncollected = rare.filter(item => !state.counts[item.icon]);
    const deadline = state.seenRare ? pool.pity : 10;
    const guaranteed = state.since + 1 >= deadline;
    let options;
    if (guaranteed) options = uncollected.length ? uncollected : rare;
    else options = Math.random() * 100 < pool.rareRate ? rare : pool.items.filter(item => !item.rare);
    // XD lists the same probability for each item in each rarity tier.
    const item = options[Math.floor(Math.random() * options.length)];
    const copies = state.counts[item.icon] ?? 0;
    const advancesGuarantee = item.rare && (!copies || !uncollected.length || !state.seenRare);
    state.since = advancesGuarantee ? 0 : state.since + 1;
    if (item.rare) state.seenRare = true;
    state.counts[item.icon] = copies + 1;
    state.drawCount++;
    state.daily++;
    if (copies && item.stubs === null) state.unknownStubs++;
    else if (copies) state.stubs += item.stubs;
    return {icon: item.icon, duplicate: copies > 0, guaranteed};
  }

  async function drawExhibition(pool, batch, expectedDrawCount, couponChoice, expectedCost) {
    return change(pool, 'exhibition', (_key, record) => {
      const view = exhibitionView(pool, record, batch, couponChoice);
      if (view.drawCount !== expectedDrawCount || view.cost !== expectedCost) {
        return {ok: false, reason: 'changed', view};
      }
      if (view.daily + batch > 9999) return {ok: false, reason: 'limit', view};
      if (view.balance < view.cost) return {ok: false, reason: 'funds', view};
      const {drawCount, since, seenRare, counts, spent, stubs, unknownStubs, day, daily} = view;
      const state = {drawCount, since, seenRare, counts: {...counts}, spent: spent + view.cost, stubs, unknownStubs, day, daily, claimed: view.claimed ?? []};
      state.last = Array.from({length: batch}, () => sampleExhibit(pool, state));
      record.wallet.limitedTickets -= view.payment.limitedTickets;
      record.wallet.tickets -= view.payment.tickets;
      if (view.coupon) record.coupons[view.coupon.id]--;
      record.exhibitions ??= {};
      record.exhibitions[pool.id] = state;
      write(record);
      return {ok: true, view: exhibitionView(pool, record, batch, couponChoice)};
    });
  }

  async function claimExhibition(pool) {
    return change(pool, 'exhibition', (_key, record) => {
      const view = exhibitionView(pool, record);
      if (!view.claimable) return 0;
      record.exhibitions[pool.id].claimed = view.checkpoints.filter(c => view.drawCount >= c.at).map(c => c.at);
      record.wallet.tickets += view.claimable;
      write(record);
      return view.claimable;
    });
  }

  async function resetExhibition(pool) {
    return change(pool, 'exhibition', (_key, record) => {
      if (record.exhibitions) delete record.exhibitions[pool.id];
      write(record);
      return exhibitionView(pool, record);
    });
  }

  return Object.freeze({view, draw, reset, refill, exchangeTickets, ticketPrice, viewExhibition, drawExhibition, resetExhibition, claimExhibition});
})();
