import json
import requests
import random
import os
from datetime import datetime
import prompts

OLLAMA_URL = "http://localhost:11434/api/generate"
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE_PATH = os.path.join(BASE_DIR, "../js/ai_news.js")
JSON_DB_PATH = os.path.join(BASE_DIR, "news_db.json")

TOPICS = ["試合速報", "選手インタビュー", "練習風景", "部活あるある", "アニメ情報", "グッズ情報"]

def generate_article():
    topic = random.choice(TOPICS)
    print(f"📝 テーマ「{topic}」で本格記事を執筆中...")

    prompt = f"""
    あなたは人気バレーボールメディア「haikyu.com」の敏腕記者です。
    以下のテーマで、読者が引き込まれるような**Web記事（ブログ記事）**を作成してください。

    【テーマ】{topic}

    【執筆ルール】
    - **文字数は多めに（800文字以上）**。読み応え重視。
    - **HTML形式**で出力すること。
    - `<h2>`（大見出し）、`<h3>`（小見出し）、`<p>`（段落）、`<b>`（太字強調）を適切に使うこと。
    - 語り口は「情熱的」かつ「漫画のナレーション」のようにドラマチックに。
    - 導入文、本題、まとめの構成にする。

    【重要：出力形式】
    以下のJSON形式のみを出力してください（Markdown禁止）。
    {{
        "tab": "main", 
        "category": "カテゴリ名",
        "title": "クリックしたくなる記事タイトル(30文字以内)",
        "content": "HTML形式の記事本文",
        "hashtags": "#ハイキュー #烏野 #速報"
    }}
    """

    try:
        response = requests.post(OLLAMA_URL, json={
            "model": prompts.MODEL_NAME, "prompt": prompt, "format": "json", "stream": False
        })
        if response.status_code == 200:
            return json.loads(response.json()['response'])
    except Exception as e:
        print(f"Error: {e}")
    return None

def run():
    article = generate_article()
    if not article: return
    
    # 画像
    colors = ["2c4a8d", "f90", "006400", "b22222"]
    bg = random.choice(colors)
    img_url = f"https://placehold.co/400x300/{bg}/fff?text=NEWS"

    new_data = {
        "id": int(datetime.now().timestamp()),
        "tab": "main",
        "category": article.get("category", "ニュース"),
        "title": article.get("title", "無題"),
        "img": img_url,
        "content": article.get("content", ""),
        "hashtags": article.get("hashtags", "#ハイキュー")
    }

    current_data = []
    if os.path.exists(JSON_DB_PATH):
        try:
            with open(JSON_DB_PATH, 'r', encoding='utf-8') as f:
                current_data = json.load(f)
        except: pass

    current_data.insert(0, new_data)
    if len(current_data) > 30: current_data = current_data[:30]

    with open(JSON_DB_PATH, 'w', encoding='utf-8') as f:
        json.dump(current_data, f, ensure_ascii=False, indent=4)

    js_content = f"const aiNewsData = {json.dumps(current_data, ensure_ascii=False, indent=4)};"
    with open(DATA_FILE_PATH, 'w', encoding='utf-8') as f:
        f.write(js_content)
    
    print(f"✅ 記事生成完了: {new_data['title']}")

if __name__ == "__main__":
    run()