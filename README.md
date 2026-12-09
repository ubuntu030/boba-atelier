# 琥珀堂 BOBA ATELIER — 職人手炒黑糖珍珠奶茶專賣店形象官網

以台灣高山單品原葉現萃茶湯與每日銅鍋慢炒古法琥珀黑糖為靈魂的精品珍奶專賣品牌官方網站。

## 核心設計與技術亮點

- **深焙琥珀奢華美學 & Liquid Glass**：依據 `ui-ux-pro-max` 設計系統與參考風格建構，採用深焙黑糖可可底色（`#1B110C` / `#241710`）、焦糖奶茶金標題（`#D8A878`）、青玉茶綠膠囊按鈕（`#4D7F7B`）與毛玻璃浮出式立體杯卡。
- **Gemini 商業攝影素材與無縫去背管線**：透過 Gemini Image Generation 製作全套飲料與漂浮珍珠／茶葉／木杓素材，並以 `scripts/process-assets.mjs`（`sharp` 邊緣連通 Sobel 梯度防護洪水填充）輸出零白邊透明 `.webp`。
- **多景深動態視差與物理轉場**：
  - `Lenis` 平滑慣性捲動橋接 `GSAP ScrollTrigger`
  - Hero 雙杯飛濺 3D 滑鼠視差追蹤與 `<canvas>` 琥珀微光粒子
  - 多層次漂浮黑糖珍珠、烘焙原葉與背景巨型浮水印字視差位移
  - 桌面版「靈魂工藝四大支柱」短暫釘選（Scroll-Pin）漸進揭示
- **真實互動體驗**：
  - 滑出式「客製點單與購物車抽屜」（甜度、冰塊、加料、數量與即時總價）
  - 3 步驟「命定琥珀珍奶風味測驗彈窗」（配對專屬飲品並一鍵導入推薦黃金比例）

## 指令說明

```bash
# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev

# TypeScript 檢查與生產建置
npm run build

# 本機模擬 GitHub Pages 子路徑預覽 (/boba-atelier/)
npm run preview

# 審核完成後一鍵部署至 GitHub Pages
npm run deploy
```

## 部署目標

- Repository: `https://github.com/ubuntu030/boba-atelier.git`
- GitHub Pages: `https://ubuntu030.github.io/boba-atelier/`
