// Official Traditional Chinese item names, rarity groups, and per-draw percentages:
// https://website.xdcdn.net/xindong/form/xdt_os/news_global/6i1qrv28wuDx_zh_TW.json
// Actual six-step exhibition prices are transcribed from the in-game event rules:
// https://heartopia.lol/zh-hant/events/celestial-pony/ and /zh-hant/events/rainbow-power/.
const ponyPrices = [10, 20, 30, 50, 100, 150];
const ponyGrandRate = [0.1815, 0.2500, 0.2873, 6.0764, 12.2113, 100];
const ponyFeaturedRate = [3.4029, 5.3626, 8.2680, 17.1833, 56.8012, 0];
const ponyRareRate = [17.0145, 23.2130, 25.9788, 23.2075, 7.7250, 0];
const ponyCommonRate = [45.3721, 24.7484, 13.5084, 7.1177, 7.8125, 0];

function ponyExhibition(id, title, entries) {
  const types = ['風物奇珍', '風物異寶', '風物異寶', '風物異寶', '風物異寶', '常見風物'];
  const rates = [ponyGrandRate, ponyFeaturedRate, ponyRareRate, ponyRareRate, ponyRareRate, ponyCommonRate];
  return {
    id,
    title,
    name: '風物奇珍｜' + title,
    grandPrizeId: id + '1',
    currency: '展演通票',
    draws: ponyPrices,
    note: '每次抽取獲得一件未收集的展品，六抽內可集齊。抽中風物奇珍載具會一併取得其餘展品，本期限定髮型無法換色。',
    items: entries.map(([name, iconId], index) => ({
      id: id + (index + 1),
      name,
      type: types[index],
      rate: rates[index],
      iconUrls: ['sim-assets/icons/' + iconId + '.webp'],
    })),
  };
}

const ponyPools = [
  ponyExhibition('celestia', '雙曜小馬·宇宙公主', [
    ['「白晝極光」', 81077],
    ['宇宙公主禮裙', 18109098],
    ['彩虹公主切捲髮', 10189000],
    ['宇宙公主螺旋角', 11287263],
    ['宇宙公主不對稱襪', 15084083],
    ['宇宙光環公主鞋', 16185135],
  ]),
  ponyExhibition('luna', '雙曜小馬·月亮公主', [
    ['「魘月逐影」', 81078],
    ['月亮公主禮裙', 18109099],
    ['星月流爍長捲髮', 10188000],
    ['星月獨角冠', 11287264],
    ['星月連襪高跟鞋', 16185136],
    ['連星', 12146108],
  ]),
  ponyExhibition('twilight', '虹能小馬·紫悦', [
    ['「紫色狂想」', 81066],
    ['華麗公主切長髮', 10140000],
    ['紫悦花苞蓬蓬裙', 18066000],
    ['紫悦萌寵遊戲機背包', 17098000],
    ['紫悦星閃毛毛靴', 16114000],
    ['紫悦條紋襪套', 15051000],
  ]),
  ponyExhibition('applejack', '虹能小馬·蘋果嘉兒', [
    ['「極速牛仔帽」', 81068],
    ['颯爽水母麻花辮', 10142000],
    ['蘋果嘉兒個性上衣', 13096000],
    ['蘋果嘉兒牛仔帽背包', 17100000],
    ['蘋果嘉兒個性牛仔褲', 14070000],
    ['蘋果嘉兒麂皮鞋', 16116000],
  ]),
  ponyExhibition('fluttershy', '虹能小馬·柔柔', [
    ['「蝶舞」', 81071],
    ['甜美螺旋長捲髮', 10144000],
    ['柔柔泡泡袖襯衫', 13098000],
    ['柔柔雙層百褶裙', 14072000],
    ['柔柔緞帶小皮靴', 16118000],
    ['柔柔鏤空連身襪', 15052000],
  ]),
  ponyExhibition('dash', '虹能小馬·雲寶', [
    ['「藍色虹爆」', 81067],
    ['彩虹音爆貝斯背包', 17099000],
    ['彩虹挑染斜馬尾', 10141000],
    ['雲寶鉚釘扣帽衫', 13095000],
    ['雲寶街潮百褶裙', 14069000],
    ['雲寶鉚釘皮靴', 16115000],
  ]),
  ponyExhibition('rarity', '虹能小馬·珍奇', [
    ['「幻夜星軌」', 81070],
    ['優雅單側螺旋辮', 10145000],
    ['珍奇點珠網紗帽', 11174000],
    ['珍奇披肩袖禮裙', 18067000],
    ['珍奇串珠圓頭鞋', 16119000],
    ['珍奇燈籠襪套', 15053000],
  ]),
  ponyExhibition('pinkie', '虹能小馬·碧琪', [
    ['「氣球派對」', 81069],
    ['甜酷半紮高馬尾', 10143000],
    ['碧琪桃心棒球帽', 11171000],
    ['碧琪復古無袖衫', 13097000],
    ['碧琪拼接牛仔褲', 14071000],
    ['碧琪厚底小皮鞋', 16117000],
  ]),
];
