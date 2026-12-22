# Hiyori Sumi Light（墨）
- コンセプト: 紙白（#FFFDF7）に濃墨（#1A1612、本文 17:1 超）。noon の純白・純黒・青赤の暖色版として、藍（keyword/primary）・朱（function/secondary）・深緑（string）・オリーブ金茶（number）・京紫（constant）など和の色相で構文を散らす。
- 想定場面: 明るい環境や長時間の読み書きで、文字の輪郭をはっきり出したいとき。罫線（border #7A6C5C、約 5.0:1）は濃く、bordered クロームで面より線で区切る。
- 色以外の手掛かり: keyword/type/tag/constant を bold、decorator/comment を italic。構文色はすべて 7:1 超（コメントは約 6.3:1）。property（青紫スレート）と type（青緑）は色相が近いため bold の type で冗長に区別。
- overrides.json の理由: 高コントラストでは選択・フォーカスを面の濃さだけに頼らないため、list の選択/フォーカスに藍の枠、editor 選択を藍 22%（非アクティブ 15%）に濃く、ボタンと単語ハイライトに墨/藍の枠を追加（共通写像にない枠系キーのみ）。
- 避けたこと: 純黒、青い function・紫 keyword といった定番割当て、茶系の乱立（茶は warning と escape のみ、number は黄緑寄りのオリーブ）。
- diff は added を深緑・removed を朱赤で明度差を付け、modified は藍青にして赤緑色覚でも分離。Soft 警告は 0 件。
