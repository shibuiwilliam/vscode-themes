# Hiyori Tsutsuji Light（躑躅）
- コンセプト: 桃紫の地（bg0 #FCF3FF、H≈318・C 0.026）に、躑躅の鮮烈なマゼンタ（OKLCH H 345〜350）を keyword とアクセント（primary/リンク/選択）に集中させた vivid・standard コントラスト。sakura/fuji より彩度が高くキリッとした印象。
- 想定場面: 日中の明るい環境での TypeScript/Python 等の長時間コーディング。華やかさは欲しいが可読性は落とさない人向け。
- 構文の流儀: keyword=マゼンタ(bold)、function=青、string=深緑、type=青緑、constant=紫、number=黄土、comment=灰青紫（斜体）、tag=青紫、decorator=オリーブ、regex=くすんだ薔薇と、マゼンタ一色にならないよう対比色で散らした。
- 避けたこと: error は朱寄りの暗い赤（H 27、明度低め）にしてマゼンタと分離。茶系は number と warning の 2 役割のみ。bg1〜bg3 の彩度は bg0 の 1.5 倍以内。
- Soft 警告: 現在 0 件（残していない）。comment を青紫にしたのは keyword/type との色覚（deutan）距離確保のため。
- クローム: bordered。罫線は桃紫寄りの濃い #C9A5CA で面を線分けし、アクティブタブ上辺・フォーカス・ボタンに primary のマゼンタ（#A200A7）を使う。sakura（赤みの桃・soft・flat）との差別化。keyword は H335 のマゼンタ紫、constant は藍紫（#4B2A9A）で protan 距離を確保。overrides.json は不要だった。
