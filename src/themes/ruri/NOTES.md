# Hiyori Ruri Light
- コンセプト: 青紫寄りの白（bg0 #F0F3FF・H275）に、瑠璃（ラピスラズリ）の青紫〜群青（H243〜310）だけで構文を塗り分ける統一感重視のテーマ。明度（L0.35〜0.51）と彩度の差、keyword の bold、comment/decorator の italic で役割を分ける。
- 補助色相は最小限: string の深い青緑（H195）と number の暗い朱（H32）のみ。regex/escape/decorator は青紫〜赤紫側の延長（H310〜345）。status/diff の赤・緑は status 用。
- 想定場面: 集中して長時間コードを読み書きする昼間の作業。flat クローム（面の差のみ。bg1〜bg3 の彩度は bg0 の 1.5 倍以内）。snow（中立白＋H250 の青・bordered）とは、青紫寄りの面と flat で区別する（compare 距離 0.096）。
- 避けたこと: 茶・黄土の乱用（warning のみ。diff.modified は群青）、定番の割り当て（keyword は藍で bold、string は青緑、number は朱）。青〜青緑の層の集中（type は暗い紺、property は彩度を抑えた鋼青、attribute は鮮やかな青、tag は群青、function は明るい瑠璃）。
- Soft 警告: 全通過（実測 soft 16/16、残した警告なし）。ANSI bright は通常色より濃く別値（white は明るめ・brightWhite は暗め）。
