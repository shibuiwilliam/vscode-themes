# Hiyori Yuzu Light
- コンセプト: 柚子の黄（bg0 #FDF7DC（軽い柚子黄）、bg1 #F5EDCB・bg2 #F0E7C0・bg3 #E7DDB5 は低彩度の黄（C 0.042〜0.054）で面を分ける）に、柚子の皮の黄緑〜深い黄金（accent primary #6A6400 / secondary #8F7803）。コードの橙は number に残す。明るく活動的だが、bg0 は低彩度・やや落とした明度で眩しさを抑える。vivid は構文色で表現し、面は flat。
- 想定場面: 日中の作業、ドキュメント/フロントエンド編集。温かく活動的で、長時間でも目に刺さらない。
- 寒暖の対比で識別性を確保: keyword=藍（bold）、function=ワイン赤、string=青緑、type=梅紫、constant=青、number=橙（#A24C00）、tag=菫、decorator=赤紫茶。error/invalid は function より明るい赤（#C8133A）にして、関数名がエラーに見えないよう分離。
- 避けたこと: 紫 keyword/青 function/緑 string の教科書配色、茶の乱立（茶系は attribute と warning のみ）、明るい黄・橙の文字色（暗めの橙で 4.5:1 以上）。
- Soft 警告は全て解消済み。コードの橙は number（頻出）、金は attribute、橙は UI（accent・ボタン）にも出す。regex は赤ではなくマゼンタ寄り（#A82F5A）で error/function と分離。
- 差別化: kohaku（橙茶アクセント）と UI が同系にならないよう、accent を橙からオリーブ金（H≈102）へ移した。選択色は primary 由来のオリーブ寄りだが濁りは許容範囲のため overrides は使っていない。
