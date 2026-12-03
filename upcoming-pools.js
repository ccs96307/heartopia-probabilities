// Taiwan's December 3 update notice supplies the final titles and event hours.
const heartopiaDecemberExhibition = {
  opensAt: Date.parse('2026-12-03T07:00:00+08:00'),
  closesAt: Date.parse('2027-01-14T06:00:00+08:00'),
  scheduleLabel: '12/3 07:00 至 2027/1/14 05:59（台灣時間）'
};
const heartopiaUpcomingPools = [
  {
    "id": "snow-bearer",
    "title": "聞雪採玉·執鈴",
    "series": "風物奇珍",
    "currency": "展演通票",
    "limit": 10,
    "grandPrize": "風物奇珍",
    "source": "https://town.starforce.tw/news?id=5p078vCD9AMA",
    "dateLabel": "12/3"
  },
  {
    "id": "snow-guardian",
    "title": "聞雪採玉·護鈴",
    "series": "風物奇珍",
    "currency": "展演通票",
    "limit": 10,
    "grandPrize": "風物奇珍",
    "source": "https://town.starforce.tw/news?id=5p078vCD9AMA",
    "dateLabel": "12/3"
  },
  {
    "id": "lost-traverse",
    "title": "失落之都·穿行",
    "series": "月光寶盒",
    "currency": "月光水晶",
    "limit": 12,
    "grandPrize": "月光特品",
    "source": "https://town.starforce.tw/news?id=5p078vCD9AMA",
    "dateLabel": "12/3"
  },
  {
    "id": "lost-offroad",
    "title": "失落之都·越野",
    "series": "月光寶盒",
    "currency": "月光水晶",
    "limit": 12,
    "grandPrize": "月光特品",
    "source": "https://town.starforce.tw/news?id=5p078vCD9AMA",
    "dateLabel": "12/3"
  }
];

function heartopiaPoolOpeningDateReached() {
  return Date.now() >= heartopiaDecemberExhibition.opensAt;
}

function heartopiaPoolOpeningStatus(pool) {
  if (!heartopiaPoolOpeningDateReached()) return pool.dateLabel + ' 即將開放';
  if (Date.now() >= heartopiaDecemberExhibition.closesAt) return '遊戲展期已結束';
  return '遊戲內已開放';
}
