# Hiyori Hyoga Light（氷河）
- コンセプト: 氷河のような青白い背景（#E9FBFB）と、青緑〜シアン寄りの低彩度な骨格色。クールで静かな、澄んだ冷気。
- 想定場面: 日中〜夕方の長時間コーディング、静かな集中作業。flat クロームで、氷のような青白い面の重なりを楽しみたい人向け。
- 割り当ての工夫: シアンは function ではなく keyword（シアン寄りのティール #00646B＋太字）。function は青紫、type は紺、string は海緑、regex は青（紫を減らすため）。寒色で骨格を作り、number（珊瑚）・tag（薔薇）・constant（赤紫）・decorator（ワイン薔薇）・escape（琥珀）にだけ暖色寄りの色を置く。
- 避けたこと: 紫 keyword／青 function／緑 string／橙 number の定番割り当て、茶系の乱立（茶は escape と warning のみ）、sorairo（空色）との重複を避けるため青ではなく青緑寄りを主軸にした。
- Soft 警告: なし（全通過）。property は青寄り（#4A6590）、attribute はオリーブ（#5E6B10）で隣接ロールと分離。ANSI white/brightWhite と red/brightRed は別値。comment は青灰寄り（#546A78）にして string/property/keyword と分離。operator と punctuation は同色（#3C4B4E）に統一し comment より暗くした。constant は色覚シミュレーション下で keyword/comment/type と近づきやすく、色相 320・L 0.49 に落ち着いた。
- 差別化: seiji（青磁・緑寄り）や sorairo/kasumi との差別化のため flat に変更。背景色相を H≈194（青緑寄り）の冷たい氷白。sorairo の空色と並べても兄弟に見えないよう色相をずらしたに寄せ、bg1〜bg3 の面差で階層を作る。regex/escape は bg3 を深くした分だけ現在行上で読めるよう少し濃くした。
