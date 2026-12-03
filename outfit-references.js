// The item names match the publisher's disclosure. These are page links to
// the community encyclopedia, kept separate from the imported probabilities.
const heartopiaWiki = 'https://heartopia.lol/zh-hant/';
const decemberOutfitItems = new Map([
  ['鈴蘭團簇花瓣裙', 'convallaria-petal-skirt'],
  ['鈴蘭蕾絲繫帶帽', 'convallaria-lace-chinstrap-hat'],
  ['鈴蘭珠花長捲髮', 'convallaria-beaded-long-curly-hair'],
  ['發光鈴蘭花枝', 'glowing-convallaria-branch'],
  ['執鈴毛絨球披肩', 'bell-bearer-pom-pom-shawl'],
  ['執鈴書香藤籃', 'bell-bearer-fragrant-vine-basket'],
  ['蝴蝶結花苞小皮鞋', 'bow-bud-leather-shoes'],
  ['愛心蝴蝶結連褲襪', 'heart-bow-tights'],
  ['鈴蘭毛絨貝雷帽', 'convallaria-plush-beret'],
  ['鈴蘭毛絨球襪套', 'convallaria-pom-pom-leg-warmers'],
  ['護鈴海軍領上衣', 'bell-guardian-sailor-collar-top'],
  ['鈴蘭花束背袋', 'convallaria-bouquet-wrap'],
  ['鈴蘭紗罩百褶褲', 'convallaria-tulle-pleated-pants'],
  ['碎花薄紗貝雷帽', 'floral-tulle-beret'],
  ['護鈴掛脖手套', 'bell-guardian-gloves-w-string'],
  ['清俊層次中長髮', 'refined-layered-medium-length-hair'],
  ['鈴蘭厚底皮鞋', 'convallaria-platform-leather-shoes'],
  ['護鈴星扣襪套', 'bell-guardian-star-buckle-leg-warmers'],
  ['鈴蘭刺繡水手帽', 'convallaria-embroidered-sailor-cap'],
  ['護鈴星扣袖套', 'bell-guardian-star-buckle-arm-warmers'],
  ['穿行束帶無袖衫', 'trek-drawstring-sleeveless-top'],
  ['鉚釘微喇工裝褲', 'studded-flared-cargo-pants'],
  ['穿行護目鏡兜帽', 'trek-eye-protector-hood'],
  ['蓬亂細碎短髮', 'messy-choppy-short-hair'],
  ['穿行扣帶短靴', 'trek-buckle-ankle-boots'],
  ['雙罐式防毒面罩', 'dual-cartridge-respirator'],
  ['穿行布帶腰包', 'trek-canvas-waist-bag'],
  ['穿行物資背包', 'trek-supply-backpack'],
  ['鉚釘護耳飛行帽', 'studded-aviator-hat'],
  ['穿行個性袖套', 'trek-personalized-arm-warmers'],
  ['古銀尖刺耳環', 'antique-silver-spike-earrings'],
  ['歸途', 'homeward'],
  ['越野無袖連衣裙', 'off-road-sleeveless-dress'],
  ['復古牛仔斜背包', 'retro-denim-crossbody-bag'],
  ['破洞金屬環冷帽', 'ripped-metal-ring-beanie'],
  ['越野風沙頭巾', 'off-road-sandstorm-bandana'],
  ['冷艷多層次長髮', 'cool-layered-long-hair'],
  ['越野扣帶皮靴', 'off-road-buckle-leather-boots'],
  ['越野防護肩甲包', 'off-road-protective-shoulder-bag'],
  ['越野破洞袖套', 'off-road-ripped-arm-warmers'],
  ['古銀手飾', 'antique-silver-bracelet'],
  ['越野錯落長襪', 'off-road-asym-long-socks'],
  ['古銀圓耳環', 'antique-silver-hoop-earrings'],
  ['失落', 'lost'],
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

function getItemAppearanceUrl(pool, item) {
  const slug = decemberOutfits[pool.id] && decemberOutfitItems.get(item.name);
  return slug ? heartopiaWiki + 'clothing/' + slug + '/' : '';
}

function getOutfitSetUrl(slug) {
  return heartopiaWiki + 'sets/' + slug + '/';
}
