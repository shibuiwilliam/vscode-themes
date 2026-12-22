# Hiyori Snow Light

- コンセプト: 無彩色寄りの清潔な白（bg0 #FBFCFE）に青のアクセント。装飾を排した、最も標準的で端正な形。bordered（罫線で面を分ける）。
- 想定場面: 日中のオフィス・長時間の汎用コーディング。テーマに迷ったときの既定の選択肢。
- 構文色の流儀: keyword=藍紫、function=ティール寄りの青（#0A6E94）、type=暗い褐色（warning の琥珀 #8A5A00 と分離）、string=緑、number/escape=橙、constant/regex=薔薇紫、attribute/decorator=紫、tag=アクセント青。色相差に加え明度差（function/type は暗め、keyword は中間）を付け、protan で function がコメントの灰に沈まないよう青寄りにした。
- 避けたこと: 純白・純黒、ネオン色、赤と緑だけに頼る status/diff（warning は暗い琥珀で error と明度差を付けた）。
- Soft 警告: なし（check は Hard 92/92、Soft 11/11）。
