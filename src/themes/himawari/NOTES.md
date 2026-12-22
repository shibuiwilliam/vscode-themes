# Hiyori Himawari Light

- コンセプト: 向日葵の黄と濃紺。レモン白（#FFFDE8）の面に、鮮やかな黄のステータスバーと濃紺のタイトルバー/アクティビティバーを対にして載せる、コントラストの強い夏の色。
- 想定場面: 日中の明るい環境、派手な色帯で現在地（ステータス/タイトル）を一目で掴みたい人。
- 構文: keyword を太字の濃紺、function をやや鮮やかな青（#0370A6）、property を青灰（#3F5A8C。青緑系は function/escape/regex に絞る）、type を深いマゼンタ、constant をローズ、string を深緑、number を朱に割り当て。黄系は attribute（金茶）の 1 役割のみ（暗い黄は濁るため）。
- UI: `accent.primary` は帯と同じ向日葵の黄（ボタン・バッジ・進捗。文字は `onPrimary` の近黒）。文字・枠・カーソル用は濃紺（`accent.text`）。
- overrides.json（理由）: 共通写像は `accent.primary`（黄）の半透明で選択・カーソル・focusBorder などを作るが、黄はレモン白の面に対して 1.5:1 しかなく、カーソルと focusBorder（Hard 3:1）が見えない・選択が識別できない。これらを濃紺とソリッドの淡い青（選択）に差し替えた。また黄の帯上の Remote 表示は共通写像だとくすんだ茶金になるため、濃紺（#1B2C86）＋白文字に差し替えた（hover も同系）。構文色は palette のみで決めている。
- 避けたこと: 黄を構文に多用すること、茶系の乱立、赤緑だけの diff（modified は青にして CVD で分離）。
- Soft 警告: なし（全通過）。
