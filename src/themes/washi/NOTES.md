# Hiyori Washi Light

- コンセプト: 生成りの和紙に墨と藍。背景は黄みの温かい白（#FAF6EE）、本文は純黒ではなく墨色（#2D251C、約 14:1）。面の差は flat で、bg0〜bg3 の明度段差だけで分ける。
- 配色の流儀: 藍（keyword・accent.primary）を骨格に、朱（regex・escape・accent.secondary）と橙（number）を差し色にする。function は浅葱、string は苔の緑、type は紫根、tag は紅梅寄り、decorator は藤、constant は暗い橙褐色ではなく深い萌黄（オリーブ）、attribute は青磁（深い緑青）、property は灰青。茶系の混雑を避けるため、色相を散らし明度差（constant は暗め、number は明るめ）で分けた。
- 想定場面: 日中〜夕方の長時間コーディング、ドキュメント執筆。眩しさを抑え、彩度は muted（OKLCH C ≤ 0.14）。
- 避けたこと: 純白・純黒、赤/橙/緑だけでの意味分け（error は暗い葡萄色寄りの赤、warning は黄土、added/success は青み寄りの緑で明度差を付けた）、既存人気テーマの配色の流用。comment は現在行・選択範囲の上でも 4:1 を確保するため暗めの墨茶。
- Soft 警告: 残していない（全項目クリア）。
