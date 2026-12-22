# Hiyori Aizome Light（藍染）

- コンセプト: 藍染の布のような青灰の面（bg0 #DAE2F1、相対輝度 約 0.76、dim 第 2 シリーズ）に、深い藍（function・UI アクセント）を主役、朱（keyword・secondary）と山吹（number・warning）を差し色にする。flat クローム。
- 想定場面: 日中の明るい室内で、眩しさを抑えつつ宝石のように深く鮮やかな色で読みたいとき。
- 避けたこと: 藍の濃淡だけで構文を塗り分けること（朱・山吹・深緑・紫・青緑・菫・薔薇で色相を散らした）。青紫（ruri）に寄せないよう H 262 前後の群青〜紺に留めた。keyword は太字で冗長な手掛かりを足している。
- 赤緑の diff は明度差（added 暗い緑 / removed やや明るい赤）で分けている。
- Soft 警告は残していない（17/17）。overrides.json は不使用。
- 再調整: keyword は暗めの朱（#891901）。現在行上 4.5:1 と keyword/number の deutan 距離（Soft）の両立のため、#9C2304 までは明るくできない。number/warning の山吹は現在行上 4.5:1 の制約で泥色寄りになる。escape を橙（#813D02）にして暖色の差し色を増やした。statusBar（bg2）は Hard の面輝度 0.55 を守るため濃くしていない。
- overrides.json: `editorCursor.foreground` だけを朱 #AF2F09 にした（朱の差し色を UI に細い線として出すため。構文色は palette で決めている）。type は青、attribute は青緑、decorator は菫に振り直し、type と string/decorator が同系に見えないようにした。
