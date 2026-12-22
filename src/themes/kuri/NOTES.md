# Hiyori Kuri Light

- コンセプト: 栗の渋皮色。黄褐色寄り（H≈80）のやや暗い面（bg0 #EADDC9、相対輝度 0.73）に、錆朱・青緑・深緑・梅紫・藍を宝石のように深く載せる dim vivid。bordered クローム。
- 想定場面: 日中〜夕方の長時間作業。純白が眩しい環境で、落ち着いた中間トーンの面を好む人向け。
- 割り当て: keyword=錆朱（太字）、function=青緑、string=深緑、number=梅紫（マゼンタ）、type=藍、constant=菫、property=青、tag=紅、attribute=property と同じ青（#1F5C8A。string/regex との隣接と CVD 混同を避けるため）。茶系は keyword・regex（黄土）・warning に抑え、operator は punctuation 寄りの暗茶。
- UI: sideBar は bg1 #E0D1B9 でエディタと分離、activityBar は bg2（overrides）。statusBar は淡い青緑 #BFDCCD（overrides、第二のアクセント面。Hard の面輝度 ≥ 0.55 のため暗い青緑にはできない）。Remote バッジは錆朱。accent.text #953B01 は文字用、primary #A63D02 は塗り面用。
- overrides.json の理由: activityBar/statusBar の面の差し替え（上記 UI）のみ。構文色は palette.json で決定。
- 避けたこと: 他の暖色系テーマ（赤みベージュの面＋錆朱 keyword＋深緑 constant＋青緑 string）との同一視。赤緑を色相だけで分けること。ANSI bright と通常色の同化。
- Soft 警告: なし（17/17）。
