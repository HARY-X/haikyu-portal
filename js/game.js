document.addEventListener('DOMContentLoaded', () => {
    renderEvents();    // ★新規
    renderTierList();
    renderCharDb();    // ★新規
    renderGuides();
});

// --- 1. イベント・ガチャ情報の描画 ---
function renderEvents() {
    const container = document.getElementById('js-event-grid');
    if (!container || typeof eventData === 'undefined') return;

    let html = '';
    eventData.forEach(e => {
        const tagClass = e.type === 'gacha' ? 'tag-gacha' : 'tag-event';
        const label = e.type === 'gacha' ? 'ガチャ' : 'イベント';
        
        html += `
            <a href="#" class="wiki-banner">
                <div class="wiki-banner-tag ${tagClass}">${label}</div>
                <img src="${e.img}">
                <div style="position:absolute; bottom:0; left:0; width:100%; background:rgba(0,0,0,0.6); color:white; font-size:10px; padding:2px 5px;">
                    ${e.title} <span style="float:right; color:#ff0;">${e.date}</span>
                </div>
            </a>
        `;
    });
    container.innerHTML = html;
}

// --- 2. キャラ図鑑（ミニアイコン）の描画 ---
function renderCharDb() {
    const container = document.getElementById('js-char-db');
    if (!container || typeof charDb === 'undefined') return;

    let html = '';
    // ランダムな色でアイコン背景を作る
    const colors = ["f90", "87ceeb", "ccc", "ff69b4", "90ee90"];
    
    charDb.forEach(c => {
        const bg = colors[Math.floor(Math.random() * colors.length)];
        // タイプのクラス (type-s, type-ws ...)
        const typeClass = `type-${c.type.toLowerCase()}`;
        
        html += `
            <div class="wiki-char-icon" style="background:linear-gradient(135deg, white, #${bg});">
                <img src="https://placehold.co/48x48/transparent/transparent" style="width:100%; height:100%;">
                <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); font-size:10px; font-weight:bold; width:100%; text-align:center;">${c.name}</div>
                <div class="wiki-char-type ${typeClass}">${c.type}</div>
            </div>
        `;
    });
    container.innerHTML = html;
}

// --- 3. ティア表 (既存) ---
function renderTierList() {
    const container = document.getElementById('js-tier-list');
    if (!container || typeof tierData === 'undefined') return;
    let html = '';
    tierData.forEach(tier => {
        let charsHtml = '';
        tier.chars.forEach(c => {
            charsHtml += `
                <div style="text-align:center;">
                    <img src="${c.img}" class="char-icon-sm ssr-border" title="${c.name}" onerror="this.src='https://placehold.co/45x45/ccc/999?text=?'">
                    <div style="font-size:9px;">${c.name}</div>
                </div>`;
        });
        html += `<div class="tier-box"><div class="tier-rank rank-${tier.rank.toLowerCase()}">${tier.rank}</div><div class="tier-chars">${charsHtml}</div></div>`;
    });
    container.innerHTML = html;
}

// --- 4. 攻略記事 (既存) ---
function renderGuides() {
    const container = document.getElementById('js-guide-list');
    if (!container) return;
    let allGuides = [];
    if (typeof aiGuideData !== 'undefined') allGuides = [...aiGuideData];
    if (typeof guideArticles !== 'undefined') allGuides = [...allGuides, ...guideArticles];
    
    if (allGuides.length === 0) { container.innerHTML = '<div>記事なし</div>'; return; }

    let html = '';
    allGuides.forEach(g => {
        html += `<a href="article.html?id=${g.id}" class="guide-list-item"><img src="${g.img}" class="guide-thumb"><div style="flex:1;"><span class="guide-tag">${g.category}</span><div style="font-weight:bold; font-size:13px; margin-top:3px; color:#0044cc;">${g.title}</div><div style="font-size:10px; color:#999; margin-top:5px;">${g.date} 更新</div></div></a>`;
    });
    container.innerHTML = html;
}