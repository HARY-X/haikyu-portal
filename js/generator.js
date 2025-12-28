// ==========================================
//  AI記事生成エンジン (仮想Gemini)
// ==========================================

const g_subjects = ["日向翔陽", "影山飛雄", "及川徹", "牛島若利", "黒尾鉄朗", "孤爪研磨", "木兎光太郎", "赤葦京治", "宮侑", "田中龍之介", "西谷夕", "月島蛍"];
const g_places = ["市民体育館", "部室", "坂ノ下商店", "合宿所", "春高会場", "ラーメン屋", "バスの中"];
const g_actions = [
    "が新必殺技を開発か！？",
    "が豚まんを3個同時に食べる目撃情報",
    "が驚異のジャンプ力で天井に激突",
    "が「バレーがしたい」と寝言で叫ぶ",
    "が謎のダンスを披露し観客を魅了",
    "がサーブトスを失敗し頭に直撃",
    "が他校の偵察に完璧な変装で潜入",
    "が監督に怒られ正座させられる"
];
const g_reactions = [
    "目撃者は「信じられない光景だった」と語る。",
    "これにはチームメイトも苦笑い。",
    "ネット上では「神業すぎる」と話題騒然。",
    "審判も思わず二度見したという。",
    "ファンクラブ会員が急増中とのこと。",
    "次回の試合に期待が高まる。"
];
const g_images = [
    "https://placehold.co/600x400/orange/white?text=Volleyball+Action",
    "https://placehold.co/600x400/2c4a8d/white?text=Breaking+News",
    "https://placehold.co/600x400/333/white?text=Interview",
    "https://placehold.co/600x400/f60/white?text=Super+Play"
];

// --- 記事を生成して保存する関数 ---
function generateAutoArticle(count = 1) {
    let currentData = JSON.parse(localStorage.getItem('haikyu_news_v3')) || [];
    let newArticles = [];

    for (let i = 0; i < count; i++) {
        // ランダムにパーツを選択
        const subj = g_subjects[Math.floor(Math.random() * g_subjects.length)];
        const place = g_places[Math.floor(Math.random() * g_places.length)];
        const act = g_actions[Math.floor(Math.random() * g_actions.length)];
        const react = g_reactions[Math.floor(Math.random() * g_reactions.length)];
        const img = g_images[Math.floor(Math.random() * g_images.length)];

        // ID生成 (現在時刻 + 乱数)
        const newId = Date.now() + Math.floor(Math.random() * 1000);

        // 記事オブジェクト作成
        const article = {
            id: newId,
            tab: Math.random() > 0.5 ? "main" : "hs", // 50%で主要か高校バレーに振り分け
            category: "自動生成",
            title: `【速報】${subj}、${place}で${act}`,
            date: new Date().toLocaleDateString(),
            img: img,
            content: `
                <p><strong>${new Date().toLocaleString()} - ${place}</strong></p>
                <p>本日未明、${subj}${act}という情報が入った。</p>
                <p>現場に居合わせた関係者によると、${subj}は${place}において突然行動を開始。${react}</p>
                <h3>今後の動向に注目</h3>
                <p>この件に関して、ライバル校の選手たちは警戒を強めているようだ。引き続き取材を続ける。</p>
            `,
            comments: [
                { name: "匿名", body: "マジかよｗｗｗ", date: "Now" },
                { name: "ファン", body: `${subj}くんらしいな`, date: "Now" }
            ]
        };

        newArticles.push(article);
    }

    // 最新の記事が上に来るように結合
    const updatedData = [...newArticles, ...currentData];
    localStorage.setItem('haikyu_news_v3', JSON.stringify(updatedData));
    
    return newArticles;
}

// --- 全削除（リセット） ---
function resetArticles() {
    localStorage.removeItem('haikyu_news_v3');
    alert("記事データを初期化しました。ページをリロードすると初期データに戻ります。");
}