# Hiyori Ramune Light

- コンセプト: ラムネ瓶のガラスの水色・青と、駄菓子の桃・黄緑・橙。白地にポップな多色。bg は無彩寄りの淡い水色白（flat）。
- 想定場面: 日中の明るい環境、楽しい雰囲気で書きたい個人開発・学習・デモ。
- 構文: 鮮やか＝暗めの高彩度（L 0.44〜0.52、C ≤ 0.21）。keyword=マゼンタ桃（太字）/ function=ラムネ青 / string=緑 / number=橙 / attribute=濃い黄緑（#2F5800、string と離すため暗め） / type=紫 / constant・tag=青緑 / regex=青紫 / escape=琥珀 / decorator=紫桃。教科書的な紫 keyword・青緑 string の割当は避けた。
- UI: アクセントは青一色にせず、primary=桃（ボタン・Remote・バッジ・アクティブ表示）、secondary=青。
- overrides.json: 共通写像は primary の半透明を選択色に使うため、桃が水色面に乗って灰紫に濁る。選択系（list/menu/suggest/quickInput/peek/editor/terminal の selection）だけ solid の淡桃に差し替えた（selectionHighlight も solid 淡桃にして桃 keyword に埋もれないようにした）。それ以外は上書きしていない。
- comment: 他の構文色（特に keyword のマゼンタ）と deutan で近くならないよう、あえて無彩の暖灰色（#66675F）にした。
- 避けたこと: 明るい蛍光色（現在行上 4.5:1 に落ちる）、茶系の乱立（number=橙、warning/escape=琥珀の 3 役割のみ）、赤緑を色相だけで分けること（added は暗い緑、removed は明るめの赤桃）。
- Soft 警告: なし（15/15 通過）。
