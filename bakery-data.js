// The Taiwan publisher’s disclosed draw columns and in-game Traditional Chinese item names:
// https://website.xdcdn.net/xindong/form/xdt_os/news_global_tw/k4yyjv4LTfUT_zh_TW.json
// Prices and brown/green/blue game icons: https://heartopia.lol/zh-hant/events/caramel-bakery/
const bakeryRates = {
  grandPrize: [0.111, 0.111, 0.111, 0.1347, 0.1664, 0.1945, 6.2611, 12.3795, 18.2722, 100],
  rareFeature: [1.7075, 1.8521, 2.0327, 2.6351, 3.6581, 5.5099, 8.0852, 12.6839, 48.5685, 0],
  rare: [8.5375, 8.5086, 8.4725, 10.2503, 12.5769, 14.4564, 14.4244, 13.2224, 5.2215, 0],
  common: [12.332, 16.0022, 19.2646, 17.286, 13.0368, 8.8301, 5.4555, 3.5686, 3.0782, 0],
  commonAccessory: [30.8299, 23.4895, 16.9646, 11.4064, 7.2176, 4.3535, 2.6207, 1.6876, 0.8955, 0],
};

const bakeryPrices = [3, 9, 15, 21, 27, 33, 39, 45, 45, 45];

function bakeryItem(id, name, type, rate, iconIds) {
  const iconUrls = iconIds.map(number => `sim-assets/icons/${number}.webp`);
  return { id, name, type, rate, iconUrls };
}

const bakeryPools = [
  {
    id: 'bread',
    name: '風物奇珍｜焦香糖餅屋·麵包',
    title: '焦香糖餅屋·麵包',
    grandPrizeId: 'bread1',
    currency: '展演通票',
    draws: bakeryPrices,
    note: '每款配色有 10 件展品。展品不會重複，抽中風物奇珍時一併獲得其餘未取得的展品。',
    items: [
      bakeryItem('bread1', '小熊麵包腰帶上衣', '風物奇珍', bakeryRates.grandPrize, [13135076, 13135077, 13135078]),
      bakeryItem('bread2', '愛心華夫工裝褲', '風物異寶', bakeryRates.rareFeature, [14111068, 14111069, 14111070]),
      bakeryItem('bread3', '小熊麵包頭套', '風物異寶', bakeryRates.rare, [11287194, 11287195, 11287196]),
      bakeryItem('bread4', '清純偏分短卷髮', '風物異寶', bakeryRates.rare, [10277000, 10277010, 10277020]),
      bakeryItem('bread5', '滿載麵包熊背包', '風物異寶', bakeryRates.rare, [17164137, 17164138, 17164139]),
      bakeryItem('bread6', '櫻桃小熊三明治', '風物異寶', bakeryRates.rare, [200389, 200390, 200391]),
      bakeryItem('bread7', '小熊麵包運動鞋', '風物異寶', bakeryRates.rare, [16185108, 16185109, 16185110]),
      bakeryItem('bread8', '櫻桃華夫餅頭飾', '常見風物', bakeryRates.common, [11287197, 11287198, 11287199]),
      bakeryItem('bread9', '小熊麵包', '常見風物', bakeryRates.common, [12146087, 12146088, 12146089]),
      bakeryItem('bread10', '糖霜橢圓框眼鏡', '常見風物', bakeryRates.commonAccessory, [12146090, 12146091, 12146092]),
    ],
  },
  {
    id: 'cream',
    name: '風物奇珍｜焦香糖餅屋·奶油',
    title: '焦香糖餅屋·奶油',
    grandPrizeId: 'cream1',
    currency: '展演通票',
    draws: bakeryPrices,
    note: '每款配色有 10 件展品。展品不會重複，抽中風物奇珍時一併獲得其餘未取得的展品。',
    items: [
      bakeryItem('cream1', '奶油華夫餅連衣裙', '風物奇珍', bakeryRates.grandPrize, [18109085, 18109086, 18109087]),
      bakeryItem('cream2', '奶油牛角包頭套', '風物異寶', bakeryRates.rareFeature, [11287188, 11287189, 11287190]),
      bakeryItem('cream3', '奶油花邊披肩', '風物異寶', bakeryRates.rare, [17164134, 17164135, 17164136]),
      bakeryItem('cream4', '呆萌半紮短捲髮', '風物異寶', bakeryRates.rare, [10187000, 10187010, 10187020]),
      bakeryItem('cream5', '華夫餅熊耳頭飾', '風物異寶', bakeryRates.rare, [11287191, 11287192, 11287193]),
      bakeryItem('cream6', '氣鼓鼓奶油熊側背包', '風物異寶', bakeryRates.rare, [200383, 200384, 200385]),
      bakeryItem('cream7', '奶油花邊連襪鞋', '風物異寶', bakeryRates.rare, [16185105, 16185106, 16185107]),
      bakeryItem('cream8', '小熊菠蘿包餐叉', '常見風物', bakeryRates.common, [200386, 200387, 200388]),
      bakeryItem('cream9', '奶油麵包', '常見風物', bakeryRates.common, [12146084, 12146085, 12146086]),
      bakeryItem('cream10', '小熊菠蘿包手飾', '常見風物', bakeryRates.commonAccessory, [19095112, 19095113, 19095114]),
    ],
  },
];
