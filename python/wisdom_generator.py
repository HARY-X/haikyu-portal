import json
import requests
import os
import random
from datetime import datetime
import prompts

# ==========================================
# 設定
# ==========================================
OLLAMA_URL = "http://localhost:11434/api/generate"
# パス解決
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
OUTPUT_PATH = os.path.join(BASE_DIR, "../js/wisdom_data.js")

# ==========================================
# AIに知恵を授かる
# ==========================================
def generate_wisdom():
    print("🧠 バレーの知恵を考案中...")

    prompt = """
    あなたはベテランのバレーボール指導者であり、熱血コーチです。
    選手やファンに向けて、バレーボールが上手くなる「技術的なコツ」や「心構え」を具体的かつ短く5つ考えてください。

    【出力ルール】
    - JSON形式のリストのみ出力してください: ["知恵1", "知恵2", "知恵3", "知恵4", "知恵5"]
    - 内容は具体的かつ短め（40文字以内）に。
    - 例: "レシーブは腕ではなく足で上げろ", "スパイカーの助走は最後の一歩が命", "迷ったら前へ！"
    """

    try:
        response = requests.post(OLLAMA_URL, json={
            "model": prompts.MODEL_NAME,
            "prompt": prompt,
            "format": "json",
            "stream": False
        })
        if response.status_code == 200:
            data = json.loads(response.json()['response'])
            # リスト形式で返ってくると想定
            if isinstance(data, list):
                return data
            elif isinstance(data, dict) and 'wisdom' in data:
                return data['wisdom']
            else:
                return ["ボールを落とさない、それがバレーボールだ"]
        else:
            return None
    except Exception as e:
        print(f"AI Error: {e}")
        return ["諦めない心がボールを繋ぐ", "サーブは最初の攻撃だ"]

# ==========================================
# 保存処理
# ==========================================
def run():
    new_wisdoms = generate_wisdom()
    if not new_wisdoms: return

    # 既存データを読み込む（もしあれば）
    current_data = []
    if os.path.exists(OUTPUT_PATH):
        try:
            with open(OUTPUT_PATH, 'r', encoding='utf-8') as f:
                content = f.read()
                # JS形式からJSON部分を簡易抽出
                start = content.find('[')
                end = content.rfind(']') + 1
                if start != -1 and end != -1:
                    current_data = json.loads(content[start:end])
        except:
            pass

    # 新しい知恵を追加（重複排除）
    for w in new_wisdoms:
        if w not in current_data:
            current_data.insert(0, w)
    
    # 最大30個まで保持
    current_data = current_data[:30]

    # JSファイル書き出し
    js_content = f"const wisdomData = {json.dumps(current_data, ensure_ascii=False, indent=4)};"
    
    try:
        with open(OUTPUT_PATH, "w", encoding='utf-8') as f:
            f.write(js_content)
        print(f"✅ バレーの知恵を {len(new_wisdoms)} 個追加しました！")
    except Exception as e:
        print(f"❌ 書き込みエラー: {e}")

if __name__ == "__main__":
    run()