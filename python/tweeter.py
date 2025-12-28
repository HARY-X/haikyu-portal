import json
import requests
import random
import xml.etree.ElementTree as ET
from datetime import datetime
import prompts

# ==========================================
# 設定
# ==========================================
OLLAMA_URL = "http://localhost:11434/api/generate"
DATA_FILE_PATH = "../js/ai_tweets.js"
JSON_DB_PATH = "tweets_db.json"

# 情報源リスト
RSS_FEEDS = {
    "Yahooスポーツ": "https://news.yahoo.co.jp/rss/categories/sports.xml",
    "Yahooエンタメ": "https://news.yahoo.co.jp/rss/categories/entertainment.xml",
    "Yahoo国内": "https://news.yahoo.co.jp/rss/categories/domestic.xml",
    "Googleトップ": "https://news.google.com/rss?hl=ja&gl=JP&ceid=JP:ja",
    "Google科学": "https://news.google.com/rss/headlines/section/topic/SCIENCE?hl=ja&gl=JP&ceid=JP:ja",
    "NHK主要": "https://www.nhk.or.jp/rss/news/cat0.xml",
    "Googleトレンド": "https://trends.google.co.jp/trends/trendingsearches/daily/rss?geo=JP"
}

# ==========================================
# 共通: データ保存処理
# ==========================================
def save_tweet(tweet_data):
    if tweet_data['handle'] == prompts.NEWS_ACCOUNT['handle']:
        avatar_url = "https://placehold.co/100x100/00008b/fff?text=NEWS"
    else:
        colors = ["f90", "87ceeb", "333", "cc0000", "cccc00", "666"]
        bg = random.choice(colors)
        avatar_url = f"https://placehold.co/100x100/{bg}/fff?text={tweet_data['name'][0:1]}"

    new_tweet = {
        "id": int(datetime.now().timestamp()),
        "name": tweet_data['name'],
        "handle": tweet_data['handle'],
        "avatar": avatar_url,
        "text": tweet_data['text'],
        "time": "たった今",
        "likes": 0
    }

    try:
        with open(JSON_DB_PATH, 'r', encoding='utf-8') as f:
            current_data = json.load(f)
    except:
        current_data = []

    current_data.insert(0, new_tweet)
    if len(current_data) > 60: current_data = current_data[:60]

    with open(JSON_DB_PATH, 'w', encoding='utf-8') as f:
        json.dump(current_data, f, ensure_ascii=False, indent=4)

    js_content = f"const aiTweetData = {json.dumps(current_data, ensure_ascii=False, indent=4)};"
    with open(DATA_FILE_PATH, 'w', encoding='utf-8') as f:
        f.write(js_content)
    
    print(f"✅ ツイート成功: {new_tweet['name']} \n   「{new_tweet['text'][:30]}...」")

# ==========================================
# 機能A: キャラクター
# ==========================================
def post_character():
    target = random.choice(prompts.CHARACTERS)
    print(f"🤖 {target['name']} (キャラ) がツイートを考えています...")
    prompt = prompts.TWEET_PROMPT_TEMPLATE.format(name=target['name'], tone=target['tone'])
    text = generate_text_with_ollama(prompt)
    if text: save_tweet({**target, "text": text})

# ==========================================
# 機能B: ニュース (ブロック回避実装)
# ==========================================
def post_news():
    category = random.choice(list(RSS_FEEDS.keys()))
    rss_url = RSS_FEEDS[category]
    
    print(f"📡 【{category}】の情報を取得中...")
    
    news_item = get_rss_item(rss_url)
    if not news_item:
        # 失敗したら再トライ（NHKなら確実なのでNHKへ逃げる手もあり）
        print("⚠️ 取得失敗。")
        return

    print(f"📰 話題: {news_item['title']}")
    
    instruction = "ニュースキャスターのように、このニュースのポイントを分かりやすく伝えてください。"
    if "トレンド" in category:
        instruction = "これは今ネットで急上昇している検索ワードです。トレンド解説風に紹介してください。"

    prompt = f"""
    あなたはニュース速報AIです。
    以下のトピックについて、X(Twitter)に投稿する解説文を作成してください。
    【トピック】{news_item['title']}
    【ジャンル】{category}
    【指示】{instruction}
    【ルール】
    - 冒頭に【{category}】とつけること。
    - 140文字以内。絵文字使用。
    - JSON形式のみ出力: {{"text": "本文", "likes": 0}}
    """
    
    text = generate_text_with_ollama(prompt)
    if text:
        save_tweet({
            "name": prompts.NEWS_ACCOUNT['name'],
            "handle": prompts.NEWS_ACCOUNT['handle'],
            "text": text
        })

# --- ヘルパー関数 (修正版) ---
def get_rss_item(url):
    try:
        # ★ここが重要：ブラウザのふりをする設定（User-Agent）
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        }
        
        resp = requests.get(url, headers=headers, timeout=5)
        
        if resp.status_code == 200:
            root = ET.fromstring(resp.content)
            items = root.findall('.//item')
            if items:
                item = random.choice(items[:15]) 
                return {
                    "title": item.find('title').text,
                    "link": item.find('link').text if item.find('link') is not None else ""
                }
        else:
            print(f"⚠️ 接続エラー: {resp.status_code}")
            
    except Exception as e:
        print(f"RSS Error: {e}")
    return None

def generate_text_with_ollama(prompt):
    try:
        response = requests.post(OLLAMA_URL, json={
            "model": prompts.MODEL_NAME, "prompt": prompt, "format": "json", "stream": False
        })
        if response.status_code == 200:
            data = json.loads(response.json()['response'])
            return data.get('text', '')
    except Exception as e:
        print(f"Ollama Error: {e}")
    return None

if __name__ == "__main__":
    if random.random() < 0.5: post_character()
    else: post_news()