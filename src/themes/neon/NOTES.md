# Hiyori Neon Light

- コンセプト: ホットピンクとシアンのネオン。青白（#F6F9FF、H≈266）の冷たい面に、蛍光色の対比で見せるサイバーポップ。
- 派手さは色帯で出す: titleBar をホットピンク（H≈5、C 0.22）、statusBar を深いシアン、activityBar を濃い藍紫（いずれも白文字 5:1 以上）。`accent.primary` はタイトルバーと同系のピンク。
- 構文は「暗めの高彩度」に抑え（現在行上 4.5:1）、ホットピンク（keyword、太字）・青（function）・藍紫（type）・紫（constant）・緑（string）・橙赤（tag）・琥珀（number）・黄緑（regex）・シアン（escape）と色相を散らした。シアンは色帯と accent.secondary、escape に集める。
- 想定場面: 昼間のコーディング、デモ・配信で映えさせたいとき。
- 避けたこと: ピンクとシアンだけの二色化、error と帯のピンクの混同（error は暗い臙脂 #861118、明度で分離）、ネオン色をそのまま構文に使うこと（濁り・低コントラスト）。
- コメントは CVD での keyword/function との距離を確保するため、紫灰ではなく暖かい褐灰（#78614F）にした。
- Soft 警告は 0 件。`overrides.json` は不要だった。
- 仕上げ: property をシアン（#03697B）、escape を紫マゼンタ（#7D2E94）にして構文にもシアンを配置。tag を赤寄り（#B00727）にして number（琥珀）と分離。
- `overrides.json`: 非フォーカス時のタイトルバー（`titleBar.inactive*`、`commandCenter.inactiveForeground`）だけ、淡いピンク地＋濃い臙脂文字（5C0F37 on F0A8C8）にして、ウィンドウが非アクティブなときにホットピンクの主張を抑える。共通写像は帯の bg をそのまま使うための上書き（CLAUDE.md の許容用途 (d)）。
