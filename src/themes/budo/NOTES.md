# Hiyori Budo Light（葡萄）

- コンセプト: 熟した葡萄。やや暗めのライラック地（bg0 #E7DEEE、相対輝度 0.75）に、宝石のように深く鮮やかな色を載せる第 2 シリーズ（dim vivid）。UI は鮮やかな紫（H 300）、差し色にライム寄りの深緑（string）と焼橙（number・secondary）。
- 想定場面: 蛍光灯下や日中の作業で、純白の眩しさを避けつつ、色の違いでコードを素早く追いたいとき。
- 構文は紫の濃淡にせず、keyword=紫（太字）/ function=青 / string=ライム寄りオリーブ緑（#315D02） / type=青緑 / number=朱寄りの橙（#A23102） / constant=濃い桃紫 / tag=赤紫（#A30166） / attribute=鋼青 / regex=赤紫 / escape=薔薇 / decorator=青（#3552BC） / property=濃い藍緑に散らした。隣接ロールは protan/deutan でも距離を確保。
- 避けたこと: 茶・黄土の乱立（warning と ANSI yellow のみ黄土系）、赤緑を色相だけで分けること（diff added/removed と ANSI は明度差も付与。modified は青で added との CVD 混同を回避）、面の彩度が構文色を食うこと（bg1〜bg3 は C 0.028〜0.034）。
- accent.text は primary より一段深い紫（リンク・一致文字を 4.5:1 以上に）。primary はボタン白文字 4.5:1 を満たす。
- Soft 警告は全て解消済み。overrides.json は wordHighlight を紫の透過に、findMatchBorder を secondary 橙（#9F5102）にするためだけに使用（共通写像は secondary を wordHighlight に使うが、紫面では橙が濁るため。橙を UI に見せる意図）。
