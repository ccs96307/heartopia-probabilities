// Slot order is left to right, measured against the original 1920 × 1080 game captures.
// https://thephrasemaker.com/2026/11/24/heartopia-complete-my-little-pony-mlp-crossover-phase-event/
// Original game item and suit art: https://heartopia.lol/icons/<same filename>.
const celestialCenters = [[25.7,54.0], [38.4,61.8], [52.1,64.1], [66.7,61.8], [81.4,59.3], [94.1,51.3]];
const rainbowCenters = [[27.6,54.0], [38.0,62.5], [50.5,64.4], [66.7,63.0], [80.6,58.1], [90.0,47.0]];

const ponyGameplay = {
  81077: 'o2TlG6nUFGk&t=800s', 81078: 'o2TlG6nUFGk&t=1040s',
  81066: '5Xx2aNE6Cws', 81068: '5Xx2aNE6Cws', 81067: 'BtBJfUj5AiM&t=32s',
  81071: '2iZ91aNSvZg', 81070: '2iZ91aNSvZg', 81069: '2iZ91aNSvZg'
};

function ponyArtwork(group, suitId, vehicleId, capture, slotOrder) {
  const celestial = group === 'celestial-pony';
  return {
    variants: ['原色'],
    suits: ['sim-assets/icons/ui_pedia_suit_img_' + suitId + '.webp'],
    vehicle: 'sim-assets/icons/' + vehicleId + '.webp',
    slotOrder,
    centers: celestial ? celestialCenters : rainbowCenters,
    catalog: 'https://heartopia.lol/zh-hant/events/' + group + '/',
    announcement: celestial ? 'https://www.youtube.com/watch?v=wfP_YT5eK4c' : 'https://www.youtube.com/watch?v=3nfGhMtjXxQ',
    gameplay: 'https://www.youtube.com/watch?v=' + ponyGameplay[vehicleId],
    schedule: 'https://town.starforce.tw/news?id=auicevADT2Xq',
    probabilitySource: 'https://website.xdcdn.net/xindong/form/xdt_os/news_global/6i1qrv28wuDx_zh_TW.json',
    reference: 'https://thephrasemaker.com/wp-content/uploads/2026/11/Heartopia-' + capture + '-rewards.jpg',
  };
}

const ponyPoolArt = {
  celestia: ponyArtwork('celestial-pony', 1402852, 81077, 'Princess-Celestia-car', [6, 4, 2, 1, 3, 5]),
  luna: ponyArtwork('celestial-pony', 1402853, 81078, 'Princess-Luna-car', [6, 4, 2, 1, 3, 5]),
  twilight: ponyArtwork('rainbow-power', 1402619, 81066, 'Twilight-Sparkle', [4, 2, 3, 1, 5, 6]),
  applejack: ponyArtwork('rainbow-power', 1402621, 81068, 'Applejack-car', [3, 5, 2, 1, 4, 6]),
  fluttershy: ponyArtwork('rainbow-power', 1402623, 81071, 'Fluttershy-car', [3, 4, 2, 1, 5, 6]),
  dash: ponyArtwork('rainbow-power', 1402620, 81067, 'Rainbow-Dash-car', [4, 5, 3, 1, 2, 6]),
  rarity: ponyArtwork('rainbow-power', 1402624, 81070, 'Rarity-car', [3, 2, 4, 1, 5, 6]),
  pinkie: ponyArtwork('rainbow-power', 1402622, 81069, 'Pinkie-Pie-car', [4, 5, 2, 1, 3, 6]),
};
