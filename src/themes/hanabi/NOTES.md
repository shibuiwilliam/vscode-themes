# Hiyori Hanabi Light

- コンセプト: 夜空の余韻のような淡い青灰紫の面（bg0 `#E5E5F2`、相対輝度 約 0.79）に、マゼンタ・シアン・金の花火が宝石のように深く弾ける。dim vivid シリーズ。
- 想定場面: 日中〜夕方に、白背景は眩しいが暗いテーマは重い、というときの多色で賑やかな作業環境。
- 割り当て: keyword=マゼンタ（太字）、function=シアン寄りの深いティール、string=緑、number=琥珀の金、type=インディゴ、constant=深紅、tag=朱、property/attribute=青、regex=深い青緑がかった青、escape=青紫、decorator=オリーブ寄りの緑、attribute=青紫寄りの青。UI は primary=マゼンタ（塗り面）、`accent.text` で文字用の深いマゼンタを分離。
- UI の役割分担（overrides.json、理由: 共通写像は primary 一色のため）: マゼンタ=行動（ボタン・タブ上辺・フォーカス）/ シアン=位置・進行（カーソル、進捗バー、スクロールバー hover、アクティブタブ下線）/ 金=補助（対応括弧・検索一致の枠、オーバービュー）、バッジ=シアン。いずれも非文字で背景上 3:1 前後。
- 面は低彩度（C 0.02〜0.03）に抑え、構文色の鮮やかさを面が食わないようにした。flat クロームで面の段差のみで分ける。
- 避けたこと: 茶系は number（琥珀）と warning（橙褐）に限定。赤と緑は明度差、warning は error より橙寄りで deutan 距離を確保。comment は無彩寄りの灰で function（protan）との距離を確保。ANSI bright は通常色より濃く、white と brightWhite は別値。
- Soft 警告: なし（17/17 通過）。
