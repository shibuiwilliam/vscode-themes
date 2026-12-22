# Hiyori Kingyo Light

- コンセプト: 金魚の朱赤を主役に、水槽の青緑を差し色にした pop テーマ。夏祭りの金魚すくいのような元気で華やかな配色。面は桃クリーム（#FFF6EE、flat）で明るく、ステータスバー・アクティビティバーを朱赤、タイトルバーを水槽の青緑の色帯にして派手さを出す。
- 想定場面: 日中の明るい環境で、気分を上げて書きたいとき。色帯で現在地（ファイル/状態）が一目で分かる。
- 朱赤は帯・UI アクセント・keyword（太字）に絞り、残りは青緑（function/regex/property）・藍（type）・紫（decorator）・マゼンタ（number）・緑（string）・青（tag）・金茶（constant）・暗いオリーブ（attribute）に散らした。
- 避けたこと: error（臙脂寄りの赤紫 #9F0042）と朱赤の混同（色相と明度を離した）、茶系の乱立（constant と warning の 2 つに限定。attribute は暗いオリーブにして constant と CVD 下でも離した）、赤緑の diff を色相だけで分けること（added は暗い緑、removed は明るめの赤）。
- Soft 警告: 全通過（残した警告なし）。overrides.json は不要。
- 色帯: ステータスバー #D5351B、アクティビティバー #A72216（一段濃くして赤の総量を分散）、タイトルバー #086E8A（青緑、白 5.8:1）。brightWhite は white より濃い設計（ANSI の white 系は背景に対し 3:1 の下限を保つため）。
