import json
import requests
import random
import xml.etree.ElementTree as ET # ★標準ライブラリを使うのでエラーが出ません
from datetime import datetime
import prompts
import time

# ==========================================
# 設定
# ==========================================
OLLAMA_URL = "http://localhost:11434/api/generate"
DATA_FILE_PATH = "../js/ai_game_guide.js"
JSON_DB_PATH = "game_guide_db.json"

# 検索したいキーワード
SEARCH_QUERIES = [
    "ハイキュー FLY HIGH 最強キャラ Tier表",
    "ハイキュー FLY HIGH リセマラ 当たり",
    "ハイキュー FLY HIGH イベント 攻略",
    "ハイキュー FLY HIGH 隠し実績",
    "ハイキュー FLY HIGH 練習試合 勝てない",
    "ハイキュー!! 映画 ゴミ捨て場の決戦 感想",
    "ハイキュー!! 展覧会 グッズ情報",
    "ハイキュー!! アニメ 続編 5期"
]

# ==========================================
# 1. GoogleニュースRSS検索 (ライブラリ不要で安定)
# ==========================================
def search_web(keyword):
    print(f"🔍 '{keyword}' についてGoogleニュースで調査中...")
    
    # GoogleニュースのRSSフィードURL
    rss_url = f"https://news.google.com/rss/search?q={keyword}&hl=ja&gl=JP&ceid=JP:ja"
    
    try:
        # ブラウザのふりをするヘッダー（これがないと拒否されることがあります）
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        }
        
        # タイムアウト設定付きでリクエスト
        resp = requests.get(rss_url, headers=headers, timeout=10)
        
        if resp.status_code == 200:
            # 標準機能でXMLを解析
            root = ET.fromstring(resp.content)
            items = root.findall('.//item')
            
            if not items:
                print("⚠️ 検索結果が0件でした。")
                return None
                
            # 上位3件の記事情報を抽出
            context_text = ""
            for i, item in enumerate(items[:3]):
                title = item.find('title').text if item.find('title') is not None else "タイトルなし"
                link = item.find('link').text if item.find('link') is not None else ""
                pubDate = item.find('pubDate').text if item.find('pubDate') is not None else ""
                
                # HTMLタグの除去など簡易的なクリーニングはAIに任せる
                context_text += f"【情報{i+1}】\nタイトル: {title}\n日付: {pubDate}\nURL: {link}\n\n"
            
            return context_text
            
        else:
            print(f"⚠️ 接続エラー: {resp.status_code}")
            return None
            
    except Exception as e:
        print(f"⚠️ 検索エラー: {e}")
        return None

# ==========================================
# 2. AIに情報を渡して記事を書かせる
# ==========================================
def generate_guide():
    # テーマをランダム選択
    keyword = random.choice(SEARCH_QUERIES)
    
    # 検索実行
    search_results = search_web(keyword)
    
    # 検索に失敗した場合は生成中止
    if not search_results:
        return None

    print("📝 収集した情報を元にAIが執筆中...")

    prompt = f"""
    あなたは人気ゲーム『ハイキュー!! FLY HIGH（ハイフラ）』および『ハイキュー!!』の攻略Wiki管理人です。
    以下の【検索結果】を詳しく分析し、プレイヤーやファンにとって有益な「まとめ記事」を作成してください。

    【検索結果】
    {search_results}

    【執筆ルール】
    - 提供された情報のみを元に構成し、適当な嘘はつかないこと。
    - 複数の情報を統合して、読み応えのある内容にすること。
    - 記事内の重要な単語は <span style='color:red; font-weight:bold;'>赤字</span> で強調すること。
    - 見出し（h2, h3）を使って構成すること。
    - 最後に「(出典: Googleニュース検索)」と小さく添えること。

    【重要：出力形式】
    以下のJSON形式のみを出力してください（Markdown禁止）。
    {{
        "title": "クリックしたくなる記事タイトル（30文字以内）",
        "category": "カテゴリ（攻略/イベント/ニュース/コラム から最適なものを選択）",
        "content": "記事のHTML本文（改行コードは含めず1行にするか、適切にエスケープすること）"
    }}
    """

    try:
        response = requests.post(OLLAMA_URL, json={
            "model": prompts.MODEL_NAME,
            "prompt": prompt,
            "format": "json",
            "stream": False
        })
        if response.status_code == 200:
            return json.loads(response.json()['response'])
        else:
            print(f"Ollama Error: {response.status_code}")
            return None
    except Exception as e:
        print(f"AI Error: {e}")
        return None

# ==========================================
# 3. 保存処理
# ==========================================
def run():
    article = generate_guide()
    if not article:
        return

    # サムネイル画像（カテゴリに合わせて変更）
    cat = article.get('category', '攻略')
    colors = {"イベント": "006400", "攻略": "ff0000", "ニュース": "2c4a8d", "コラム": "800080"}
    bg_color = colors.get(cat, "333")
    img_url = f"https://placehold.co/200x120/{bg_color}/fff?text={cat}"

    new_data = {
        "id": int(datetime.now().timestamp()),
        "title": article['title'],
        "category": cat,
        "img": img_url,
        "date": datetime.now().strftime("%m/%d"),
        "content": article.get('content', '')
    }

    # DB読み込み
    try:
        with open(JSON_DB_PATH, 'r', encoding='utf-8') as f:
            current_data = json.load(f)
    except:
        current_data = []

    current_data.insert(0, new_data)
    if len(current_data) > 20: current_data = current_data[:20]

    # JSON DB保存
    with open(JSON_DB_PATH, 'w', encoding='utf-8') as f:
        json.dump(current_data, f, ensure_ascii=False, indent=4)

    # JSファイル書き出し
    js_content = f"const aiGuideData = {json.dumps(current_data, ensure_ascii=False, indent=4)};"
    with open(DATA_FILE_PATH, 'w', encoding='utf-8') as f:
        f.write(js_content)
    
    print(f"✅ 記事完成: {new_data['title']}")

if __name__ == "__main__":
    run()