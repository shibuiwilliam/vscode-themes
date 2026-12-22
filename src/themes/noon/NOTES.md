# Hiyori Noon Light

- コンセプト: 正午の日差しのように明快な高コントラスト。純白の地に、ほぼ黒の本文（fg0 `#050508`）。青と赤を強いアクセントに、構文色は全て白背景比 7:1 以上（コメントも 6.4:1）。
- 想定場面: 明るい屋外・低品質ディスプレイ・長時間の精読、アクセシビリティ重視の利用者。
- 意図的な例外: `noon` のみ純白 bg0（`#FFFFFF`）と純黒に近い fg0 を許可。眩しさより明瞭さを優先する割り切り（CLAUDE.md §2-4）。
- 色以外の手掛かり: keyword/type/tag は bold、decorator/comment は italic。罫線は白比 3:1 以上の濃いグレー、bordered クローム。
- 避けたこと: 赤緑を色相だけで分けない（added は青緑で暗く、removed は赤。modified は青）、茶系は constant/attribute/warning 以外に広げない、keyword と constant は深さ（L）を変えて deutan でも区別。
- Soft 警告: なし（36/36 通過）。
- overrides.json（高コントラスト限定で許可）: 選択を面の濃さ（青 ≈ 30%、非アクティブ ≈ 15%）に加え 1px の枠（list.focusOutline 等）でも示す／secondary ボタンに枠線と濃い塗り／wordHighlight を中立グレー（error の赤と紛らわしいため）／インデントガイドを弱める。
- 改訂: keyword を茶寄りの暗赤 #721A00 にして error・invalid と分離、invalid は #A8002E、regex は青 #035B88（茶系は constant/attribute/warning の 3 役割に）、property を紺 #2E2F6B、type を #024B59。
