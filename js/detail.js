document.addEventListener('DOMContentLoaded', () => {
    // 1. URLから "?id=..." を取得
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id'));

    // 2. データの結合（AIデータ + 通常データ）
    // aiNewsData は ai_news.js で定義されています
    let allNews = [];
    
    // AIデータがあるかチェック
    if (typeof aiNewsData !== 'undefined') {
        allNews = [...allNews, ...aiNewsData];
    }
    // 通常データがあるかチェック (newsDataはdata.jsで定義)
    if (typeof newsData !== 'undefined') {
        allNews = [...allNews, ...newsData];
    }

    // 3. 記事の表示処理
    const articleArea = document.getElementById('js-article-area');
    
    if (articleArea && id) {
        // IDが一致する記事を探す
        const article = allNews.find(d => d.id === id);
        
        if (article) {
            // タイトル設定
            document.title = article.title + " - haikyu.com";
            document.getElementById('js-article-title').textContent = article.title;
            document.getElementById('js-article-date').textContent = article.date + " 配信";
            
            // 本文設定（HTMLタグを有効にする）
            document.getElementById('js-article-body').innerHTML = article.content;

            // コメント機能の初期化（AI記事用）
            // AI記事にcomments配列がない場合に備えて空配列をセット
            if (!article.comments) article.comments = [];
            
            renderComments(article.comments, 'js-comment-list');

            // 投稿フォーム
            const form = document.getElementById('js-comment-form');
            // イベントリスナーが重複しないようにクローンして再配置
            const newForm = form.cloneNode(true);
            form.parentNode.replaceChild(newForm, form);
            
            newForm.addEventListener('submit', (e) => {
                e.preventDefault();
                // ※AI記事へのコメント保存は複雑になるため、今回は簡易的に画面反映のみ
                const bodyInput = document.getElementById('input-body');
                if(!bodyInput.value) return;
                
                const newComment = {
                    name: document.getElementById('input-name').value || "名無し",
                    body: bodyInput.value,
                    date: "Now"
                };
                article.comments.push(newComment);
                renderComments(article.comments, 'js-comment-list');
                bodyInput.value = '';
                alert("コメントしました（リロードすると消えます）");
            });
        } else {
            document.getElementById('js-article-title').textContent = "記事が見つかりません";
            document.getElementById('js-article-body').innerHTML = "<p>削除されたか、URLが間違っています。</p>";
        }
    }
    
    // 掲示板の処理は変更なし（省略）
    // ...
});

// コメント描画関数
function renderComments(comments, elementId) {
    const list = document.getElementById(elementId);
    if(!list) return;
    list.innerHTML = '';
    comments.forEach(c => {
        list.innerHTML += `
            <div style="border-bottom:1px solid #eee; padding:5px 0; font-size:11px;">
                <span style="font-weight:bold; color:#2c4a8d;">${c.name}</span>
                <span style="color:#999; margin-left:10px;">${c.date}</span>
                <div style="margin-top:2px;">${c.body}</div>
            </div>
        `;
    });
}