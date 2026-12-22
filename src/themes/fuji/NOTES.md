# Hiyori Fuji Light（藤）
- コンセプト: 藤色がかった白（#F8F5FD）に紫のアクセント。夕暮れ前のような上品で静かな明るさ。本文は約 9.6:1 の soft コントラスト。
- 想定場面: 夕方〜夜前の長時間作業、ドキュメント・設計メモ・TypeScript/Python の読み書き。
- 紫は面とアクセント（primary/decorator/type の濃紺紫）に限定し、構文は紫の濃淡で塗り分けない。keyword=深い青緑、function=臙脂、string=黄金オリーブ、number=青、constant=橙寄りの赤茶、tag=紫寄りの葡萄赤、escape=翡翠、attribute=藍。
- 避けたこと: 紫 keyword / 青 function / 緑 string / 橙 number の定番割り当て。茶系の乱立（string と constant の 2 役割に限定し、明度差で分離）。
- CVD 対策: 近い暗色同士（type/constant/function/keyword）は明度と色相の両方で離した。Soft 警告は 0 件。
- 修正 1 往復目: 臙脂系 3 色(function/constant/tag)を色相で分離、regex/escape/property を再配置して OKLab 距離 0.05 以上を確保。diff の緑/赤は CVD(deutan/protan)の距離を優先し、明度差は控えめ（基盤側の text border で補完）。string は constant との deutan 距離を保つため #766202 を維持。
