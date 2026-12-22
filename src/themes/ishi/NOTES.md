# Hiyori Ishi Light

- コンセプト: 無彩色（C ≤ 0.01）の石灰色の面（bg0 `#E6E8EB`、相対輝度 0.80）に、虹色（赤・橙・金・緑・青緑・青・藍・紫・マゼンタ）の宝石色を役割ごとに割り当てた dim vivid。面に色味を持たせず、色は構文と UI アクセントだけに出す。
- 想定場面: 昼間の明るい部屋で、真っ白の眩しさを避けつつ多色の構文でコードの構造を素早く読みたいとき。bordered（`border` を中間グレー `#84868A` にして罫線を太く明確に）で面の区切りを線でも示す。
- 構文色は L 0.33〜0.48 の深い高彩度。現在行ハイライト上 4.5:1 の予算が小さいため、明るめ（number/function/decorator/ANSI yellow）と暗め（keyword/constant/string/error）に明度を散らし、隣接ロールと赤緑の CVD 距離を確保した。keyword は bold。
- 避けたこと: 面の着色（ramune/hanabi との差別化）、茶系の乱立、赤緑の同明度、white と brightWhite の同値、ANSI bright と通常色の近接。
- UI アクセントは鮮やかなコバルト（primary）。リンク等の文字用は `accent.text` で深い藍に分離。選択は primary の半透明で面が無彩色のため濁らず、overrides は不要。
- Soft 警告: なし（17/17 通過）。
- overrides.json（理由）: 括弧の色分け 1〜6 を構文の虹（keyword/function/string/number/tag/type）に差し替え、カーソルと Activity Bar のバッジに secondary（マゼンタ #AA0389）を使って UI にも 2 色目を載せた。構文色は palette.json で決めており、overrides は UI の差し替えのみ。
- レビュー往復 1 での調整: string の彩度を上げ（#046337）、attribute を青藍（#4841AF）、escape をローズ（#A11C4E）、constant を鮮やかな暗赤（#7C0118）に変更し、赤・マゼンタ・金の暖色を補った。
- レビュー往復 2 での調整: type を青寄りの #095F7A（string #046337 と分離）、error を #B3112D（赤として認識できる明度）、decorator をマゼンタ寄り #8A1F7A、property を #2F52A8、attribute を深い青緑 #01574F（青系 3 役割の重複を避けた）、warning を #694E00。overrides に activityBar.activeBorder / progressBar.background の secondary を追加。
