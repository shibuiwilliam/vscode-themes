# Hiyori Akane Light
- コンセプト: 温かい白（#FFF8F5）の地に、夕焼けの茜空のような芯のある赤を要所に効かせる。bordered クロームで面は近く、線で引き締める。
- 茜の使い所は accent.primary（フォーカス・ボタン・Remote・タブ上辺）と keyword（太字なし、少し深い茜 #A82430）に限定。残りの構文は藍（function）・深緑（string）・梅紫（type）・青緑（constant）・琥珀（number）・青紫（attribute）で散らした。
- 想定場面: 日中〜夕方の長時間作業。強い赤を少量だけ置いて視線の起点にしたい人向け。sakura（桃・flat・soft）、washi（生成り・flat）とは、はっきりした朱赤＋bordered で差別化。
- 避けたこと: status.error は茜と別の深い臙脂/赤紫（#7C1A4B）。diff の removed は朱寄りの明るめ赤、added は暗い深緑で明度差を確保。茶系は number/warning/decorator に抑え、attribute は青紫へ逃がした。bg1〜bg3 の彩度は bg0 の 1.5 倍以内。
- overrides.json（colors のみ）: 赤の意味の溢れを防ぐため、エディタ/ターミナルの選択を function 藍の薄色、word highlight を無彩暖グレー、リスト/メニュー/サジェストの選択を低濃度の茜（#BE241F 18%）にした。選択行が「エラー/削除行」に見えないようにするため。構文色の選択上 4:1 は check で確認済み。
- Soft 警告: なし（check 実測で Hard 98/98、Soft 16/16）。
