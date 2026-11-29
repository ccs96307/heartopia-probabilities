(() => {
  const $ = (id) => document.getElementById(id);
  const dialog = $("dialog");
  const form = $("dialog-body");
  const ticketIcon = "sim-assets/icons/currency_23-5c773750de78fc5d.webp";
  const heartIcon = "sim-assets/icons/currency_2-5f285371ba040c0c.webp";
  const icon = (file, name = "") =>
    `<img class="currency" src="${file}" alt="${name}">`;
  const shortName = (entry) => entry.name.split("·").at(-1);
  const pools = [...waltzPools, ...creamWaltzPools];
  const isCream = () => pool.id.startsWith("cream-");
  const assetDir = () => (isCream() ? "cream-waltz-assets/" : "waltz-assets/");
  const route = new URLSearchParams(location.search).get("pool");
  let pool =
    pools.find(
      (entry) => entry.id === (route === "curtain" ? "stage" : route),
    ) || waltzPools[0];
  let couponChoice = "auto";
  let busy = false;
  let lastFocus;
  try {
    $("skip").checked = localStorage.getItem("heartopia-waltz-skip") === "yes";
  } catch {}
  const state = (batch = 1) =>
    HeartopiaSim.viewExhibition(pool, batch, couponChoice);
  const available = (v, item) => v.counts[item.icon] || 0;
  const rows = (html) => {
    form.innerHTML = html;
  };
  const list = pools.map((entry) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = entry.name;
    button.addEventListener("click", () => {
      if (busy) return;
      pool = entry;
      const url = new URL(location.href);
      url.searchParams.set("pool", entry.id === "stage" ? "curtain" : entry.id);
      history.replaceState(null, "", url);
      render();
    });
    $("pools").append(button);
    return button;
  });

  function render() {
    const single = state();
    const ten = state(10);
    $("last-draw").hidden = !single.last?.length;
    $("last-draw").disabled = busy;
    list.forEach((button, index) => {
      button.setAttribute("aria-pressed", pools[index] === pool);
      button.classList.toggle(
        "other-series",
        pools[index].id.startsWith("cream-") !== isCream(),
      );
    });
    document.title = pool.name + "｜心動小鎮模擬展演";
    $("stage").style.setProperty(
      "--scene",
      `url(${assetDir()}scene-${pool.id}.webp)`,
    );
    $("art").classList.toggle("cream", isCream());
    $("art").setAttribute("aria-label", pool.name + "實機展演舞台");
    $("art").replaceChildren();
    if (isCream()) {
      const logo = document.createElement("img");
      logo.alt = "";
      logo.className = "series-logo";
      logo.src =
        assetDir() +
        "logo-" +
        (pool.id === "cream-finale" ? "cream-finale" : "cream-overture") +
        ".webp";
      $("art").append(logo);
    }
    $("pool-title").textContent = pool.name;
    $("milestone").textContent =
      "展演回饋 " +
      (single.claimable
        ? "· 可領取"
        : single.drawCount +
          "/" +
          (single.checkpoints.find((x) => !x.claimed)?.at ??
            single.checkpoints.at(-1).at));
    $("quick-look").innerHTML =
      "<h2>展品預覽</h2><div>" +
      pool.items
        .slice(0, 6)
        .map(
          (i) =>
            '<button type="button"><img src="' +
            assetDir() +
            i.icon +
            '" alt=""><span>' +
            i.name +
            "</span></button>",
        )
        .join("") +
      '</div><p><a href="simulator.html">所有展演</a><a href="index.html">機率計算機</a></p>';
    $("quick-look")
      .querySelectorAll("button")
      .forEach((button) => {
        button.onclick = collection;
      });
    $("progress").textContent =
      (single.seenRare ? "距下次保底" : "首輪稀有保底") +
      " " +
      single.nextGuarantee +
      " 抽 · 已抽 " +
      single.drawCount +
      " 次";
    $("wallet").innerHTML =
      "<span>" +
      icon(heartIcon, "心鑽") +
      single.wallet.hearts +
      "</span>" +
      (single.wallet.limitedTickets
        ? '<span title="限時展演通票">◷ ' +
          single.wallet.limitedTickets +
          "</span>"
        : "") +
      "<span>" +
      icon(ticketIcon, "展演通票") +
      single.wallet.tickets +
      "</span><b>＋</b>";
    [
      [$("one"), single, "1次抽取"],
      [$("ten"), ten, "10次抽取"],
    ].forEach(([button, quote, label]) => {
      button.innerHTML =
        icon(ticketIcon) +
        quote.cost +
        (quote.coupon ? " <small>" + quote.baseCost + "</small>" : "") +
        " " +
        label;
      button.setAttribute(
        "aria-label",
        label + "，使用" + quote.cost + "張展演通票",
      );
      button.disabled = busy;
    });
  }
  let statusTimer;
  function notify(text) {
    $("message").textContent = text;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      $("message").textContent = "";
    }, 4300);
  }
  function openDialog(content, style = "") {
    if (!dialog.open) lastFocus = document.activeElement;
    dialog.className = style;
    rows(content);
    if (!dialog.open) dialog.showModal();
  }
  dialog.addEventListener("close", () => {
    lastFocus?.focus();
  });
  $("close").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog) {
      const box = dialog.getBoundingClientRect();
      if (
        e.clientX < box.left ||
        e.clientX > box.right ||
        e.clientY < box.top ||
        e.clientY > box.bottom
      )
        dialog.close();
    }
  };
  function rules() {
    const unknown = pool.items.filter((item) => item.stubs === null).length;
    const wiki = isCream() ? "cream-waltz" : "midnight-waltz";
    const official = isCream()
      ? "https://town.starforce.tw/news?id=k4yyjv4LTfUT"
      : "https://heartopia.xd.com/news?id=6i1qrv28wuDx&amp;lang=zh-TW";
    const footage = isCream()
      ? "https://www.youtube.com/watch?v=ysmH6WIIrIk&amp;t=" +
        (pool.id === "cream-finale" ? 168 : 1) +
        "s"
      : "https://www.youtube.com/watch?v=-Uj3E8ML05M&amp;t=2240s";
    const sceneSources = {
      dancer: ["CkEwr9Z4VN4", 733, "舞者舞台（日文實機）"],
      guard: ["CkEwr9Z4VN4", 572, "衛兵舞台（日文實機）"],
      stage: ["CkEwr9Z4VN4", 200, "幕啟舞台（日文實機）"],
      "cream-concerto": ["H48Bs1DRm1c", 71, "樂饗舞台（簡中實機）"],
    };
    const extra = sceneSources[pool.id];
    openDialog(
      "<h2>" +
        pool.name +
        "｜展演規則</h2><ul><li>每次使用6張展演通票，10次使用60張。限時展演通票優先扣除，折扣券可在確認前選擇。</li>" +
        "<li>稀有展品總機率 " +
        pool.rareRate +
        "%。前10抽必得稀有展品，其後每" +
        pool.pity +
        "抽必得尚未獲得的稀有展品。稀有展品集齊後，保底可抽到重複稀有展品。提前符合當輪保底條件會重新計數。</li>" +
        "<li>每日上限9999抽，台灣時間早上6時重計。</li><li>重複展品轉為展演紀念票根。本池有" +
        unknown +
        "項的換算數量仍待核實，會記錄為待核實筆數。</li></ul>" +
        '<p>本站以官方分級機率抽樣，再套用公布的保底條件。每項基礎機率可在「檢視展品」查看。</p><p class="rules-links">' +
        '<a href="' +
        official +
        '" target="_blank" rel="noopener">官方機率公示</a>' +
        '<a href="https://heartopia.lol/zh-hant/events/' +
        wiki +
        '/" target="_blank" rel="noopener">展演說明與圖示</a>' +
        '<a href="' +
        footage +
        '" target="_blank" rel="noopener">繁中實機舞台</a>' +
        (extra
          ? '<a href="https://www.youtube.com/watch?v=' +
            extra[0] +
            "&amp;t=" +
            extra[1] +
            's" target="_blank" rel="noopener">' +
            extra[2] +
            "</a>"
          : "") +
        '<a href="https://www.youtube.com/watch?v=ysmH6WIIrIk&amp;t=53s" target="_blank" rel="noopener">繁中十連抽・五星翻牌</a>' +
        '<a href="https://www.youtube.com/watch?v=ysmH6WIIrIk&amp;t=133s" target="_blank" rel="noopener">繁中單抽・普通展品</a>' +
        '<a href="https://www.youtube.com/watch?v=ysmH6WIIrIk&amp;t=182s" target="_blank" rel="noopener">繁中十連抽・四星翻牌</a>' +
        '<a href="https://tidebell.com/events/' +
        wiki +
        '" target="_blank" rel="noopener">重複票根資料</a></p>' +
        "<p>本站使用原創紙卡動畫與分類圖示揭曉展品。抽到重複品時，結算會保留展品名稱並列出兌換票根。</p>" +
        '<p class="rules-links"><a href="simulator.html">所有展演</a><a href="index.html">機率計算機</a></p>',
    );
  }
  function collection() {
    const v = state();
    const summary =
      Object.keys(v.counts).length +
      " / " +
      pool.items.length +
      " 件 · 此展演已核實票根 " +
      v.stubs +
      (v.unknownStubs ? " · 另有 " + v.unknownStubs + " 筆換算待核實" : "");
    openDialog(
      "<h2>" +
        pool.name +
        "｜檢視展品</h2><p>" +
        summary +
        "</p>" +
        pool.items
          .map(
            (item) =>
              '<div class="prize-row"><img src="' +
              assetDir() +
              item.icon +
              '" alt=""><span class="' +
              (item.rare ? "rare-id" : "") +
              '">' +
              item.name +
              "<br><small>" +
              (item.rare ? "稀有展品" : "普通展品") +
              "　" +
              item.rate.toFixed(4) +
              "%</small></span><small>" +
              (available(v, item)
                ? "✓ 已取得 " + available(v, item) + " 次"
                : "尚未取得") +
              "</small></div>",
          )
          .join("") +
        '<p><button class="action" id="clear">重開此展演</button></p>',
    );
    $("clear").onclick = () => {
      openDialog(
        "<h2>重開" +
          shortName(pool) +
          '展演？</h2><p>將清除此展演的收集、票根與保底進度。共用錢包會保留現有餘額。</p><div class="choices"><button class="cancel" id="back">取消</button><button id="yes">重開</button></div>',
      );
      $("back").onclick = collection;
      $("yes").onclick = async () => {
        await HeartopiaSim.resetExhibition(pool);
        render();
        dialog.close();
      };
    };
  }
  function wallet() {
    const v = state();
    openDialog(
      '<h2>模擬錢包</h2><div class="balance-list"><span>' +
        icon(heartIcon) +
        "心鑽 " +
        v.wallet.hearts +
        "</span><span>限時展演通票 " +
        v.wallet.limitedTickets +
        "</span><span>" +
        icon(ticketIcon) +
        "展演通票 " +
        v.wallet.tickets +
        '</span></div><p>此錢包與其他模擬展演共用。限時票及折扣券為模擬贈送，可免費補充。</p><div class="choices">' +
        '<button id="top-up">免費補滿</button><button id="exchange" class="cancel">10 心鑽換 1 張通票</button></div>',
    );
    $("top-up").onclick = async () => {
      await HeartopiaSim.refill(pool);
      render();
      wallet();
      notify("模擬資源已補滿");
    };
    $("exchange").onclick = async () => {
      const res = await HeartopiaSim.exchangeTickets(pool, "1", 1);
      render();
      wallet();
      notify(res.ok ? "已兌換 1 張展演通票" : "心鑽不足");
    };
  }
  function coupons() {
    const v = state(10);
    const options = [
      { id: "auto", name: "自動使用可用折扣券" },
      ...v.coupons,
      { id: "none", name: "不使用折扣券" },
    ];
    openDialog(
      "<h2>折扣券</h2><p>每次確認最多使用一張。折扣門檻以單抽或十連的原價計算。</p>" +
        options
          .map(
            (o) =>
              '<label class="coupon-row"><input name="coupon" type="radio" value="' +
              o.id +
              '" ' +
              (couponChoice === o.id ? "checked" : "") +
              ">" +
              o.name +
              (o.count !== undefined
                ? "<small>滿" +
                  o.minimum +
                  "張折" +
                  o.discount +
                  "張　× " +
                  o.count +
                  "</small>"
                : "") +
              "</label>",
          )
          .join(""),
    );
    form.querySelectorAll("input").forEach((input) => {
      input.onchange = () => {
        couponChoice = input.value;
        render();
        dialog.close();
      };
    });
  }
  function milestones() {
    const v = state();
    openDialog(
      "<h2>展演回饋</h2><p>" +
        pool.name +
        "累計抽取 " +
        v.drawCount +
        " 次</p>" +
        v.checkpoints
          .map(
            (c) =>
              '<div class="prize-row"><strong>' +
              c.at +
              " 次</strong>" +
              icon(ticketIcon) +
              c.tickets +
              " 張展演通票<small>" +
              (c.claimed
                ? "已領取"
                : v.drawCount >= c.at
                  ? "可領取"
                  : "尚未達成") +
              "</small></div>",
          )
          .join("") +
        (v.claimable
          ? '<p><button type="button" class="action" id="claim">領取 ' +
            v.claimable +
            " 張</button></p>"
          : ""),
    );
    if (v.claimable)
      $("claim").onclick = async () => {
        const claimed = await HeartopiaSim.claimExhibition(pool);
        render();
        milestones();
        if (claimed) notify("已領取 " + claimed + " 張模擬展演通票");
      };
  }
  $("milestone").onclick = milestones;
  $("odds").onclick = rules;
  $("collection").onclick = collection;
  $("wallet").onclick = wallet;
  $("coupons").onclick = coupons;
  $("skip").onchange = () => {
    try {
      localStorage.setItem(
        "heartopia-waltz-skip",
        $("skip").checked ? "yes" : "no",
      );
    } catch {}
  };

  const overlay = $("opening");
  const soundKey = "heartopia.sim.sound";
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const notes = {
    prompt: [330],
    confirm: [392, 523],
    close: [294],
    unfolding: [330, 440, 550],
    common: [440, 554],
    gold: [392, 494, 659],
    rainbow: [349, 440, 554, 698],
    receipt: [440, 660],
  };
  let soundOn = true;
  let audio;
  let volume;
  let skipRequested = false;
  let finishPhase;
  let settlementBatch = 1;
  let settlementQuote;
  let previousFocus;

  function updateSound() {
    try {
      soundOn = localStorage.getItem(soundKey) !== "off";
    } catch {}
    if (volume) volume.gain.value = soundOn && !document.hidden ? 0.13 : 0;
    for (const button of [$("sound-main"), $("sound-now")]) {
      button.textContent = soundOn ? "音效開" : "音效關";
      button.setAttribute("aria-pressed", String(soundOn));
      button.setAttribute(
        "aria-label",
        soundOn ? "關閉模擬音效" : "開啟模擬音效",
      );
    }
  }
  function toggleSound() {
    soundOn = !soundOn;
    try {
      localStorage.setItem(soundKey, soundOn ? "on" : "off");
    } catch {}
    updateSound();
    if (soundOn) playTone("prompt");
  }

  // Short synthesized chimes accompany the paper reveal without a media download.
  function playTone(kind) {
    if (!soundOn || document.hidden) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      if (!audio) {
        audio = new Audio();
        volume = audio.createGain();
        volume.gain.value = 0.13;
        volume.connect(audio.destination);
      }
      if (audio.state !== "running") audio.resume().catch(() => {});
      notes[kind].forEach((frequency, index) => {
        const oscillator = audio.createOscillator();
        const envelope = audio.createGain();
        const onset = audio.currentTime + index * 0.085;
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        envelope.gain.setValueAtTime(0.001, onset);
        envelope.gain.exponentialRampToValueAtTime(0.48, onset + 0.013);
        envelope.gain.exponentialRampToValueAtTime(0.001, onset + 0.22);
        oscillator.connect(envelope).connect(volume);
        oscillator.onended = () => {
          oscillator.disconnect();
          envelope.disconnect();
        };
        oscillator.start(onset);
        oscillator.stop(onset + 0.23);
      });
    } catch {
      /* Sound is optional when the browser disables its audio mixer. */
    }
  }
  updateSound();
  $("sound-main").onclick = toggleSound;
  $("sound-now").onclick = toggleSound;
  window.addEventListener("storage", (event) => {
    if (event.key === soundKey || event.key === null) updateSound();
  });
  function skipSequence() {
    skipRequested = true;
    overlay.dataset.animate = "off";
    finishPhase?.();
  }
  $("skip-now").onclick = skipSequence;
  reducedMotion.addEventListener("change", (event) => {
    if (event.matches && !overlay.hidden) skipSequence();
  });
  document.addEventListener("visibilitychange", () => {
    updateSound();
    if (document.hidden && !overlay.hidden) skipSequence();
  });
  window.addEventListener("pagehide", () => {
    if (volume) volume.gain.value = 0;
    if (!overlay.hidden) skipSequence();
  });
  function overlayActive(open) {
    for (const element of overlay.parentElement.children) {
      if (element !== overlay) element.inert = open;
    }
    overlay.hidden = !open;
  }
  overlay.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      if ($("settlement").hidden) skipSequence();
      else closeRewards();
    } else if (event.key === "Tab") {
      const buttons = Array.from(
        overlay.querySelectorAll("button, [tabindex='0']"),
      ).filter((b) => b.getClientRects().length);
      if (!buttons.length) return;
      if (event.shiftKey && document.activeElement === buttons[0]) {
        event.preventDefault();
        buttons.at(-1).focus();
      } else if (!event.shiftKey && document.activeElement === buttons.at(-1)) {
        event.preventDefault();
        buttons[0].focus();
      }
    }
  });

  const grades = { common: "普通展品", gold: "四星展品", rainbow: "五星展品" };
  const paperColors = ["#f9d996", "#a7ddbd", "#edab8d", "#a9d7d8"];
  for (let index = 0; index < 12; index++) {
    const petal = document.createElement("i");
    petal.style.setProperty("--turn", index * 30 + 8 + "deg");
    petal.style.setProperty("--tint", paperColors[index % paperColors.length]);
    $("paper-scatter").append(petal);
  }
  function grade(item) {
    return item.rare
      ? fiveStarExhibits.has(item.name)
        ? "rainbow"
        : "gold"
      : "common";
  }

  // Each exhibit receives its own printed color and a generic category illustration.
  const marks = [
    [/髮|雙馬尾|髻/, "💇"],
    [/帽|頭冠|頭箍/, "🎩"],
    [/鞋|靴/, "👞"],
    [/襪/, "🧦"],
    [/手套/, "🧤"],
    [/裙/, "👗"],
    [/褲/, "👖"],
    [/上衣|外套|襯衫|禮衫|披肩|領|女僕裝|禮裝|變身裝/, "🧥"],
    [/包|行李/, "👜"],
    [/蝴蝶結|緞帶|綬帶/, "🎀"],
    [/劍|矛/, "⚔️"],
    [/眉|眼|睫|眼鏡/, "👁️"],
    [/鞋帶|串珠|飾|鏈/, "💎"],
    [/書|譜/, "📚"],
    [/鋼琴|管風琴|樂器|琴|指揮棒/, "🎵"],
    [/燈|燭/, "💡"],
    [/窗/, "🪟"],
    [/門/, "🚪"],
    [/椅|凳|沙發/, "🪑"],
    [/床/, "🛏️"],
    [/櫃|桌|檯|架/, "🗄️"],
    [/簾/, "🪡"],
    [/屋|磚|牆|柱|階|頂|地板|地毯|梯/, "🏛️"],
    [/熊|玩偶|玩具/, "🧸"],
    [/花|草植/, "🌼"],
    [/糕|糖|甜|奶油|烤|蛋撻/, "🍰"],
  ];
  function setMark(element, name) {
    const seed = Array.from(name).reduce(
      (n, char) => (n * 31 + char.codePointAt(0)) >>> 0,
      7,
    );
    element.textContent =
      marks.find(([pattern]) => pattern.test(name))?.[1] ?? "✦";
    element.style.setProperty("--stamp-hue", seed % 360);
    element.style.setProperty("--stamp-angle", (seed % 41) - 20 + "deg");
  }
  function outcomeText(hit, item) {
    const status = hit.duplicate
      ? "重複 · " +
        (item.stubs == null ? "票根數量待核實" : "票根 +" + item.stubs)
      : "新獲得";
    return status + (hit.guaranteed ? " · 保底" : "");
  }

  function unfold() {
    const opening = $("unfold");
    opening.hidden = false;
    $("unfold-pool").textContent = pool.name;
    playTone("unfolding");
    return new Promise((resolve) => {
      const timer = setTimeout(() => finishPhase?.(), 1200);
      finishPhase = () => {
        clearTimeout(timer);
        opening.hidden = true;
        finishPhase = undefined;
        resolve();
      };
    });
  }
  function showItem(hit, item, index, total) {
    const reveal = $("reveal-item");
    const quality = grade(item);
    reveal.hidden = false;
    reveal.dataset.quality = quality;
    $("reveal-index").textContent = "第 " + index + " / " + total + " 件";
    setMark($("reveal-icon"), item.name);
    $("reveal-grade").textContent = grades[quality];
    $("reveal-name").textContent = item.name;
    $("reveal-status").textContent = outcomeText(hit, item);
    reveal.setAttribute(
      "aria-label",
      [
        index + "/" + total,
        item.name,
        grades[quality],
        outcomeText(hit, item),
        "點擊繼續",
      ].join("，"),
    );
    // Consecutive items can render in the same frame; restart their entry motion explicitly.
    for (const animation of reveal.getAnimations?.({ subtree: true }) ?? [])
      animation.currentTime = 0;
    playTone(quality);
    reveal.focus({ preventScroll: true });
    return new Promise((resolve) => {
      finishPhase = () => {
        reveal.hidden = true;
        reveal.onclick = null;
        finishPhase = undefined;
        resolve();
      };
      reveal.onclick = finishPhase;
    });
  }

  function closeRewards() {
    playTone("close");
    $("settlement").hidden = true;
    overlayActive(false);
    previousFocus?.focus({ preventScroll: true });
  }
  $("done").onclick = closeRewards;
  $("again").onclick = () => {
    closeRewards();
    executeDraw(settlementBatch, settlementQuote);
  };

  function rewardCard(hit, item, index) {
    const card = document.createElement("li");
    const quality = grade(item);
    card.className = "prize-card" + (hit.duplicate ? " converted" : "");
    card.dataset.quality = quality;
    card.style.setProperty("--delay", Math.min(index * 35, 210) + "ms");
    const heading = document.createElement("span");
    heading.className = "card-heading";
    const mark = document.createElement("span");
    mark.className = "exhibit-mark";
    mark.setAttribute("aria-hidden", "true");
    setMark(mark, item.name);
    const tier = document.createElement("span");
    tier.className = "card-grade";
    tier.textContent = grades[quality];
    heading.append(mark, tier);
    const name = document.createElement("strong");
    name.className = "won-name";
    name.textContent = item.name;
    const status = document.createElement("span");
    status.className = "won-status";
    status.textContent = outcomeText(hit, item);
    card.append(heading, name, status);
    return card;
  }
  function rewards(entries, batch, reviewing = false) {
    settlementBatch = batch;
    settlementQuote = state(batch);
    const fresh = entries.filter(({ hit }) => !hit.duplicate).length;
    $("receipt-pool").textContent = pool.name;
    $("settlement-title").textContent = reviewing ? "上次抽取" : "本次抽取";
    $("receipt-summary").textContent =
      entries.length +
      " 件展品 · 新獲得 " +
      fresh +
      " 件 · 重複 " +
      (entries.length - fresh) +
      " 件";
    $("unfold").hidden = true;
    $("reveal-item").hidden = true;
    $("skip-now").hidden = true;
    const prizes = $("prizes");
    prizes.classList.toggle("single", batch === 1);
    prizes.replaceChildren(
      ...entries.map(({ hit, item }, index) => rewardCard(hit, item, index)),
    );
    prizes.scrollTop = 0;
    $("again").textContent =
      (batch === 1 ? "再抽 1 次" : "再抽 10 次") +
      " · " +
      settlementQuote.cost +
      " 張票";
    $("settlement").hidden = false;
    playTone(reviewing ? "prompt" : "receipt");
    $("done").focus({ preventScroll: true });
  }
  function drawnEntries(view) {
    return (view.last ?? []).map((hit) => ({
      hit,
      item: pool.items.find((item) => item.icon === hit.icon),
    }));
  }
  $("last-draw").onclick = () => {
    const entries = drawnEntries(state());
    if (busy || !entries.length) return;
    previousFocus = $("last-draw");
    overlay.dataset.animate = "off";
    overlayActive(true);
    rewards(entries, entries.length, true);
  };
  async function showDraw(view, batch) {
    previousFocus = batch === 1 ? $("one") : $("ten");
    skipRequested =
      $("skip").checked || reducedMotion.matches || document.hidden;
    overlay.dataset.animate = skipRequested ? "off" : "on";
    $("settlement").hidden = true;
    $("reveal-item").hidden = true;
    $("skip-now").hidden = false;
    overlayActive(true);
    $("skip-now").focus({ preventScroll: true });
    const entries = drawnEntries(view);
    if (!skipRequested) await unfold();
    for (const [index, { hit, item }] of entries.entries()) {
      if (skipRequested) break;
      await showItem(hit, item, index + 1, batch);
    }
    rewards(entries, batch);
  }

  function confirmDraw(batch) {
    if (busy) return;
    const q = state(batch);
    if (q.cost > q.balance) {
      wallet();
      notify("展演通票不足，可免費補滿");
      return;
    }
    playTone("prompt");
    openDialog(
      '<div class="confirm"><h2>確定進行' +
        batch +
        "次展演紀念品抽取嗎</h2>" +
        (q.coupon ? "<b>" + q.coupon.name + "</b>" : "") +
        '<p><span class="price">' +
        icon(ticketIcon) +
        q.cost +
        (q.coupon ? " <s>" + q.baseCost + "</s>" : "") +
        "</span></p>" +
        '<div class="choices"><button id="no" class="cancel">取消</button><button id="go">確定</button></div></div>',
    );
    $("no").onclick = () => {
      playTone("close");
      dialog.close();
    };
    $("go").onclick = () => {
      playTone("confirm");
      $("go").disabled = true;
      executeDraw(batch, q);
    };
  }
  async function executeDraw(batch, quote) {
    if (busy) return;
    busy = true;
    try {
      const result = await HeartopiaSim.drawExhibition(
        pool,
        batch,
        quote.drawCount,
        couponChoice,
        quote.cost,
      );
      if (!result.ok) {
        if (dialog.open) dialog.close();
        if (result.reason === "funds") wallet();
        notify(
          result.reason === "limit"
            ? "已達每日抽取上限"
            : result.reason === "funds"
              ? "展演通票不足"
              : "展演進度或折扣已更新，請重新確認",
        );
        return;
      }
      if (dialog.open) dialog.close();
      render();
      await showDraw(result.view, batch);
    } finally {
      busy = false;
      render();
    }
  }
  $("one").onclick = () => confirmDraw(1);
  $("ten").onclick = () => confirmDraw(10);
  window.addEventListener("storage", () => {
    if (!busy) render();
  });
  render();
})();
