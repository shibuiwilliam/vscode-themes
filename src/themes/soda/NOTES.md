# Hiyori Soda Light
- コンセプト: はじけるソーダの青。やや彩度のある氷色の面（bg0 `#E4F8FD`）に、色帯 3 つ（タイトルバー アジュール `#0B6BC8`、アクティビティバー マゼンタ `#B0187F`、ステータスバー 深い青 `#0A3270`、いずれも白文字 4.5:1 以上）を載せる、夏のプールサイドの爽快感。pop シリーズ、bordered。左端のマゼンタと下端の深青で二色の対比を作る。
- 想定場面: 日中の明るい環境での長時間作業、色帯でウィンドウの位置関係が一目で分かる画面。
- 構文: 青一色にせず、keyword=マゼンタ（太字）、number=珊瑚橙、constant=珊瑚赤、type=濃い藍紫、decorator=明るい紫、property=鋼青、string=深い青緑、function=アジュール、operator=スレート、attribute=オリーブ。青の面積は UI に集め、コードには温色と紫を多めに置く。紫〜藍の 3 役割（type/decorator/property）は明度でも分けた。
- 避けたこと: 青系の他テーマとの重複（bg0 と primary を氷青・空色系から離した）。茶系は escape のみ（attribute はオリーブ）。comment は無彩寄りの灰紫で、string/function と CVD で近づかないよう調整。diff は緑を深く、赤を明るめにして明度差を確保。
- `overrides.json`: `activityBar.inactiveForeground` を淡い青（`#B5D2EA`）にして、帯上の非アクティブアイコンの視認性を上げるため。
- Soft 警告: すべて解消（21/21）。
