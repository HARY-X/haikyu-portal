import json
import requests
import os
import time
import random

# ==========================================
# 設定
# ==========================================
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
OUTPUT_PATH = os.path.join(BASE_DIR, "../js/player_data_auto.js")

# ==========================================
# メイン処理
# ==========================================
def update_player_data():
    print("⚡️ 選手データを生成します（詳細プロフィール付き）...")

    # 選手リスト (身長・体重・台詞を追加)
    new_players = [
        {"id":1, "name":"日向 翔陽", "school":"烏野", "pos":"MB", "year":"1年", "h":"164.2cm", "w":"51.9kg", "quote":"俺が居ればお前は最強だ！", "stats":[1,5,5,1,1,5], "color":"#f90"},
        {"id":2, "name":"影山 飛雄", "school":"烏野", "pos":"S", "year":"1年",  "h":"181.9cm", "w":"66.3kg", "quote":"ボゲェ!! 日向ボゲェ!!", "stats":[4,4,5,5,5,4], "color":"#f90"},
        {"id":3, "name":"澤村 大地", "school":"烏野", "pos":"WS", "year":"3年", "h":"176.7cm", "w":"70.1kg", "quote":"”落ちた強豪” 飛べない烏とはもう呼ばせない", "stats":[4,3,4,4,4,3], "color":"#f90"},
        {"id":4, "name":"菅原 孝支", "school":"烏野", "pos":"S", "year":"3年",  "h":"174.6cm", "w":"63.5kg", "quote":"俺の武器は堅実さ", "stats":[2,2,4,5,3,2], "color":"#f90"},
        {"id":5, "name":"田中 龍之介", "school":"烏野", "pos":"WS", "year":"2年", "h":"178.2cm", "w":"68.8kg", "quote":"ところで平凡な俺よ 下を向いている暇はあるのか", "stats":[5,3,4,3,3,3], "color":"#f90"},
        {"id":6, "name":"東峰 旭", "school":"烏野", "pos":"WS", "year":"3年", "h":"186.4cm", "w":"75.2kg", "quote":"俺はエースだ！", "stats":[5,3,3,3,4,3], "color":"#f90"},
        {"id":7, "name":"西谷 夕", "school":"烏野", "pos":"L", "year":"2年",  "h":"160.5cm", "w":"51.1kg", "quote":"背中は俺が護ってやるぜ", "stats":[2,5,5,3,5,4], "color":"#f90"},
        {"id":8, "name":"月島 蛍", "school":"烏野", "pos":"MB", "year":"1年", "h":"190.1cm", "w":"68.4kg", "quote":"たかがブロック一本 たかが25点中の1点 たかが部活", "stats":[2,3,4,5,3,2], "color":"#f90"},
        {"id":9, "name":"山口 忠", "school":"烏野", "pos":"MB", "year":"1年", "h":"180.0cm", "w":"65.5kg", "quote":"プライド以外に何が要るんだ!!!", "stats":[2,2,3,3,3,2], "color":"#f90"},
        
        {"id":10, "name":"及川 徹", "school":"青城", "pos":"S", "year":"3年",  "h":"184.3cm", "w":"72.2kg", "quote":"才能は開花させるもの センスは磨くもの", "stats":[5,3,5,4,5,3], "color":"#008080"},
        {"id":11, "name":"岩泉 一", "school":"青城", "pos":"WS", "year":"3年", "h":"179.3cm", "w":"70.2kg", "quote":"俺たちの誇りだ", "stats":[5,4,4,3,4,4], "color":"#008080"},
        
        {"id":12, "name":"黒尾 鉄朗", "school":"音駒", "pos":"MB", "year":"3年", "h":"187.7cm", "w":"75.3kg", "quote":"俺達は血液だ 滞り無く流れろ", "stats":[3,3,4,5,4,3], "color":"#b22222"},
        {"id":13, "name":"孤爪 研磨", "school":"音駒", "pos":"S", "year":"2年",  "h":"169.2cm", "w":"58.3kg", "quote":"強いのは俺じゃなくて皆だから", "stats":[1,2,5,6,5,2], "color":"#b22222"},
        
        {"id":14, "name":"木兎 光太郎", "school":"梟谷", "pos":"WS", "year":"3年", "h":"185.3cm", "w":"78.3kg", "quote":"ヘイヘイヘーイ!!!!", "stats":[5,5,5,1,3,4], "color":"#daa520"},
        {"id":15, "name":"赤葦 京治", "school":"梟谷", "pos":"S", "year":"2年",  "h":"182.3cm", "w":"70.7kg", "quote":"道は作りますので", "stats":[3,3,4,5,4,3], "color":"#daa520"},
        
        {"id":16, "name":"牛島 若利", "school":"白鳥沢", "pos":"WS", "year":"3年", "h":"189.5cm", "w":"84.8kg", "quote":"ワカトシ君を倒したければ俺を倒してから行け", "stats":[6,4,5,3,3,3], "color":"#800080"}
    ]

    # JSファイル生成
    js_output = "// ==========================================\n"
    js_output += "//  選手名鑑データ (Pythonで自動生成)\n"
    js_output += "// ==========================================\n"
    js_output += "const playerData = [\n"
    
    for p in new_players:
        # 画像URL生成
        encoded_name = requests.utils.quote(p['name'])
        color_code = p['color'].replace('#', '')
        img_url = f"https://placehold.co/400x500/{color_code}/fff?text={encoded_name}"
        
        js_output += "    {\n"
        js_output += f"        id: {p['id']}, name: '{p['name']}', school: '{p['school']}',\n"
        js_output += f"        position: '{p['pos']}', year: '{p['year']}',\n"
        js_output += f"        height: '{p['h']}', weight: '{p['w']}', quote: '{p['quote']}',\n"
        js_output += f"        stats: {{ power: {p['stats'][0]}, jump: {p['stats'][1]}, stamina: {p['stats'][2]}, brain: {p['stats'][3]}, technique: {p['stats'][4]}, speed: {p['stats'][5]} }},\n"
        js_output += f"        img: '{img_url}',\n"
        js_output += f"        color: '{p['color']}'\n"
        js_output += "    },\n"

    js_output += "];\n"

    try:
        with open(OUTPUT_PATH, "w", encoding='utf-8') as f:
            f.write(js_output)
        print(f"✅ 生成成功！ファイルの場所: {OUTPUT_PATH}")
    except Exception as e:
        print(f"❌ 書き込みエラー: {e}")

if __name__ == "__main__":
    update_player_data()