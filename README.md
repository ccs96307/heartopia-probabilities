# 心動小鎮｜卡池機率查詢

靜態網站，可直接部署到 GitHub Pages。首版收錄「月光寶盒：果核空間」的「秘刃」與「詭典」兩個卡池。

## 使用方式

- 選卡池與目前要抽的抽數。
- 點物品左側圓鈕，指定查詢目標。
- 勾選右側方框，標記已取得物品；狀態只存在目前瀏覽器。
- 機率依官方該抽數欄位，排除已取得物品後重新正規化。

此機率是「剩餘物品中的下一抽估算」，不是獨立於已抽物品的官方原始機率。官方公告稱抽中月光特品（大獎）後會清空卡池；公告列示的理論機率以大獎未取得為前提。請在遊戲內確認當期規則。

## 部署至 GitHub Pages

1. 將本資料夾推送至 GitHub 儲存庫的 `main` 分支。
2. 到儲存庫 **Settings → Pages → Build and deployment**，選擇 **GitHub Actions**。
3. `Deploy static site to GitHub Pages` 工作流程會自動發布網站。

本網站不使用建置工具或伺服器。`index.html`、`style.css`、`app.js` 可由一般靜態主機直接提供。

## 資料來源

- 卡池逐抽機率：[心動小鎮官方機率公告](https://heartopia.xd.com/news?id=6i1qrv28wuDx)
- 卡池名稱與不重複／保底規則：[心動小鎮官方繁中社群](https://www.tiktok.com/@heartopia_tw)（「月光寶盒：果核空間」）
- 物品繁中名稱及圖像：[Tidebell 果核空間資料頁](https://tidebell.com/events/hidden-self)，非官方資料站；各物品名稱採用其「繁體中文」欄位，圖像由 Tidebell CDN 載入。遊戲名稱、圖像及相關素材權利歸原權利人所有。

目前僅收錄上述兩個卡池；其他展演、風物奇珍、月光寶盒需要各自的逐抽官方機率資料和物品清單，不能沿用本頁的表格。
