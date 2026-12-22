# Hiyori Seiji Light（青磁）
- コンセプト: 青磁（せいじ）色の淡い背景（bg0 #EFF9F3、面の色相 H≈161、C≈0.013〜0.019）に、緑寄りの翡翠〜青緑の透明感。bg1〜bg3 の彩度は bg0 の 1.5 倍以内に抑え、青磁は「濃い面」ではなく「うっすら潤う空気」として使う。
- 想定場面: 静かな環境での長時間の執筆・コードリーディング。bordered クロームで面差を線で補い、眩しさを抑える。
- 色の割り当て: UI アクセントは翡翠の緑寄り（primary #0E6B52）。function は青緑（H≈190）、type は翡翠の濃い緑で、青磁色を頻出ロールに出す。keyword は墨青（太字）、number は藍、string は琥珀、constant は朱、tag は柿、attribute は菫、decorator は梅。暖色の差し色で構文を青緑の濃淡だけにしない。comment は苔色寄りのグレーにして、function との色覚シミュレーション上の距離を確保。
- 差別化: hyoga（シアン）より緑寄り、matcha（黄緑・小豆系 keyword）とは keyword を墨青にして流儀を分けた。
- 避けたこと: 赤緑を色相だけで分けること（success/added は暗い緑、error/removed は明るめの赤）、茶系の乱立。
- Soft 警告: なし（16/16 通過）。ANSI の bright は通常色から ≥0.03 離した。
