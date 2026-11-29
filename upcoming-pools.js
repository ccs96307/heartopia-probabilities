// Official Taiwanese exhibition announcements from 27 November 2026.
const heartopiaUpcomingPools = [
  {
    "id": "snow-bearer",
    "title": "聞雪採玉·執鈴",
    "series": "風物奇珍",
    "currency": "展演通票",
    "limit": 10,
    "grandPrize": "風物奇珍",
    "source": "https://www.facebook.com/reel/1133919679241758/",
    "dateLabel": "12/3"
  },
  {
    "id": "snow-guardian",
    "title": "聞雪採玉·護鈴",
    "series": "風物奇珍",
    "currency": "展演通票",
    "limit": 10,
    "grandPrize": "風物奇珍",
    "source": "https://www.facebook.com/reel/1133919679241758/",
    "dateLabel": "12/3"
  },
  {
    "id": "lost-traverse",
    "title": "失落之都·穿梭",
    "series": "月光寶盒",
    "currency": "月光水晶",
    "limit": 12,
    "grandPrize": "月光特品",
    "source": "https://www.facebook.com/reel/2653715841741903/",
    "dateLabel": "12/3"
  },
  {
    "id": "lost-offroad",
    "title": "失落之都·越野",
    "series": "月光寶盒",
    "currency": "月光水晶",
    "limit": 12,
    "grandPrize": "月光特品",
    "source": "https://www.facebook.com/reel/2653715841741903/",
    "dateLabel": "12/3"
  }
];

function heartopiaPoolOpeningDateReached() {
  return Date.now() >= Date.parse('2026-12-03T00:00:00+08:00');
}

function heartopiaPoolOpeningStatus(pool) {
  if (!heartopiaPoolOpeningDateReached()) return pool.dateLabel + ' 即將開放';
  return '等待官方開放資料';
}
