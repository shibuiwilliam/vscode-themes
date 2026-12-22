# Hiyori Sango Light（珊瑚）
- コンセプト: 橙寄りの桃白（#FFF4EA、H≈65）の上に、UI は澄んだ青緑（accent.primary #057176：タブ上辺・ボタン・Remote・focus・リンク・バッジ）、構文は暖かい珊瑚赤（keyword）と青緑（function）で補色対比。南の海の珊瑚礁のように明るく華やか。珊瑚（accent.secondary #B9381F）はホバー等の副アクセントと keyword/装飾に絞る。
- 想定場面: 日中の明るい部屋での長時間コーディング。本文 約 12:1、flat クローム（面の濃淡だけで領域を分ける。activityBar を最外殻として一段濃く）。
- 割り当て: keyword=珊瑚赤（太字）、function=青緑、string=深緑、type=紫、constant=マゼンタ、tag=青、decorator=青紫、attribute=緑、regex=深い青緑寄り、escape=ローズ、number=黄金の琥珀。error は冷たい臙脂（#7D0333）で keyword と ΔOK 0.10。warning は橙の琥珀（#944F04）で number（黄金）と分離。
- 設計判断: 「珊瑚は UI の暖色・深い珊瑚赤は構文」。keyword は 4.5:1（現在行上）と deutan での number 分離のため L≈0.45 の深めの珊瑚赤に留めた。
- 避けたこと: 面の彩度は bg0 の 1.5 倍以内。akane（赤が主役・bordered）と UI 主役の色相を逆にして差別化。茶系は number/warning に限定。
- overrides.json: 共通写像の選択色は primary（青緑）の半透明になり桃白の面で灰青緑に濁るため、list/menu/suggest/peek/quickInput の選択を solid の淡い珊瑚桃（active #E8C3B6 / inactive #F2DCD1）、editor 選択を #F5D8CC に差し替え。activityBar.background を #E8D3C4 に（階層）。editorError.background を冷たい臙脂の薄い半透明に（選択と紛れないように）。
- Soft 警告: なし（16/16 通過）。
