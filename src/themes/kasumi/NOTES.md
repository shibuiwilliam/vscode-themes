# Hiyori Kasumi Light

- コンセプト: 霞のような低彩度の灰（bg0 #F3F4F6）。アクセントは青みのスレート（#4A5A78）の 1 色だけで、UI（タブ上辺・フォーカス・Remote・ボタン）にのみ使う。コードは墨色の keyword（#363F48、bold）を軸に、構文の識別は明度の段（本文 12:1 > 構文 5.4〜9:1 > 記号 5.5:1 > コメント 約 4.9:1）と bold/italic（keyword bold、type・decorator・comment italic）で担う。
- 想定場面: 長時間のコーディング、色で主張せず静かに読み分けたい環境。hyoga/sorairo のようなティール系ではなく、ほぼ無彩色の墨＋灰。
- 構文の色相は 3 系統に限定（青灰: function/attribute/property、暖灰〜茶: number/constant/tag/escape/decorator、緑灰: string/regex）、type と keyword は無彩寄り。彩度 C は 0.06 以下。
- 物理的に難しい点: 彩度 C ≤ 0.06 で核の 8 役割を OKLab 0.05 / CVD 0.035 以上離すため、constant と type は暗め（L 0.40）に寄せ、明度差と色相の 3 系統で分けた。constant は本文（L 0.31）に近づくが、色味（暖茶）と距離で識別している。keyword は色相を捨てて bold に頼る。
- overrides.json（選択/ハイライト色のみ）: 現在行を bg3 35% に薄め、selection をスレート 15%、wordHighlight を黄土、diff 文字背景を added/removed 各 25%。
- status・diff・ANSI の赤/緑/黄は意味色なので従来の方針を維持。Soft 警告: なし（16/16）。
