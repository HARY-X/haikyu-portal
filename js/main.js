/**
 * main.js - 修復・安全装置付き完全版
 */

// V.LEAGUE データ (ここに定義して確実に表示させる)
const vLeagueData = [
    { rank: 1, team: "シュヴァイデンアドラーズ", win: 15, lose: 3 },
    { rank: 2, team: "MSBYブラックジャッカル", win: 14, lose: 4 },
    { rank: 3, team: "EJPライジン", win: 11, lose: 7 },
    { rank: 4, team: "DESEOホーネッツ", win: 9, lose: 9 },
    { rank: 5, team: "タチバナレッドファルコンズ", win: 8, lose: 10 },
    { rank: 6, team: "VC神奈川", win: 5, lose: 13 }
];

document.addEventListener('DOMContentLoaded', () => {
    console.log("🚀 System Start");
    
    // 機能ごとに try-catch で囲むことで、1つがコケても他は動かす
    try { initData(); } catch(e) { console.error("Data Init Error:", e); }
    try { initDashboard(); } catch(e) { console.error("Dashboard Error:", e); }
    try { initNews(); } catch(e) { console.error("News Error:", e); }
    try { initSidebars(); } catch(e) { console.error("Sidebar Error:", e); }
    try { initTimeline(); } catch(e) { console.error("Timeline Error:", e); }
    try { initCountdown(); } catch(e) { console.error("Countdown Error:", e); }
});

// 1. データ初期化
function initData() {
    // ニュースデータの安全確保
    if (typeof newsData === 'undefined') window.newsData = [];
    if (typeof aiNewsData !== 'undefined' && Array.isArray(aiNewsData)) {
        // IDの重複を防ぎつつ結合
        const existingIds = new Set(newsData.map(n => n.id));
        const newItems = aiNewsData.filter(n => !existingIds.has(n.id));
        newsData = [...newItems, ...newsData];
    }
    
    // 削除済み記事の除外
    const deleted = JSON.parse(localStorage.getItem('deleted_articles') || '[]');
    newsData = newsData.filter(n => !deleted.includes(n.id));

    // データが空ならサンプルを入れる
    if (newsData.length === 0) {
        newsData = [
            { id: 999, tab: 'main', category: 'Info', title: 'Python(editor.py)を実行してニュースを生成してください', img: 'https://placehold.co/100x80/ccc/999?text=NoData' }
        ];
    }

    // ツイートデータの安全確保
    if (typeof tweetData === 'undefined') window.tweetData = [];
    if (typeof aiTweetData !== 'undefined' && Array.isArray(aiTweetData)) {
        const lastDel = parseInt(localStorage.getItem('tweets_cleared_at') || '0');
        const valid = aiTweetData.filter(t => t.id > lastDel);
        if (valid.length > 0) {
            const existingIds = new Set(tweetData.map(t => t.id));
            const newT = valid.filter(t => !existingIds.has(t.id));
            tweetData = [...newT, ...tweetData];
        }
    }
}

// 2. ダッシュボード (時計・天気・知恵)
function initDashboard() {
    // 時計
    const clockEl = document.getElementById('js-clock');
    if (clockEl) {
        setInterval(() => {
            clockEl.innerText = new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        }, 1000);
    }

    // 天気
    const locs = [{ id:'weather-sendai', lat:38.2682, lon:140.8694 }, { id:'weather-tokyo', lat:35.6895, lon:139.6917 }];
    locs.forEach(async loc => {
        const el = document.getElementById(loc.id);
        if(!el) return;
        try {
            const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&current_weather=true&timezone=Asia%2FTokyo`);
            const d = await res.json();
            const c = d.current_weather.weathercode, t = d.current_weather.temperature;
            let i = '☀️'; if(c>=1)i='⛅️'; if(c>=45)i='🌫'; if(c>=51)i='☔️'; if(c>=95)i='⚡️';
            el.innerHTML = `<span class="weather-val">${i} ${t}℃</span>`;
        } catch { el.innerHTML = '--℃'; }
    });

    // 知恵
    const wisdomEl = document.getElementById('js-wisdom-text');
    if (wisdomEl) {
        let list = ["ボールを落とした方が負ける", "壁にぶち当たったら、それが越えるチャンスだ"];
        if (typeof wisdomData !== 'undefined' && Array.isArray(wisdomData) && wisdomData.length > 0) list = wisdomData;
        wisdomEl.innerText = list[Math.floor(Math.random() * list.length)];
    }
}

// 3. ニュース表示 (Google風タブ)
function initNews() {
    const listEl = document.getElementById('js-news-list');
    if (!listEl) return;

    // タブ切り替え処理
    const render = (tabName) => {
        const filtered = newsData.filter(n => n.tab === tabName || tabName === 'main'); // mainなら全部出す等の調整も可
        // 今回はシンプルに tab 一致でフィルタ
        const targetData = (tabName === 'main') ? newsData : newsData.filter(n => n.tab === tabName);
        
        if (targetData.length === 0) {
            listEl.innerHTML = '<div style="padding:20px; text-align:center; color:#999;">記事がありません</div>';
            return;
        }

        let html = '';
        targetData.forEach(n => {
            const link = n.url ? `${n.url}?id=${n.id}` : `news/template.html?id=${n.id}`;
            html += `
            <a href="${link}" class="news-item-link">
                <img src="${n.img || 'https://placehold.co/100x80/ccc/fff'}" class="news-thumb">
                <div class="news-content-prev">
                    <div class="news-cat-label">${n.category}</div>
                    <div class="news-title-prev">${n.title}</div>
                    <div class="news-meta-prev">
                        <span>New</span> <span style="color:#1d9bf0; margin-left:5px;">${n.hashtags || ''}</span>
                    </div>
                </div>
            </a>`;
        });
        listEl.innerHTML = html;
    };

    // 初期表示
    render('main');

    // タブクリックイベント
    document.querySelectorAll('.news-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.news-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            render(tab.getAttribute('data-tab'));
        });
    });
}

// 4. サイドバー (Vリーグ・ステータス)
function initSidebars() {
    // Vリーグ
    const vEl = document.getElementById('js-vleague-rank');
    if (vEl && typeof vLeagueData !== 'undefined') {
        let h = '<table class="rank-table"><tr><th>順位</th><th>チーム</th><th>勝敗</th></tr>';
        vLeagueData.forEach(t => {
            const cls = t.rank<=3 ? `top${t.rank}` : '';
            h += `<tr><td style="text-align:center"><span class="rank-num ${cls}">${t.rank}</span></td><td>${t.team}</td><td>${t.win}勝${t.lose}敗</td></tr>`;
        });
        h += '</table>';
        vEl.innerHTML = h;
    }

    // ステータス & キーワード (既存データの安全確認)
    const statEl = document.getElementById('js-status-box');
    if (statEl && typeof schoolData !== 'undefined') {
        let h = ''; schoolData.forEach(s=>h+=`<div style="text-align:center; background:#fff; border:1px solid #ddd; padding:5px; min-width:60px;"><div style="font-size:20px;">${s.icon}</div><div style="font-size:10px;">${s.name}</div></div>`);
        statEl.innerHTML = h;
    }
    const keyEl = document.getElementById('js-keyword-list');
    if (keyEl && typeof keywordData !== 'undefined') {
        let h = ''; keywordData.forEach(w=>h+=`<span style="background:#fff; border:1px solid #ccc; padding:2px 5px; margin-right:5px; font-size:10px;">${w}</span>`);
        keyEl.innerHTML = h;
    }
}

// 5. タイムライン
function initTimeline() {
    const feedEl = document.getElementById('js-x-feed');
    if (!feedEl) return;

    const render = () => {
        const lastDel = parseInt(localStorage.getItem('tweets_cleared_at') || '0');
        const view = tweetData.filter(t => t.id > lastDel);
        if (view.length === 0) { feedEl.innerHTML = '<div style="padding:20px; text-align:center;">ポストなし</div>'; return; }
        
        let h = '';
        view.forEach(p => {
            const isLiked = (JSON.parse(localStorage.getItem('my_likes')||'[]')).includes(p.id) ? 'is-liked' : '';
            const diary = (p.title||p.mood) ? 'x-post-diary' : '';
            h += `<div class="x-post ${diary}">
                <img src="${p.avatar}" class="x-my-icon">
                <div style="flex:1;">
                    <div class="x-user-info"><span class="x-name">${p.name}</span>${p.mood?`<span class="x-mood-badge">${p.mood}</span>`:''}<span class="x-handle">${p.handle}</span></div>
                    ${p.title?`<div class="x-post-title">${p.title}</div>`:''}
                    <div class="x-text">${p.text}</div>
                    <div class="x-actions-sm"><span class="x-like-btn ${isLiked}" onclick="toggleLike(${p.id})">♥ ${p.likes}</span></div>
                </div>
            </div>`;
        });
        feedEl.innerHTML = h;
    };
    
    // グローバル関数への登録
    window.toggleLike = (id) => {
        const p = tweetData.find(x=>x.id===id); if(!p)return;
        let l = JSON.parse(localStorage.getItem('my_likes')||'[]');
        if(l.includes(id)) { p.likes--; l=l.filter(x=>x!==id); } else { p.likes++; l.push(id); }
        localStorage.setItem('my_likes', JSON.stringify(l));
        render();
    };
    
    // 投稿ボタンなどはHTMLが存在する場合のみ設定
    const subBtn = document.getElementById('js-x-submit');
    if(subBtn) {
        subBtn.addEventListener('click', () => {
            const txt = document.getElementById('js-x-input').value;
            if(!txt) return;
            tweetData.unshift({id:Date.now(), name:"あなた", handle:"@user", avatar:"https://placehold.co/100x100/2c4a8d/fff", text:txt, time:"今", likes:0});
            render();
            document.getElementById('js-x-input').value='';
        });
    }

    render();
}

// 6. カウントダウン (安全版)
function initCountdown() {
    const els = [document.getElementById('cd-days'), document.getElementById('cd-hours'), document.getElementById('cd-min'), document.getElementById('cd-sec')];
    if (!els[0]) return; // 要素がなければ終了

    const target = new Date("2026-01-05T09:00:00").getTime();
    
    const update = () => {
        const now = Date.now();
        const diff = target - now;
        if (diff < 0) {
            els.forEach(e => e.innerText = "00");
            return;
        }
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);
        
        els[0].innerText = d.toString().padStart(2, '0');
        els[1].innerText = h.toString().padStart(2, '0');
        els[2].innerText = m.toString().padStart(2, '0');
        els[3].innerText = s.toString().padStart(2, '0');
    };
    
    setInterval(update, 1000);
    update(); // 即時実行
}