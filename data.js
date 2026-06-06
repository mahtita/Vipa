/* =============================================
   IPA VOWELS — data.js
   ─────────────────────────────────────────────
   填寫說明：

   每個母音一個物件，欄位說明：

   symbol    → IPA 符號（字串）
   name      → 中文全名，例如 "閉前不圓唇母音"
   height    → 高低：
               "高" | "半高" | "中" | "半低" | "低"
               （英文亦可："close"|"close-mid"|"mid"|"open-mid"|"open"）
   backness  → 前後：
               "前" | "央" | "後"
               （英文亦可："front"|"central"|"back"）
   rounded   → 唇形：true = 圓唇, false = 展唇（非圓唇）
   description → 發音說明（字串）
   audio     → 音檔相對路徑，例如 "audio/i.mp3"
   examples  → 語言範例陣列，每項：
               { language, word, ipa, note }
   ============================================= */

const IPA_VOWEL_DATA = {

  vowels: [

    /* ════════════════════════════════════════
       高 (Close)
       ════════════════════════════════════════ */
    {
      symbol: "i",
      name: "閉前展唇母音",
      height: "高", backness: "前", rounded: false,
      description:
        "舌頭盡量前移並升高，接近硬腭但不形成阻礙，嘴唇向兩側展開（微笑狀）。" +
        "是世界上出現頻率最高的母音之一，也是 IPA 梯形的基準點。",
      audio: "audio/i.mp3",
      examples: [
        { language: "英語",   word: "see",   ipa: "/siː/",  note: "長母音" },
        { language: "法語",   word: "vie",   ipa: "/vi/",   note: "生命" },
        { language: "普通話", word: "衣",    ipa: "/i⁵⁵/",  note: "聲調標示省略" },
        { language: "日語",   word: "木",    ipa: "/ki/",   note: "第二音節" },
      ]
    },
    {
      symbol: "y",
      name: "閉前圓唇母音",
      height: "高", backness: "前", rounded: true,
      description:
        "舌位與 /i/ 相同（高前），但嘴唇向前突出成圓形。" +
        "可以先發 /i/，保持舌位不動，再將嘴唇收圓即可。" +
        "存在於法語、德語、普通話（ü）、粵語等。",
      audio: "audio/y.mp3",
      examples: [
        { language: "法語",   word: "lune",  ipa: "/lyn/",  note: "月亮" },
        { language: "德語",   word: "über",  ipa: "/ˈyːbɐ/", note: "超過" },
        { language: "普通話", word: "魚",    ipa: "/y³⁵/",  note: "注音 ㄩ" },
        { language: "粵語",   word: "豬",    ipa: "/tsyː³³/", note: "" },
      ]
    },
    {
      symbol: "ɨ",
      name: "閉央展唇母音",
      height: "高", backness: "央", rounded: false,
      description:
        "舌頭位於口腔中央偏高，既不前移也不後縮，嘴唇展開。" +
        "俗稱「央高展唇母音」，存在於羅馬尼亞語、俄語等。",
      audio: "audio/barred-i.mp3",
      examples: [
        { language: "羅馬尼亞語", word: "înainte", ipa: "/ɨnˈainte/", note: "前面" },
        { language: "俄語",       word: "ты",      ipa: "/tɨ/",       note: "你（非正式）" },
      ]
    },
    {
      symbol: "ʉ",
      name: "閉央圓唇母音",
      height: "高", backness: "央", rounded: true,
      description:
        "舌頭位於口腔中央偏高，嘴唇收圓。" +
        "存在於挪威語、瑞典語，澳洲英語的 /uː/ 也接近此音。",
      audio: "audio/barred-u.mp3",
      examples: [
        { language: "挪威語", word: "hus",  ipa: "/hʉːs/", note: "房子" },
        { language: "瑞典語", word: "hus",  ipa: "/hʉːs/", note: "房子" },
      ]
    },
    {
      symbol: "ɯ",
      name: "閉後展唇母音",
      height: "高", backness: "後", rounded: false,
      description:
        "舌頭後縮並升高，靠近軟腭，嘴唇展開（不圓）。" +
        "存在於土耳其語、韓語等語言。",
      audio: "audio/turned-m.mp3",
      examples: [
        { language: "土耳其語", word: "kız", ipa: "/kɯz/", note: "女孩" },
        { language: "韓語",     word: "으",  ipa: "/ɯ/",   note: "字母名稱" },
      ]
    },
    {
      symbol: "u",
      name: "閉後圓唇母音",
      height: "高", backness: "後", rounded: true,
      description:
        "舌頭後縮並升高，嘴唇明顯收圓並前突。" +
        "是世界語言中最常見的高後母音，幾乎所有有母音對立的語言都有此音。",
      audio: "audio/u.mp3",
      examples: [
        { language: "英語",   word: "food", ipa: "/fuːd/", note: "長母音" },
        { language: "法語",   word: "ou",   ipa: "/u/",    note: "或" },
        { language: "普通話", word: "書",   ipa: "/ʂu⁵⁵/", note: "注音 ㄕㄨ" },
        { language: "日語",   word: "空",   ipa: "/soɾa/", note: "第二音節" },
      ]
    },

    /* ════════════════════════════════════════
       半高 (Close-mid)
       ════════════════════════════════════════ */
    {
      symbol: "e",
      name: "半閉前展唇母音",
      height: "半高", backness: "前", rounded: false,
      description:
        "舌位比 /i/ 低一格，舌體前移偏高，嘴唇展開。" +
        "類似中文「耶」的母音部分，存在於英語（純化發音）、法語、西班牙語等。",
      audio: "audio/e.mp3",
      examples: [
        { language: "法語",     word: "été",  ipa: "/ete/",  note: "夏天" },
        { language: "西班牙語", word: "mesa", ipa: "/ˈmesa/", note: "桌子" },
        { language: "德語",     word: "See",  ipa: "/zeː/",  note: "湖" },
      ]
    },
    {
      symbol: "ø",
      name: "半閉前圓唇母音",
      height: "半高", backness: "前", rounded: true,
      description:
        "舌位與 /e/ 相同，但嘴唇收圓。先發 /e/ 再將唇收圓即可。" +
        "存在於法語（feu）、德語（schön）、丹麥語等。",
      audio: "audio/o-slash.mp3",
      examples: [
        { language: "法語", word: "feu",   ipa: "/fø/",   note: "火" },
        { language: "德語", word: "schön", ipa: "/ʃøːn/", note: "美麗的" },
      ]
    },
    {
      symbol: "ɘ",
      name: "半閉央展唇母音",
      height: "半高", backness: "央", rounded: false,
      description:
        "舌位居中偏高，不圓唇。較為罕見，存在於部分南非班圖語言。",
      audio: "audio/e-reversed.mp3",
      examples: [
        { language: "吐瓦語", word: "（示例）", ipa: "/ɘ/", note: "各語言描述不一" },
      ]
    },
    {
      symbol: "ɵ",
      name: "半閉央圓唇母音",
      height: "半高", backness: "央", rounded: true,
      description:
        "舌位居中偏高，圓唇。存在於瑞典語、中文某些方言等。",
      audio: "audio/theta-o.mp3",
      examples: [
        { language: "瑞典語", word: "full", ipa: "/fɵlː/", note: "滿的" },
      ]
    },
    {
      symbol: "ɤ",
      name: "半閉後展唇母音",
      height: "半高", backness: "後", rounded: false,
      description:
        "舌頭後縮偏高，嘴唇不圓。" +
        "存在於韓語、某些漢語方言及喬治亞語等。",
      audio: "audio/ram-horns.mp3",
      examples: [
        { language: "韓語", word: "으",  ipa: "/ɰɨ/", note: "複合韻母" },
        { language: "越南語（某方言）", word: "ơ", ipa: "/ɤː/", note: "" },
      ]
    },
    {
      symbol: "o",
      name: "半閉後圓唇母音",
      height: "半高", backness: "後", rounded: true,
      description:
        "舌頭後縮偏高，嘴唇圓形。" +
        "是西班牙語、義大利語、日語的標準 /o/，也存在於大部分歐洲語言。",
      audio: "audio/o.mp3",
      examples: [
        { language: "西班牙語", word: "hola",  ipa: "/ˈola/",  note: "你好" },
        { language: "義大利語", word: "sole",  ipa: "/ˈsoːle/", note: "太陽" },
        { language: "日語",     word: "大人",  ipa: "/oɾona/",  note: "大人" },
      ]
    },

    /* ════════════════════════════════════════
       中 (Mid)
       ════════════════════════════════════════ */
    {
      symbol: "e̞",
      name: "中前展唇母音",
      height: "中", backness: "前", rounded: false,
      description:
        "介於 /e/ 和 /ɛ/ 之間的中等高度前展唇母音。" +
        "芬蘭語的 /e/ 通常實現為此音。",
      audio: "audio/e-lowered.mp3",
      examples: [
        { language: "芬蘭語", word: "pelto", ipa: "/ˈpe̞lto̞/", note: "田地" },
      ]
    },
    {
      symbol: "ə",
      name: "中央母音（央中性母音）",
      height: "中", backness: "央", rounded: false,
      description:
        "舌體處於口腔中央最放鬆的位置，嘴唇自然微開。" +
        "稱為 schwa，是英語非重音音節中最常見的母音，也是全世界語言中最高頻的母音之一。",
      audio: "audio/schwa.mp3",
      examples: [
        { language: "英語",   word: "about", ipa: "/əˈbaʊt/", note: "詞首非重音節" },
        { language: "英語",   word: "comma", ipa: "/ˈkɒmə/",  note: "詞尾非重音節" },
        { language: "德語",   word: "bitte", ipa: "/ˈbɪtə/",  note: "請" },
        { language: "法語",   word: "le",    ipa: "/lə/",     note: "陽性冠詞" },
      ]
    },
    {
      symbol: "ɵ̞",
      name: "中央圓唇母音",
      height: "中", backness: "央", rounded: true,
      description:
        "舌體處於口腔中央，嘴唇輕微收圓。存在於部分語言作為 /o/ 的非重音弱化版本。",
      audio: "",
      examples: []
    },

    /* ════════════════════════════════════════
       半低 (Open-mid)
       ════════════════════════════════════════ */
    {
      symbol: "ɛ",
      name: "半開前展唇母音",
      height: "半低", backness: "前", rounded: false,
      description:
        "舌位比 /e/ 低一格，舌體前移偏低，嘴唇展開，開口較大。" +
        "類似中文「誒」，是法語 è、英語 bed 的母音。",
      audio: "audio/epsilon.mp3",
      examples: [
        { language: "英語", word: "bed",    ipa: "/bɛd/",   note: "" },
        { language: "法語", word: "père",   ipa: "/pɛʁ/",   note: "父親" },
        { language: "德語", word: "Bett",   ipa: "/bɛt/",   note: "床" },
      ]
    },
    {
      symbol: "œ",
      name: "半開前圓唇母音",
      height: "半低", backness: "前", rounded: true,
      description:
        "舌位與 /ɛ/ 相同，但嘴唇收圓。先發 /ɛ/ 再將唇收圓即可。" +
        "存在於法語（peur）、德語（Hölle）等。",
      audio: "audio/oe.mp3",
      examples: [
        { language: "法語", word: "peur",   ipa: "/pœʁ/",  note: "恐懼" },
        { language: "德語", word: "Hölle",  ipa: "/ˈhœlə/", note: "地獄" },
      ]
    },
    {
      symbol: "ɜ",
      name: "半開央展唇母音",
      height: "半低", backness: "央", rounded: false,
      description:
        "舌體居中偏低，嘴唇展開。" +
        "英式英語 bird、nurse 的母音即為此音（/bɜːd/）。",
      audio: "audio/reversed-epsilon.mp3",
      examples: [
        { language: "英語（英式）", word: "bird",  ipa: "/bɜːd/",  note: "鳥" },
        { language: "英語（英式）", word: "nurse", ipa: "/nɜːs/",  note: "護士" },
      ]
    },
    {
      symbol: "ɞ",
      name: "半開央圓唇母音",
      height: "半低", backness: "央", rounded: true,
      description:
        "舌體居中偏低，嘴唇收圓。較罕見，可見於部分北歐語言。",
      audio: "",
      examples: []
    },
    {
      symbol: "ʌ",
      name: "半開後展唇母音",
      height: "半低", backness: "後", rounded: false,
      description:
        "舌頭後縮偏低，嘴唇展開。" +
        "英語 cup、strut 的母音，也見於韓語（어）。",
      audio: "audio/turned-v.mp3",
      examples: [
        { language: "英語",   word: "cup",  ipa: "/kʌp/",  note: "" },
        { language: "英語",   word: "but",  ipa: "/bʌt/",  note: "" },
        { language: "韓語",   word: "어",   ipa: "/ʌ/",    note: "" },
      ]
    },
    {
      symbol: "ɔ",
      name: "半開後圓唇母音",
      height: "半低", backness: "後", rounded: true,
      description:
        "舌頭後縮偏低，嘴唇收圓成較大圓形（比 /o/ 開）。" +
        "英語 thought、法語 or 的母音。",
      audio: "audio/open-o.mp3",
      examples: [
        { language: "英語（英式）", word: "thought", ipa: "/θɔːt/", note: "" },
        { language: "法語",         word: "or",      ipa: "/ɔʁ/",   note: "金" },
        { language: "義大利語",     word: "cosa",    ipa: "/ˈkɔːza/", note: "東西" },
      ]
    },

    /* ════════════════════════════════════════
       低 (Open)
       ════════════════════════════════════════ */
    {
      symbol: "a",
      name: "開前展唇母音",
      height: "低", backness: "前", rounded: false,
      description:
        "舌頭放低並前移，嘴巴大開，嘴唇展開。" +
        "法語、西班牙語、義大利語等的標準 /a/，是世界語言中出現最頻繁的母音之一。",
      audio: "audio/a.mp3",
      examples: [
        { language: "法語",     word: "patte", ipa: "/pat/",  note: "爪子" },
        { language: "西班牙語", word: "habla", ipa: "/ˈabla/", note: "說話" },
        { language: "義大利語", word: "casa",  ipa: "/ˈkaːsa/", note: "家" },
        { language: "日語",     word: "花",    ipa: "/hana/", note: "第一音節" },
      ]
    },
    {
      symbol: "æ",
      name: "次開前展唇母音",
      height: "低", backness: "前", rounded: false,
      description:
        "舌位介於 /a/ 和 /ɛ/ 之間，開口稍小，舌體前移。" +
        "英語 trap、cat 的母音（/træp/, /kæt/），也見於丹麥語、波斯語等。",
      audio: "audio/ash.mp3",
      examples: [
        { language: "英語", word: "cat",  ipa: "/kæt/",  note: "" },
        { language: "英語", word: "trap", ipa: "/tɹæp/", note: "" },
        { language: "丹麥語", word: "frisk", ipa: "/ˈfʁ̥æsg̊/", note: "健康的" },
      ]
    },
    {
      symbol: "ɶ",
      name: "開前圓唇母音",
      height: "低", backness: "前", rounded: true,
      description:
        "舌頭放低並前移，嘴巴大開，嘴唇收圓。" +
        "在已知語言中極為罕見，主要作為理論基準點。",
      audio: "",
      examples: []
    },
    {
      symbol: "ä",
      name: "開央展唇母音",
      height: "低", backness: "央", rounded: false,
      description:
        "舌頭放低居中，嘴巴大開，嘴唇展開。" +
        "瑞典語、芬蘭語的 ä 音即為此，也用於描述許多語言的 /a/ 的實際位置。",
      audio: "audio/a-umlaut.mp3",
      examples: [
        { language: "瑞典語", word: "äta",  ipa: "/ˈeːtä/", note: "吃" },
        { language: "芬蘭語", word: "pää",  ipa: "/päː/",   note: "頭" },
      ]
    },
    {
      symbol: "ɑ",
      name: "開後展唇母音",
      height: "低", backness: "後", rounded: false,
      description:
        "舌頭放低並後縮，嘴巴大開，嘴唇展開。" +
        "英語 father（英式）、普通話「啊」的母音接近此音。",
      audio: "audio/script-a.mp3",
      examples: [
        { language: "英語（英式）", word: "father", ipa: "/ˈfɑːðə/",  note: "" },
        { language: "英語（英式）", word: "palm",   ipa: "/pɑːm/",    note: "" },
        { language: "普通話",       word: "啊",     ipa: "/ɑ⁵⁵/",     note: "感嘆詞" },
      ]
    },
    {
      symbol: "ɒ",
      name: "開後圓唇母音",
      height: "低", backness: "後", rounded: true,
      description:
        "舌頭放低並後縮，嘴巴大開，嘴唇輕微收圓。" +
        "英式英語 lot、cloth 的母音（/lɒt/）。",
      audio: "audio/turned-script-a.mp3",
      examples: [
        { language: "英語（英式）", word: "lot",  ipa: "/lɒt/",   note: "" },
        { language: "英語（英式）", word: "hot",  ipa: "/hɒt/",   note: "" },
      ]
    },

  ] // end vowels array

};
