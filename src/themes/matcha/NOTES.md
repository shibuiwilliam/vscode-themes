# Hiyori Matcha Light

- コンセプト: 抹茶そのものの淡い黄緑の背景（bg0 #F0F7E1、L 0.965 / C 0.030 / H 121）に深緑。茶室のような静けさと、目に優しい自然色。flat クロームで面の濃淡だけで階層を作る。
- 想定場面: 長時間の執筆・コーディング、自然光の下での作業。
- 配色の流儀: 緑は UI（accent）と function に使い、keyword は赤紫寄りの小豆、string は青緑寄りの藍、number は赤橙、type は青紫、tag は群青、constant は青緑と、定番の割り当て（緑 string・青 function・紫 keyword）から外した。補色側の赤系を keyword に置いて緑一色の単調さを避け、keyword は bold で冗長な手掛かりを足した。keyword は error/invalid（純赤寄り）と色相を離してある。
- 避けたこと: 純白・純黒、ネオン、茶系の乱立（attribute と warning/modified のオリーブ〜琥珀のみ）、明度差なしの赤緑（error は暗め・success は明るめ、ANSI red は明るめ・green は暗め）。
- 残した制約: attribute（オリーブ）と number（赤橙）は deutan で ΔOK 0.016 と近い。attribute を明るくすると現在行上の 4.5:1 を割るため、色相差（protan 0.069）と bg との明度で許容。Soft 警告は 15/15 通過。
