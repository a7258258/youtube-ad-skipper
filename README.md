# YouTube 廣告加速和跳過 - Chrome 擴充

自動跳過YouTube廣告並加速廣告播放的Chrome擴充。

## 功能

- ⏭️ **自動跳過廣告** - 當「跳過廣告」按鈕出現時自動點擊
- ⏩ **加速廣告播放** - 可設定2x～32x加速倍數
- 🔄 **實時監控** - 持續監視廣告播放狀態
- 📊 **友好UI** - 簡潔的設置面板控制功能

## 安裝方法

### 1. 本地安裝（開發模式）

1. 打開 Chrome 瀏覽器
2. 進入 `chrome://extensions/`
3. 啟用右上角的 **「開發者模式」**
4. 點擊 **「載入未封裝項目」**
5. 選擇此擴充文件夾即可

### 2. Chrome Web Store 上架

#### 準備步驟：

1. **建立 Google 開發者帳戶**
   - 訪問 [Chrome Web Store 開發者中心](https://chromewebstore.google.com/devconsole)
   - 支付一次性 $5 美元註冊費
   - 驗證您的身份

2. **打包擴充**
   ```bash
   # 進入擴充文件夾，將所有文件壓縮成 .zip 文件
   # 或使用 Chrome 的打包功能：
   # 在 chrome://extensions/ → 「封裝擴充」
   ```

3. **準備上架資訊**
   - 詳細說明（可包含繁體/簡體中文）
   - 128x128 像素的圖標
   - 1280x800 或 640x400 像素的截圖
   - 隱私權政策（如果收集用户數據）

4. **上架步驟**
   - 登入 [Chrome Web Store 開發者中心](https://chromewebstore.google.com/devconsole)
   - 點擊 **「新增項目」**
   - 上傳已封裝的 .zip 文件
   - 填入所有必要資訊
   - 提交審核（通常 1-3 天）

## 文件結構

```
youtube-ad-skipper/
├── manifest.json      # 擴充配置文件
├── content.js         # 在 YouTube 頁面運行的腳本
├── background.js      # 後台服務 Worker
├── popup.html         # 設置面板 HTML
├── popup.js           # 設置面板邏輯
├── images/            # 圖標文件夾
│   ├── icon-16.png
│   ├── icon-48.png
│   └── icon-128.png
└── README.md          # 本文件
```

## 使用方法

1. 安裝擴充後，訪問任何 YouTube 頁面
2. 點擊工具欄中的擴充圖標打開設置面板
3. 可以：
   - ✓ 啟用/禁用擴充
   - ✓ 調整廣告加速倍數（2x～32x）
4. 設置會自動保存

## 技術詳情

- **Manifest V3** - 最新的 Chrome 擴充標準
- **Content Script** - 在 YouTube 頁面注入的腳本
- **Storage API** - 保存用户設置
- **MutationObserver** - 監視DOM變化以檢測廣告

## 常見問題

**Q: 為什麼廣告仍然出現？**
A: 某些廣告類型無法跳過（如品牌廣告）。擴充會盡可能加速這些廣告。

**Q: 速度設定過高會有問題嗎？**
A: 不會。視頻會在廣告結束後自動恢復正常速度 (1x)。

**Q: 是否支持其他視頻平台？**
A: 目前僅支持 YouTube。可修改 `manifest.json` 中的 `host_permissions` 以支持其他網站。

## 隱私聲明

此擴充：
- ✓ 不收集任何個人信息
- ✓ 不追蹤用户活動
- ✓ 不與任何第三方共享數據
- ✓ 設置保存在本地存儲空間中

## 許可證

MIT License

## 支持與反饋

如有問題或建議，歡迎提出 issue 或 pull request。

---

**版本**: 1.0.0  
**最後更新**: 2026年1月
