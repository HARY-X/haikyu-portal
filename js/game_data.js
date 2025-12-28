// ==========================================
//  ハイフラ攻略データベース (Full)
// ==========================================

// 1. 最強キャラランキング
const tierData = [
    {
        rank: "SS", desc: "人権レベル (リセマラ即終了)",
        chars: [
            { name: "及川 徹", school: "青城", rarity: "SSR", img: "https://cdn.myanimelist.net/images/characters/12/283033.jpg" },
            { name: "影山 飛雄", school: "烏野", rarity: "SSR", img: "https://cdn.myanimelist.net/images/characters/14/252623.jpg" },
            { name: "牛島 若利", school: "白鳥沢", rarity: "SSR", img: "https://cdn.myanimelist.net/images/characters/2/305537.jpg" }
        ]
    },
    {
        rank: "S", desc: "超有能 (持っておきたい)",
        chars: [
            { name: "日向 翔陽", school: "烏野", rarity: "SSR", img: "https://cdn.myanimelist.net/images/characters/9/299462.jpg" },
            { name: "黒尾 鉄朗", school: "音駒", rarity: "SSR", img: "https://cdn.myanimelist.net/images/characters/9/246405.jpg" },
            { name: "木兎 光太郎", school: "梟谷", rarity: "SSR", img: "https://cdn.myanimelist.net/images/characters/8/300130.jpg" }
        ]
    }
];

// 2. 開催中イベント & ガチャ (★新規追加)
const eventData = [
    { type: "event", title: "合宿遠征 in 東京", date: "あと3日", img: "https://placehold.co/300x150/006400/fff?text=TOKYO+CAMP" },
    { type: "gacha", title: "【大王様】及川徹PU", date: "1/15まで", img: "https://placehold.co/300x150/87ceeb/fff?text=OIKAWA+PU" },
    { type: "gacha", title: "最強の盾・伊達工ガチャ", date: "新規開催", img: "https://placehold.co/300x150/2f4f4f/fff?text=DATEKO" },
    { type: "event", title: "練習試合CP 報酬2倍", date: "開催中", img: "https://placehold.co/300x150/ff4500/fff?text=PvP+x2" }
];

// 3. 全キャラ図鑑用リスト (★新規追加)
const charDb = [
    { name: "日向", type: "MB" }, { name: "影山", type: "S" }, { name: "澤村", type: "WS" }, { name: "菅原", type: "S" },
    { name: "田中", type: "WS" }, { name: "東峰", type: "WS" }, { name: "西谷", type: "Li" }, { name: "月島", type: "MB" },
    { name: "及川", type: "S" }, { name: "岩泉", type: "WS" }, { name: "金田一", type: "MB" }, { name: "国見", type: "WS" },
    { name: "黒尾", type: "MB" }, { name: "研磨", type: "S" }, { name: "夜久", type: "Li" }, { name: "リエーフ", type: "MB" },
    { name: "木兎", type: "WS" }, { name: "赤葦", type: "S" }, { name: "牛島", type: "WS" }, { name: "天童", type: "MB" }
];

// 4. 手動攻略記事
const guideArticles = [
    { id: "manual_1", title: "【最新】リセマラ当たりランキング！終了ラインを徹底解説", category: "リセマラ", img: "https://placehold.co/200x120/f90/fff?text=Reroll", date: "12/28", content: "..." },
    { id: "manual_2", title: "最強編成の組み方｜学校ボーナスとコンボの重要性", category: "初心者", img: "https://placehold.co/200x120/2c4a8d/fff?text=Team", date: "12/27", content: "..." }
];