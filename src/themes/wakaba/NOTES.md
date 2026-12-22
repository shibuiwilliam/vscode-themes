# Hiyori Wakaba Light

- コンセプト: ほぼ白（わずかに緑を含む）の地に、黄みの強い瑞々しい若葉色（H≈138）を差した、初夏の木漏れ日のように爽やかなテーマ。vivid / standard / bordered。
- 想定場面: 日中の明るい環境での長時間コーディング。bg0 は極小彩度の白、bg1〜bg3 と border は黄緑寄り（H≈135、C≈0.018 前後）で透明感のある若葉の面にした（bg0 の 1.5 倍ルールは意図的に緩和。濁らないよう明度で階層を作る）。
- 割り当て: 若葉色は UI アクセントと function のみ。keyword は藍（太字）、type は青、string は深い青緑、number は赤紫、tag はローズ、regex は深緑、escape は紫、decorator は桃、property はスレート青。緑の string/UI の重複は避けた。
- 茶系は constant（赤橙の焦茶）と attribute/warning（琥珀）の 2 系統に整理。attribute は function と deutan で近づかないよう暗めの琥珀にした。
- 避けたこと: 紫 keyword + 青 function + 緑 string の定番配置、赤緑を色相だけで分けること（error/success、diff、ANSI は明度差と CVD 距離を確認）。
- Soft 警告: 全て解消済み（残なし）。vivid の彩度上限と現在行上 4.5:1 の制約で、鮮やかな緑は暗め（L≈0.50）。
