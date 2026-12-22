# Hiyori Aurora Light

- コンセプト: 緑から紫へ流れる極光。面は白に近い淡い青緑白（#F4FFFB）で透明感を出し、タイトルバー（発光する緑 #19C98A・暗い文字）→アクティビティバー（青 #085F96）→ステータスバー（紫 #6B36D2）の 3 色帯がグラデーションのように並ぶ。pop / bordered。
- 想定場面: 明るい部屋での長時間作業。帯で場所（上・左・下）を即座に把握したい人向け。
- 避けたこと: 構文を緑と紫の濃淡だけにすること、青系・青緑系の積み重ね。keyword は紫＋bold、string は鮮やかな青、type は一段暗い青、property は青緑スレート、operator は灰紫、function は緑、escape はターコイズ、number は橙、attribute は暗い金、regex は黄緑、constant は薔薇、tag はマゼンタ、decorator は藍（italic）。暖色は number と attribute に絞った。
- 面の彩度は低く保ち（bg0 C≈0.013）、色は帯とアクセントに集中させた。accent.primary は紫帯と同色、文字用は accent.text で分離。
- overrides.json: activityBar.inactiveForeground を #C9DFF0 に（青帯上の非アクティブアイコンを読みやすく。共通写像は帯 fg との混色で少し沈むため）。
- number と attribute は protan で近づきやすいため、attribute を暗くして明度差で分けた。function と constant は deutan 対策で constant を暗めの薔薇にした。
- Soft 警告: なし（21/21）。
