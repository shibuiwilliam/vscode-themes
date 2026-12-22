# Hiyori Mikan Light

- コンセプト: みかんの橙。明るいクリーム（#FFF8E8）の面に、鮮烈な橙の色帯と藍の差し色。第 3 シリーズ（bright pop）、bordered。
- 色帯: statusBar = 明るい橙（#FF9500 + 近黒文字）、titleBar = 濃い橙（#CA4A04 + 白）、activityBar = 藍（#3A3FB8 + 白）。橙と藍の補色対比で派手さを出し、エディタ・サイドバー・タブ・パネルは明るいクリームのまま。
- 構文は藍（keyword・太字）、青緑（function）、緑（string）、紫（type）、マゼンタ（constant）、橙（number のみ）で散らす。橙は暗くすると茶色になるので構文では number と warning だけに絞り、鮮やかさは色帯と `accent.primary`（塗り面）で出す。リンク等の文字用は `accent.text` を藍に分離。
- コメントは冷たい青灰（#5E6188）で、warm な本文・punctuation（茶系）と色相で分離。
- error は桃寄りの赤、success は深い青緑にして、protan/deutan でも赤緑が潰れないよう明度・色相を離した。
- 想定場面: 昼間の明るい環境で、色で現在地（モード）を一目で把握したい作業。
- escape は橙赤（#A63A00）、tag は赤紫寄り（#B01E5A）、regex は青紫（#6B5A9E）で、function・string・茶系と離した。success/added は #006B4F（黒に見えない緑）。
- Soft 警告は 0 件（21/21）。overrides.json は `activityBar.inactiveForeground`（藍の帯上で #C9CBF0、非アクティブアイコンを読みやすく）だけ。
