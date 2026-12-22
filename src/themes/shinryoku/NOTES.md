# Hiyori Shinryoku Light（新緑）

- コンセプト: 雨上がりの新緑。エメラルド（H 160）の面と UI アクセントに、マゼンタ（keyword/secondary）と琥珀（property/escape/warning）の差し色。やや暗めの緑灰の面（dim、相対輝度 約 0.75）に、宝石のように深い高彩度色を載せる。
- 想定場面: 日中の屋内〜明るい窓際で、眩しさを抑えつつ鮮やかな色で構文を追いたいとき。
- 差別化: 緑系の既存テーマ（抹茶・若葉・青磁）に対し、青みの緑（H 150〜165）・暗めの面・flat・マゼンタの差し色。緑は type と UI のみ。string は青緑、function は藍、keyword はマゼンタ、number は朱橙、constant は紫、tag は紅、property は琥珀、escape は薔薇、attribute は藍緑、regex は黄緑寄りの深緑、decorator は青藍で散らした。
- 避けたこと: 構文を緑の濃淡だけにしない。error/success・diff added/removed は色相に加え明度差（赤を暗い紅、緑を明るめのエメラルド）で分け、CVD でも識別できるようにした。keyword は太字で冗長な手掛かりを足している。
- Soft 警告: なし（全通過）。accent.primary（塗り面）と accent.text（リンク等の文字用、やや暗い）を分離。茶系は number/property/warning（と diff.modified）に限定。
- overrides.json: secondary（マゼンタ）を UI にも出す（editorCursor.foreground, editorBracketMatch.border）。list の inactive/active 選択を段差が付くよう差し替え、panel.background を半段落として panel.border で区切る。
- accent.primary は #02764C（白文字 5.68:1）まで鮮やかにし、リンク等の文字用は accent.text #026644 に分離。
