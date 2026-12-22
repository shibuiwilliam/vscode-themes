# Hiyori Umi Light

- コンセプト: 浅い海。やや暗めの水色の面（bg0 #D0E5E8、相対輝度 約 0.75）に、宝石のように深く鮮やかな色を載せる dim vivid テーマ。コバルト（keyword・UI アクセント）、深いターコイズ（function）、珊瑚（number・activity バッジ）、紫・オリーブ金・苔緑で散らし、海の青一色にしない。
- 想定場面: 日中の明るい部屋で、真っ白な画面が眩しく感じるとき。bordered クロームで面を線で区切り、階層を保つ。
- 避けたこと: 青系の乱立（keyword/function/property/decorator を明度・色相で分離）、珊瑚と error 赤の混同（error は暗い紅、number は橙寄りの珊瑚、tag はピンク寄り）、comment と function の CVD 近接（comment は紫寄りの灰 #675478、function は #035F61）。
- 構文色は暗く深い宝石色。keyword は bold。`accent.primary`（#0A4FE0）は塗り面用に鮮やかにし、テキスト・リンク用は `accent.text`（#0E49BC）に分離。
- overrides.json の理由（すべて UI の階層・ビビッドさ用。構文色は含まない）: statusBar を青みの面（#AECEE2）にして下端を締める / active タブを bg0 より一段明るく浮かせ、下線も primary で 2 辺に / 現在行ハイライトを bg3 基調の solid #BFD8DF に（共通写像の半透明だとほぼ見えない）/ activity バッジを珊瑚 #C23A14 にして差し色を UI に出す / list focus と selection highlight の枠を primary に。
- Soft 警告: なし（17/17）。
