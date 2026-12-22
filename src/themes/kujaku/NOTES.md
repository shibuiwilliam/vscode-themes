# Hiyori Kujaku Light

- コンセプト: 孔雀の羽の青緑とマゼンタの二色。明るいミント白の面（#EAFBF3）に、タイトルバー（青緑 #007C80）・アクティビティバー（孔雀青 #066788）・ステータスバー（紫寄りマゼンタ #9D1D9E）の色帯を載せる。pop / vivid / flat。
- 想定場面: 華やかで元気な見た目が欲しい日中の作業。面は明るく保ち、派手さは色帯と構文の色相の多さで出す。
- 割り当て: keyword=マゼンタ(太字)、function=青緑、type=藍、constant=青、string=深緑、number=橙、tag=赤薔薇、attribute/decorator=紫、regex=金オリーブ。青緑とマゼンタの濃淡だけにせず色相を散らした。error は赤橙（#D0202C）でマゼンタと混同しない。
- 避けたこと: 青磁(seiji)・氷青(hyoga)のような淡い青緑、桃紫(tsutsuji)のような甘さ。孔雀の青緑は緑寄り(H 185〜195)で、帯は白文字 4.5:1 を満たす最も鮮やかな青緑（sRGB の限界で C ≈ 0.09）。
- overrides.json: 選択・リスト選択・サジェスト選択・titleBar の非アクティブ文字のみ。共通写像だと accent.primary（紫寄りマゼンタ）の半透明になり、ミント／青緑の面で灰色く濁るため、淡い青緑（editor 選択 #C6EBE7）と淡い藤桃（list/suggest の選択 #EBC9EC、inactive #F0DCEF）の solid に差し替えた。titleBar.inactiveForeground は #D4EEEE（帯上の非アクティブ文字）。アクティビティバーは bands.activityBar（孔雀青）が担うので override しない。
- 差別化: neon・hanabi・ramune のマゼンタは薔薇寄りで string も同じ緑だが、kujaku は紫寄りマゼンタ（H≈328、keyword #A21A96）、string は青緑寄りの緑 #017044、面はミント白、帯は「青緑のタイトルバー × マゼンタのステータスバー」の対で、帯の配置と色相の組が異なる。
- Soft 警告は残していない（20/20 通過）。
- 帯の三色配置（上=青緑、左=孔雀青、下=紫寄りマゼンタ）は、neon・aurora・soda の帯の組み合わせ・配置と異なる。function=#00706C、string=#016B3A、escape=#006A88 は色相と明度で分け、tag #C0283C と decorator #A83A78 も離した。warning は #8A5A00（橙寄り）で regex #706000 と分離。
