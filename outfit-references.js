// The names match the publisher's disclosure. The image filenames are the
// community encyclopedia's public Open Graph previews, hosted at the source.
const heartopiaWiki = 'https://heartopia.lol/zh-hant/';
const decemberOutfitItems = new Map([
  ['鈴蘭團簇花瓣裙', ['convallaria-petal-skirt', '18109105.webp']],
  ['鈴蘭蕾絲繫帶帽', ['convallaria-lace-chinstrap-hat', '11287279.webp']],
  ['鈴蘭珠花長捲髮', ['convallaria-beaded-long-curly-hair', '10192000.webp']],
  ['發光鈴蘭花枝', ['glowing-convallaria-branch', '200409.webp']],
  ['執鈴毛絨球披肩', ['bell-bearer-pom-pom-shawl', '17164180.webp']],
  ['執鈴書香藤籃', ['bell-bearer-fragrant-vine-basket', '200412.webp']],
  ['蝴蝶結花苞小皮鞋', ['bow-bud-leather-shoes', '16185143.webp']],
  ['愛心蝴蝶結連褲襪', ['heart-bow-tights', '15084090.webp']],
  ['鈴蘭毛絨貝雷帽', ['convallaria-plush-beret', '11287282.webp']],
  ['鈴蘭毛絨球襪套', ['convallaria-pom-pom-leg-warmers', '15084087.webp']],
  ['護鈴海軍領上衣', ['bell-guardian-sailor-collar-top', '13135115.webp']],
  ['鈴蘭花束背袋', ['convallaria-bouquet-wrap', '17164174.webp']],
  ['鈴蘭紗罩百褶褲', ['convallaria-tulle-pleated-pants', '14111088.webp']],
  ['碎花薄紗貝雷帽', ['floral-tulle-beret', '11287285.webp']],
  ['護鈴掛脖手套', ['bell-guardian-gloves-w-string', '17164177.webp']],
  ['清俊層次中長髮', ['refined-layered-medium-length-hair', '10280000.webp']],
  ['鈴蘭厚底皮鞋', ['convallaria-platform-leather-shoes', '16185146.webp']],
  ['護鈴星扣襪套', ['bell-guardian-star-buckle-leg-warmers', '15084093.webp']],
  ['鈴蘭刺繡水手帽', ['convallaria-embroidered-sailor-cap', '11287288.webp']],
  ['護鈴星扣袖套', ['bell-guardian-star-buckle-arm-warmers', '19095145.webp']],
  ['穿行束帶無袖衫', ['trek-drawstring-sleeveless-top', '13135112.webp']],
  ['鉚釘微喇工裝褲', ['studded-flared-cargo-pants', '14111085.webp']],
  ['穿行護目鏡兜帽', ['trek-eye-protector-hood', '11287273.webp']],
  ['蓬亂細碎短髮', ['messy-choppy-short-hair', '10279000.webp']],
  ['穿行扣帶短靴', ['trek-buckle-ankle-boots', '16185140.webp']],
  ['雙罐式防毒面罩', ['dual-cartridge-respirator', '12146115.webp']],
  ['穿行布帶腰包', ['trek-canvas-waist-bag', '17164171.webp']],
  ['穿行物資背包', ['trek-supply-backpack', '17164168.webp']],
  ['鉚釘護耳飛行帽', ['studded-aviator-hat', '11287276.webp']],
  ['穿行個性袖套', ['trek-personalized-arm-warmers', '19095142.webp']],
  ['古銀尖刺耳環', ['antique-silver-spike-earrings', '12146112.webp']],
  ['歸途', ['homeward', 'ui_item_normal_face_868.webp']],
  ['越野無袖連衣裙', ['off-road-sleeveless-dress', '18109102.webp']],
  ['復古牛仔斜背包', ['retro-denim-crossbody-bag', '17164162.webp']],
  ['破洞金屬環冷帽', ['ripped-metal-ring-beanie', '11287270.webp']],
  ['越野風沙頭巾', ['off-road-sandstorm-bandana', '11287267.webp']],
  ['冷艷多層次長髮', ['cool-layered-long-hair', '10190000.webp']],
  ['越野扣帶皮靴', ['off-road-buckle-leather-boots', '16185137.webp']],
  ['越野防護肩甲包', ['off-road-protective-shoulder-bag', '17164165.webp']],
  ['越野破洞袖套', ['off-road-ripped-arm-warmers', '19095136.webp']],
  ['古銀手飾', ['antique-silver-bracelet', '19095139.webp']],
  ['越野錯落長襪', ['off-road-asym-long-socks', '15084084.webp']],
  ['古銀圓耳環', ['antique-silver-hoop-earrings', '12146109.webp']],
  ['失落', ['lost', 'ui_item_normal_face_865.webp']],
]);

const decemberOutfits = {
  'snow-bearer': {
    video: 'LPsWNCYTcb8',
    start: 3,
    sets: [['藍', 'winter-picking-blue-bell-bearer'], ['綠', 'winter-picking-green-bell-bearer'], ['紫', 'winter-picking-purple-bell-bearer']],
  },
  'snow-guardian': {
    video: 'LPsWNCYTcb8',
    start: 42,
    sets: [['藍', 'winter-picking-blue-bell-guardian'], ['棕', 'winter-picking-brown-bell-guardian'], ['紫', 'winter-picking-purple-bell-guardian']],
  },
  'lost-traverse': {
    video: 'hljzgvOsf5k',
    start: 2,
    sets: [['棕', 'lost-city-brown-trek'], ['白', 'lost-city-white-trek'], ['灰', 'lost-city-gray-trek']],
  },
  'lost-offroad': {
    video: 'hljzgvOsf5k',
    start: 44,
    sets: [['棕', 'lost-city-brown-off-road'], ['白', 'lost-city-white-off-road'], ['灰', 'lost-city-gray-off-road']],
  },
};

function getItemAppearance(pool, item) {
  const reference = decemberOutfits[pool.id] && decemberOutfitItems.get(item.name);
  if (!reference) return null;
  const [slug, image] = reference;
  return {
    page: heartopiaWiki + 'clothing/' + slug + '/',
    thumbnail: 'https://heartopia.lol/icons/' + image,
  };
}

function getItemAppearanceUrl(pool, item) {
  return getItemAppearance(pool, item)?.page || '';
}

function getOutfitSetUrl(slug) {
  return heartopiaWiki + 'sets/' + slug + '/';
}
