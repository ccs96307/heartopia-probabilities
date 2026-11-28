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
      ? "https://www.youtube.com/watch?v=ysmH6WIIrIk"
      : "https://www.youtube.com/watch?v=-Uj3E8ML05M&amp;t=2240s";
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
        '<a href="https://www.youtube.com/watch?v=CkEwr9Z4VN4&amp;t=8s" target="_blank" rel="noopener">實機展演動畫</a>' +
        '<a href="https://tidebell.com/events/' +
        wiki +
        '" target="_blank" rel="noopener">重複票根資料</a></p>' +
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

  let endAnimation;
  $("skip-now").onclick = () => endAnimation?.();
  async function animateDraw() {
    if (
      $("skip").checked ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const movie = $("film");
    $("opening").hidden = false;
    $("skip-now").focus();
    await new Promise((resolve) => {
      let done = false;
      let timeout;
      endAnimation = () => {
        if (done) return;
        done = true;
        clearTimeout(timeout);
        movie.pause();
        resolve();
      };
      timeout = setTimeout(endAnimation, 7500);
      movie.onended = endAnimation;
      movie.onerror = endAnimation;
      movie.currentTime = 0;
      movie.play().catch(endAnimation);
    });
    movie.onended = null;
    movie.onerror = null;
    endAnimation = undefined;
    $("opening").hidden = true;
  }
  function rewards(v) {
    const cards = v.last
      .map((hit, i) => {
        const item = pool.items.find((entry) => entry.icon === hit.icon);
        const note = hit.duplicate
          ? item.stubs === null
            ? "重複 · 票根待核實"
            : "票根 +" + item.stubs
          : "新展品";
        return (
          '<div class="reward-card ' +
          (item.rare ? "rare" : "") +
          '" style="animation-delay:' +
          i * 32 +
          'ms"><img src="' +
          assetDir() +
          item.icon +
          '" alt=""><b>' +
          item.name +
          "</b><small>" +
          note +
          (hit.guaranteed ? " · 保底" : "") +
          "</small></div>"
        );
      })
      .join("");
    openDialog(
      '<h2>恭喜獲得</h2><div class="reward-grid ' +
        (v.last.length === 1 ? "single" : "") +
        '">' +
        cards +
        '</div><button class="action" id="done">確定</button>',
      "reward",
    );
    $("done").onclick = () => dialog.close();
  }
  function confirmDraw(batch) {
    if (busy) return;
    const q = state(batch);
    if (q.cost > q.balance) {
      wallet();
      notify("展演通票不足，可免費補滿");
      return;
    }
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
    $("no").onclick = () => dialog.close();
    $("go").onclick = async () => {
      if (busy) return;
      busy = true;
      $("go").disabled = true;
      try {
        const result = await HeartopiaSim.drawExhibition(
          pool,
          batch,
          q.drawCount,
          couponChoice,
          q.cost,
        );
        if (!result.ok) {
          dialog.close();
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
        dialog.close();
        render();
        await animateDraw();
        rewards(result.view);
      } finally {
        busy = false;
        render();
      }
    };
  }
  $("one").onclick = () => confirmDraw(1);
  $("ten").onclick = () => confirmDraw(10);
  window.addEventListener("storage", () => {
    if (!busy) render();
  });
  render();
})();
