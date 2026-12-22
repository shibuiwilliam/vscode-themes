# Hiyori Kaede Light（第 2 シリーズ dim vivid）

- コンセプト: 夕暮れの紅葉（楓）。やや暗い桃ベージュの面（bg0 #F0DAD4、相対輝度 約 0.73。桃〜サーモン寄り H≈32）に、朱赤を主役として深緑・藍・青緑・紫の宝石色を載せる。
- 想定場面: 夕方〜夜の室内。純白の眩しさを避けたいが、ダークテーマは使いたくないとき。
- 鮮やかさは UI の塗り面（primary #C8340A の朱赤：ボタン・Remote・バッジ・タブ上辺・カーソル）で出し、文字としての accent（`accent.text` #1A469D の藍：リンク・一致ハイライト）と分離。構文の暖色は keyword（bold・朱）と tag（赤紫寄りの深紅）だけに絞り、茶系は attribute（オリーブ）と warning のみ。error/removed は赤紫寄りの臙脂で朱赤と分ける。
- 周辺面（sidebar #e8cac3）をエディタより半段濃くして階層を出し、panel も `overrides.json`（panel.background のみ）で周辺側へ寄せた。
- 構文: string 深緑、function 藍紫（#4147BC）、type 紫、number 青（#0B5A78）、constant 濃い青（#00488A）、property 濃紺、regex 黄緑、escape 赤紫、decorator 薔薇、comment 青紫寄りの低彩度鼠（暖色の面に寒色で、number/constant との CVD 衝突を避ける）。
- Soft 警告: なし（17/17 通過）。
