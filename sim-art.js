// Item and suit IDs match https://heartopia.lol/icons/<filename>.webp.
// Currency art comes from https://build-heartopia.com/currencies/<filename>.png.
// The relative paths also work under the GitHub Pages project subdirectory.
const simIconRoot = 'sim-assets/icons/';
const simCurrencyArt = {
  '心鑽': `${simIconRoot}currency_2-5f285371ba040c0c.webp`,
  '月光水晶': `${simIconRoot}currency_88-a42fae1ed9a0b40f.webp`,
  '展演通票': `${simIconRoot}currency_23-5c773750de78fc5d.webp`,
};

const simMoonIconIds = {
  b1: [18109088, 18109089, 18109090], // 果核蝴蝶結燕尾裙
  b2: [17164140, 17164141, 17164142], // 蘋果小惡魔背包
  b3: [11287200, 11287201, 11287202], // 小惡魔蝴蝶結頭巾
  b4: [10186000, 10186010, 10186020], // 乖張齊劉海雙馬尾
  b5: [200392, 200393, 200394], // 秘刃削果
  b6: [200395, 200396, 200397], // 小惡魔果籃
  b7: [16185111, 16185112, 16185113], // 果核厚底小皮鞋
  b8: [15084077, 15084078, 15084079], // 果核不對稱襪
  b9: [12146093, 12146094, 12146095], // 果核與蝴蝶結
  b10: [11287203, 11287204, 11287205], // 蘋果片頭飾
  b11: [11287206, 11287207, 11287208], // 小惡魔蝴蝶結頭飾
  b12: [19095115, 19095116, 19095117], // 果核蝴蝶結長手套
  c1: [13135079, 13135080, 13135081], // 果核小惡魔帽衫
  c2: [14111071, 14111072, 14111073], // 果核疊搭闊腿褲
  c3: [11287209, 11287210, 11287211], // 小惡魔鎖扣兜帽
  c4: [10276000, 10276010, 10276020], // 詭典狼尾中長髮
  c5: [200398, 200399, 200400], // 蘋果小惡魔提燈
  c6: [11287212, 11287213, 11287214], // 小惡魔頭戴式耳機
  c7: [200401, 200402, 200403], // 蘋果詭典
  c8: [16185114, 16185115, 16185116], // 果核厚底馬丁靴
  c9: [12146096, 12146097, 12146098], // 小惡魔面飾
  c10: [12146099, 12146100, 12146101], // 小惡魔單邊眼罩
  c11: [11287215, 11287216, 11287217], // 詭典惡魔角
  c12: [19095118, 19095119, 19095120], // 果核不對稱袖套
};

function getSimItemIcon(pool, item, variant = 1) {
  const index = Number(variant) - 1;
  const variantIndex = [0, 1, 2].includes(index) ? index : 0;
  if (item.iconUrls?.[variantIndex]) return item.iconUrls[variantIndex];
  const ids = simMoonIconIds[item.id];
  return ids ? `${simIconRoot}${ids[variantIndex]}.webp` : '';
}

const simPoolArt = {
  bread: {
    variants: ['棕', '綠', '藍'],
    suits: [1402841, 1402842, 1402843].map(id => `${simIconRoot}ui_pedia_suit_img_${id}.webp`),
    catalog: 'https://heartopia.lol/zh-hant/events/caramel-bakery/',
    announcement: 'https://www.youtube.com/watch?v=exOKT-kga-U',
    probabilitySource: 'https://town.starforce.tw/news?id=k4yyjv4LTfUT',
  },
  cream: {
    variants: ['棕', '綠', '藍'],
    suits: [1402838, 1402839, 1402840].map(id => `${simIconRoot}ui_pedia_suit_img_${id}.webp`),
    catalog: 'https://heartopia.lol/zh-hant/events/caramel-bakery/',
    announcement: 'https://www.youtube.com/watch?v=exOKT-kga-U',
    probabilitySource: 'https://town.starforce.tw/news?id=k4yyjv4LTfUT',
  },
  blade: {
    variants: ['紅', '綠', '藍'],
    suits: [1402844, 1402845, 1402846].map(id => `${simIconRoot}ui_pedia_suit_img_${id}.webp`),
    catalog: 'https://heartopia.lol/zh-hant/events/hidden-self/',
    announcement: 'https://www.youtube.com/watch?v=QJgDnqkGWrQ',
    probabilitySource: 'https://website.xdcdn.net/xindong/form/xdt_os/news_global/6i1qrv28wuDx_zh_TW.json',
  },
  book: {
    variants: ['紅', '綠', '藍'],
    suits: [1402847, 1402848, 1402849].map(id => `${simIconRoot}ui_pedia_suit_img_${id}.webp`),
    catalog: 'https://heartopia.lol/zh-hant/events/hidden-self/',
    announcement: 'https://www.youtube.com/watch?v=QJgDnqkGWrQ',
    probabilitySource: 'https://website.xdcdn.net/xindong/form/xdt_os/news_global/6i1qrv28wuDx_zh_TW.json',
  },
};
