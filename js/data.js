// ==========================================
//  データ管理ファイル (data.js)
//  サイト内の全初期データと保存ロジック
// ==========================================

// --- 1. 選手名鑑データ (検索・ステータスバー用) ---
const playerData = [
    { id: 1, name: "日向 翔陽", school: "烏野高校", position: "MB", year: "1年", height: "162.8cm", like: "卵かけご飯", power: 1, speed: 5, technique: 1, brain: 1, stamina: 5, jump: 5, img: "https://cdn.myanimelist.net/images/characters/9/299462.jpg" },
    { id: 2, name: "影山 飛雄", school: "烏野高校", position: "S", year: "1年", height: "180.6cm", like: "ポークカレー温玉のせ", power: 4, speed: 4, technique: 5, brain: 4, stamina: 5, jump: 4, img: "https://cdn.myanimelist.net/images/characters/14/252623.jpg" },
    { id: 3, name: "及川 徹", school: "青葉城西", position: "S", year: "3年", height: "184.3cm", like: "牛乳パン", power: 5, speed: 3, technique: 5, brain: 4, stamina: 4, jump: 3, img: "https://cdn.myanimelist.net/images/characters/12/283033.jpg" },
    { id: 4, name: "牛島 若利", school: "白鳥沢学園", position: "OP", year: "3年", height: "189.5cm", like: "ハヤシライス", power: 5, speed: 3, technique: 3, brain: 3, stamina: 5, jump: 4, img: "https://cdn.myanimelist.net/images/characters/2/305537.jpg" },
    { id: 5, name: "黒尾 鉄朗", school: "音駒高校", position: "MB", year: "3年", height: "187.7cm", like: "サンマの塩焼き", power: 3, speed: 3, technique: 4, brain: 5, stamina: 3, jump: 3, img: "https://cdn.myanimelist.net/images/characters/9/246405.jpg" },
    { id: 6, name: "木兎 光太郎", school: "梟谷学園", position: "OH", year: "3年", height: "185.3cm", like: "焼肉", power: 5, speed: 4, technique: 3, brain: 2, stamina: 5, jump: 4, img: "https://cdn.myanimelist.net/images/characters/8/300130.jpg" },
    { id: 7, name: "月島 蛍", school: "烏野高校", position: "MB", year: "1年", height: "188.3cm", like: "ショートケーキ", power: 2, speed: 3, technique: 3, brain: 5, stamina: 3, jump: 2, img: "https://cdn.myanimelist.net/images/characters/3/299463.jpg" },
    { id: 8, name: "西谷 夕", school: "烏野高校", position: "L", year: "2年", height: "159.3cm", like: "ガリガリ君(梨)", power: 2, speed: 5, technique: 4, brain: 3, stamina: 5, jump: 3, img: "https://cdn.myanimelist.net/images/characters/11/299464.jpg" }
];

// --- 2. 名台詞データ ---
const quoteData = [
    { text: "才能は開花させるもの、センスは磨くもの！！！", char: "及川 徹 (青葉城西)", img: "https://cdn.myanimelist.net/images/characters/12/283033.jpg" },
    { text: "俺がいればお前は最強だ！", char: "影山 飛雄 (烏野)", img: "https://cdn.myanimelist.net/images/characters/14/252623.jpg" },
    { text: "コンクリート出身、日向翔陽です。あなたを倒して全国へ行きます。", char: "日向 翔陽 (烏野)", img: "https://cdn.myanimelist.net/images/characters/9/299462.jpg" },
    { text: "下を向くんじゃねえええええ！！！バレーは！！！常に上を向くスポーツだ", char: "鵜飼 繋心 (烏野監督)", img: "https://placehold.co/100x100/333/fff?text=Ukai" },
    { text: "プライド以外に何が要るんだ!!!", char: "山口 忠 (烏野)", img: "https://cdn.myanimelist.net/images/characters/13/299466.jpg" },
    { text: "俺達は血液だ。滞り無く流れろ。酸素を回せ。“脳”が正常に働くために。", char: "黒尾 鉄朗 (音駒)", img: "https://cdn.myanimelist.net/images/characters/9/246405.jpg" }
];

// --- 3. Vリーグ順位表 (トップページ用) ---
const vLeagueData = [
    { rank: 1, team: "シュヴァイデンアドラーズ", win: 15, lose: 2 },
    { rank: 2, team: "MSBYブラックジャッカル", win: 14, lose: 3 },
    { rank: 3, team: "立花レッドファルコンズ", win: 10, lose: 7 },
    { rank: 4, team: "EJPライジン", win: 8, lose: 9 },
    { rank: 5, team: "大分三好ヴァイセアドラー", win: 5, lose: 12 }
];

// --- 4. 学校ステータス & キーワード ---
const schoolData = [
    { name: "烏野高校", icon: "☀️", condition: "絶好調", color: "red" },
    { name: "青葉城西", icon: "☁️", condition: "通常", color: "blue" },
    { name: "伊達工業", icon: "🛡️", condition: "鉄壁", color: "green" },
    { name: "白鳥沢", icon: "🦅", condition: "王者", color: "purple" }
];
const keywordData = ["ゴミ捨て場の決戦", "大王様", "変人速攻", "鉄壁", "コート上の王様", "小さな巨人", "ローリングサンダー"];

// --- 5. ニュース記事初期データ (Python連携前用) ---
const initialNewsData = [
    { id: 1, tab: "main", category: "宮城", title: "烏野高校、春高予選で青葉城西を破り決勝進出！", date: "10.25", img: "https://i.pinimg.com/736x/89/3e/7b/893e7b3985390c2941544a496220818d.jpg", content: "<p>春高予選準決勝、激闘の末に烏野が勝利。</p>", comments: [] },
    { id: 2, tab: "main", category: "注目", title: "及川徹「信じてるよ、お前ら」発言の真相", date: "10.26", img: "https://i.pinimg.com/564x/44/1a/0d/441a0d78317424168051600109919f2e.jpg", content: "<p>主将としての覚悟。</p>", comments: [] },
    { id: 3, tab: "hs", category: "東京", title: "音駒高校、春高予選・東京大会でベスト4進出確実か", date: "10.28", img: "", content: "<p>ネコの守備力。</p>", comments: [] },
    { id: 4, tab: "hs", category: "兵庫", title: "最強の挑戦者・稲荷崎高校、宮兄弟の攻撃", date: "10.27", img: "", content: "<p>インターハイ準優勝校の実力。</p>", comments: [] },
    // 必要に応じて記事を増やしてください
];

// --- 6. 掲示板初期データ ---
const initialBbsData = [
    {
        id: 1, title: "【鉄壁】伊達工業高校バレー部応援スレ Part45",
        posts: [
            { name: "名無しさん＠鉄壁", body: "伊達工業高校バレー部を応援するスレです。", date: "2012/10/25 20:01", id: "dateko1" },
            { name: "名無しさん＠鉄壁", body: "今年の一年セッター、デカいだけで下手くそじゃね？ｗｗｗ", date: "2012/10/25 20:05", id: "Kamone00" }
        ]
    }
];

// --- 7. 試合速報データ ---
const matchData = [
    { date: "10.27", category: "決勝", status: "試合前", teamA: "烏野", scoreA: "-", teamB: "白鳥沢", scoreB: "-", sets: ["-", "-", "-"] },
    { date: "10.26", category: "準決勝", status: "終了", teamA: "烏野", scoreA: "2", teamB: "青城", scoreB: "1", sets: ["25-23", "20-25", "26-24"], detail: "フルセットの死闘" },
    { date: "10.26", category: "準決勝", status: "終了", teamA: "白鳥沢", scoreA: "2", teamB: "仙國", scoreB: "0", sets: ["25-12", "25-10"], detail: "王者の貫禄" }
];

// --- 8. ★Volley X (つぶやき) 初期データ ---
const initialTweetData = [
];

// ==========================================
//  ローカルストレージ管理 (Persistence)
// ==========================================

function loadData(key, initialData) {
    const stored = localStorage.getItem(key);
    if (stored) return JSON.parse(stored);
    // データがない場合は初期データを保存して返す
    localStorage.setItem(key, JSON.stringify(initialData));
    return initialData;
}

// データの読み込み実行
let newsData = loadData('haikyu_news_v3', initialNewsData);
let bbsData = loadData('haikyu_bbs', initialBbsData);

// ★ここが重要：v3にして新しいキーで読み込みます（前回のデータ不整合を解消）
let tweetData = loadData('haikyu_tweets_v3', initialTweetData); 

// データ保存関数（投稿機能などで使用）
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}