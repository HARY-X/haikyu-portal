import editor
import tweeter
import game_writer
import time
import random
import sys

def print_header():
    print("\n" + "="*50)
    print(" 🏐 HAIKYU.COM AI編集部システム v3.0 (Full Suite)")
    print("="*50)

def main_menu():
    while True:
        print_header()
        print("1. 📰 [一般] ニュース記事を生成")
        print("2. 🏐 [SNS ] キャラの日常ツイートを生成")
        print("3. 📡 [SNS ] 世界のニュース速報を生成 (Yahoo/Google)")
        print("4. 🎮 [攻略] Wiki記事を生成 (Google検索)")
        print("5. 🚀 [一括] 記事1 + 攻略1 + ツイート5 (賑やかしセット)")
        print("6. 🔄 [自動] 無限ループモード（放置でサイト運営）")
        print("q. 終了")
        print("-" * 50)
        
        choice = input("コマンドを選択してください > ")

        if choice == '1':
            print("\n--- 記事生成モード ---")
            editor.run()
        
        elif choice == '2':
            print("\n--- キャラツイート生成モード ---")
            tweeter.post_character()
        
        elif choice == '3':
            print("\n--- ニュース速報生成モード ---")
            tweeter.post_news()
        
        elif choice == '4':
            print("\n--- 攻略Wiki記事生成モード ---")
            game_writer.run()
        
        elif choice == '5':
            print("\n--- 一括生成を開始します（少し時間がかかります） ---")
            editor.run()
            time.sleep(2)
            game_writer.run()
            time.sleep(2)
            
            print("--- ツイート連射中 ---")
            for _ in range(3):
                tweeter.post_character()
                time.sleep(1)
            
            tweeter.post_news()
            time.sleep(1)
            tweeter.post_character()
            
            print("\n✅ 一括生成完了！")

        elif choice == '6':
            print("\n🔄 無限ループモード起動中... (停止するには Ctrl+C)")
            print("   AIが自律的にサイトを更新し続けます。")
            try:
                while True:
                    print("\n--- サイクル実行 ---")
                    
                    # 乱数で何を生成するか決める
                    dice = random.random()
                    
                    if dice < 0.15:
                        # 15%の確率で「メイン記事」更新
                        editor.run()
                    elif dice < 0.25:
                        # 10%の確率で「攻略Wiki」更新
                        game_writer.run()
                    elif dice < 0.60:
                        # 35%の確率で「ニュース速報ツイート」
                        tweeter.post_news()
                    else:
                        # 40%の確率で「キャラツイート」
                        tweeter.post_character()
                    
                    # 次の行動までの待機時間 (15秒〜60秒)
                    wait_time = random.randint(15, 60)
                    print(f"😴 {wait_time}秒待機します...")
                    time.sleep(wait_time)

            except KeyboardInterrupt:
                print("\n🛑 ループを停止しました")

        elif choice.lower() == 'q':
            print("お疲れ様でした！システムを終了します。")
            break
        
        else:
            print("無効な選択です。もう一度入力してください。")
            time.sleep(1)

if __name__ == "__main__":
    try:
        main_menu()
    except KeyboardInterrupt:
        print("\n終了します。")