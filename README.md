# IPA 母音互動學習網站

## 檔案架構

```
ipa-vowels/
├── index.html    ← 主頁面
├── style.css     ← 樣式
├── main.js       ← 互動邏輯
├── README.md     ← 本文件
└── audio/        ← 音檔資料夾（需自行下載）
    ├── i.mp3
    ├── y.mp3
    ├── ɨ.mp3
    ├── ʉ.mp3
    ├── ɯ.mp3
    ├── u.mp3
    ├── ɪ.mp3
    ├── ʏ.mp3
    ├── ʊ.mp3
    ├── e.mp3
    ├── ø.mp3
    ├── ɘ.mp3
    ├── ɵ.mp3
    ├── ɤ.mp3
    ├── o.mp3
    ├── ə.mp3
    ├── ɛ.mp3
    ├── œ.mp3
    ├── ɜ.mp3
    ├── ɞ.mp3
    ├── ʌ.mp3
    ├── ɔ.mp3
    ├── æ.mp3
    ├── ɐ.mp3
    ├── a.mp3
    ├── ɶ.mp3
    ├── ä.mp3
    ├── ɑ.mp3
    └── ɒ.mp3
```

## 音檔來源

從 Wikimedia Commons 下載 IPA 音檔：

1. 前往 https://commons.wikimedia.org/wiki/IPA_vowel_chart_with_audio
2. 下載各音標的 .ogg 或 .mp3 音檔
3. 重新命名為對應的音標符號（如 `i.mp3`）
4. 放入 `audio/` 資料夾

或使用 ffmpeg 批次轉換 .ogg 為 .mp3：
```bash
for f in audio/*.ogg; do ffmpeg -i "$f" "${f%.ogg}.mp3"; done
```

## 部署到 GitHub Pages

1. 建立 GitHub repository
2. 將所有檔案推送到 `main` branch
3. 在 Settings → Pages 設定 Source 為 `main` branch
4. 等待部署完成即可訪問

## 功能

- ✅ 官方 IPA 梯形母音表（含行列分類）
- ✅ 點擊音標 → 播放音檔
- ✅ 舌位剖面圖動態動畫
- ✅ 嘴唇正視圖（圓唇 / 展唇）動態切換
- ✅ 左側可收起說明欄
- ✅ 選中音標顯示詳細資訊（中英文名、描述）
