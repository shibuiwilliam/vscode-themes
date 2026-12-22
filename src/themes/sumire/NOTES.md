# Hiyori Sumire Light（pop / flat）

- コンセプト: 菫（すみれ）の紫。薄紫白の面（#F8F2FF）に、鮮烈な紫のタイトルバー（#6E22C8）と深いアクティビティバー（#4A0E8C、ΔOK 0.125 で段差を付けた）、補色の黄緑のステータスバー（#9CD610、目の疲れを抑えて少し落ち着けた）の 3 色帯。
- 想定場面: 日中の作業で、華やかさと明るさを優先したい人。サイドバー・エディタ・パネルは明るいまま、帯だけが派手。
- 構文は紫の濃淡にせず、マゼンタ（keyword・太字）/ 緑（string）/ 青（number）/ 朱（function）/ 青緑（type, decorator）/ 紫（constant）/ 藍（tag）/ 金茶（attribute #8A5A00）/ 灰青（property）に散らした。紫系の既存テーマ（fuji, budo, tsutsuji, hanabi, ruri）との差は、flat の明るい面、H 300 前後の鮮烈な紫帯、黄緑の補色帯。
- 避けたこと: 茶色の乱立（暖色は function・attribute・warning のみ）、赤緑の明度差なしの組、diff modified を茶にすること（protan で added と同化するため青にした）、青の乱立（decorator は青緑、property は灰寄りに逃がした）。
- `overrides.json` は作らない（Remote の背景は共通基盤が帯色に合わせて自動で暗くする）。
- Soft 警告は 0 件。
