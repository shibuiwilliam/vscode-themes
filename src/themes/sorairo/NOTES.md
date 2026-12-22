# Hiyori Sorairo Light（空色）
- コンセプト: 薄い空色の背景（#F2F8FD）に澄んだ青緑。晴れた朝の空気感。cool / standard / bordered。
- 想定場面: 明るい部屋での日中作業。青みのある面と、線で区切る UI で爽やかさと見通しを両立する。
- 役割割り当て: 寒色背景なので定番を外し、keyword=群青(bold)、string=青緑、function=橙（温色）、number=珊瑚薔薇、type=プラム、constant=オリーブ、tag=濃い紫、regex=青藤、attribute=空青。青一色の単調さを避ける。
- 避けたこと: 紫 keyword・青 function・緑 string の定番配色、茶色の乱立（茶系は warning のみ。function は橙に寄せた）、赤緑を色相だけで分けること（error/removed は濃く、success/added は明るめ）。string と type を同じ緑系にしない。
- Soft 警告: なし（全通過）。string/comment/number の CVD 距離は、string をやや緑寄りの青緑にして確保した。function/constant は protan 下で明度と色相の両方で離した。
