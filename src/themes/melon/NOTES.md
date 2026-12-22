# Hiyori Melon Light

- コンセプト: メロンの果肉の黄緑（H 126〜141）と果皮の青緑寄りの深緑。黄緑寄りの薄緑白の面（bg0 #F5FFE8）に、果肉色のステータスバー（#2E8014）と果皮色のアクティビティバー（#00704A）を対にした色帯。差し色にマゼンタのタイトルバー（#A81E78）・keyword、accent.secondary は果皮の黄橙（#8A5A00）。
- 想定場面: 明るい部屋で、気分を上げて書きたい日中の作業。bordered クロームで線による区切りをはっきりさせる。
- 他テーマとの軸の違い: wakaba（白地・黄みの強い単色の緑）とは、面が緑に色づき帯が 2 色（果肉＋果皮）でマゼンタが入る点。shinryoku（dim・emerald・flat）とは、明るい面・黄緑の帯・bordered。aurora（青緑〜紫）とは、主役が黄緑〜深緑で暖色とマゼンタが差し色。
- 避けたこと: 構文を緑の濃淡にしない（keyword=マゼンタ、string=藍、function=朱、number=紫、type=青緑、constant=青、attribute=金、escape=黄土）。緑は UI の帯・tag・added に集中。string は藍にして UI の緑と別系統にした。
- 茶・黄土系は escape・attribute・warning・secondary に限定。comment はオリーブ寄りの灰緑で、keyword との deutan 距離を確保。diff added（深緑）/removed（赤）は protan 距離のため明度差を大きく取った。Soft 警告は 0 件。
- overrides.json: アクティビティバーの非アクティブアイコンを帯上 4.5:1 前後（#D0E8DB, 4.76:1）に。共通写像の mix(fg,bg,0.35) では 3.55:1 のため。
