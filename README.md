# Hiyori 日和

**明るい配色に特化した、多彩な VS Code ライトテーマ集。** Bright, readable light color themes for VS Code — 30 flavors in two series, one principle: *readability first*.

- 「明るい」の中に多様性を: 背景の色温度、アクセント色相、彩度、コントラスト強度、UI の質感（フラット / 罫線）を軸に、**第 1 シリーズ「bright」20 テーマ**（明るい面）と、**第 2 シリーズ「dim vivid」10 テーマ**（背景をやや暗くし、宝石のように深く鮮やかな色を載せたライトテーマ。表の「やや暗め」）を用意しました。
- **見やすさを数値で担保**: すべてのテーマが、本文 7:1 以上、構文色 4.5:1 以上（現在行ハイライト上でも）、UI テキスト 4.5:1 以上などの基準を機械検査で通過しています。さらに色覚シミュレーション（1 型・2 型）で、構文色・status・diff・ANSI が識別できることを確認しています。
- 赤と緑だけに頼らない: diff やエラーは明度差・記号・波線などの冗長な手掛かりを併用します。
- すべてのテーマは小さなパレット（JSON）から生成しています。VS Code のテーマ JSON は手書きしていません。

## インストール

現時点の配布は **GitHub Releases の `.vsix`** です。

1. [Releases](https://github.com/shibuiwilliam/vscode-themes/releases) から `hiyori-themes-<version>.vsix` をダウンロード
2. VS Code で `Extensions: Install from VSIX...` を実行（またはコマンドラインで `code --install-extension hiyori-themes-<version>.vsix`）
3. `Preferences: Color Theme`（`Cmd/Ctrl+K Cmd/Ctrl+T`）で `Hiyori ...` を選択

## テーマ一覧

<!-- themes:start -->

![palettes](previews/palettes.png)

| テーマ | コンセプト | 温度 / 彩度 / コントラスト / クローム | プレビュー |
|---|---|---|---|
| **Aizome Light**<br/>`aizome` | 藍染の布のような青灰の面（bg0 #DAE2F1、相対輝度 約 0.76、dim 第 2 シリーズ）に、深い藍（function・UI アクセント）を主役、朱（keyword・… | やや暗め / 寒色 / 鮮やか / 標準 / フラット | [UI](previews/aizome-ui.png) · [Code](previews/aizome-code1.png) |
| **Akane Light**<br/>`akane` | 温かい白（#FFF8F5）の地に、夕焼けの茜空のような芯のある赤を要所に効かせる | 暖色 / 標準 / 標準 / 罫線 | [UI](previews/akane-ui.png) · [Code](previews/akane-code1.png) |
| **Aurora Light**<br/>`aurora` | 緑から紫へ流れる極光 | 派手(pop) / 色味付き / 鮮やか / 標準 / 罫線 | [UI](previews/aurora-ui.png) · [Code](previews/aurora-code1.png) |
| **Budo Light**<br/>`budo` | 熟した葡萄 | やや暗め / 色味付き / 鮮やか / 標準 / 罫線 | [UI](previews/budo-ui.png) · [Code](previews/budo-code1.png) |
| **Dune Light**<br/>`dune` | 乾いた砂色の地（#F5EFE6、赤みのある砂）にテラコッタと灰緑 | 暖色 / 控えめ / ソフト / フラット | [UI](previews/dune-ui.png) · [Code](previews/dune-code1.png) |
| **Fuji Light**<br/>`fuji` | 藤色がかった白（#F8F5FD）に紫のアクセント | 色味付き / 標準 / ソフト / フラット | [UI](previews/fuji-ui.png) · [Code](previews/fuji-code1.png) |
| **Hanabi Light**<br/>`hanabi` | 夜空の余韻のような淡い青灰紫の面（bg0 `#E5E5F2`、相対輝度 約 0.79）に、マゼンタ・シアン・金の花火が宝石のように深く弾ける | やや暗め / ニュートラル / 鮮やか / 標準 / フラット | [UI](previews/hanabi-ui.png) · [Code](previews/hanabi-code1.png) |
| **Himawari Light**<br/>`himawari` | 向日葵の黄と濃紺 | 派手(pop) / 色味付き / 鮮やか / 標準 / 罫線 | [UI](previews/himawari-ui.png) · [Code](previews/himawari-code1.png) |
| **Hyoga Light**<br/>`hyoga` | 氷河のような青白い背景（#E9FBFB）と、青緑〜シアン寄りの低彩度な骨格色 | 寒色 / 控えめ / 標準 / フラット | [UI](previews/hyoga-ui.png) · [Code](previews/hyoga-code1.png) |
| **Ichigo Light**<br/>`ichigo` | 苺の赤とヘタの緑 | 派手(pop) / 色味付き / 鮮やか / 標準 / フラット | [UI](previews/ichigo-ui.png) · [Code](previews/ichigo-code1.png) |
| **Ishi Light**<br/>`ishi` | 無彩色（C ≤ 0.01）の石灰色の面（bg0 `#E6E8EB`、相対輝度 0.80）に、虹色（赤・橙・金・緑・青緑・青・藍・紫・マゼンタ）の宝石色を役割ごとに割り当てた d… | やや暗め / ニュートラル / 鮮やか / 標準 / 罫線 | [UI](previews/ishi-ui.png) · [Code](previews/ishi-code1.png) |
| **Kaede Light**<br/>`kaede` | 夕暮れの紅葉（楓） | やや暗め / 暖色 / 鮮やか / 標準 / フラット | [UI](previews/kaede-ui.png) · [Code](previews/kaede-code1.png) |
| **Kasumi Light**<br/>`kasumi` | 霞のような低彩度の灰（bg0 #F3F4F6） | ニュートラル / 控えめ / ソフト / 罫線 | [UI](previews/kasumi-ui.png) · [Code](previews/kasumi-code1.png) |
| **Kingyo Light**<br/>`kingyo` | 金魚の朱赤を主役に、水槽の青緑を差し色にした pop テーマ | 派手(pop) / 暖色 / 鮮やか / 標準 / フラット | [UI](previews/kingyo-ui.png) · [Code](previews/kingyo-code1.png) |
| **Kinmokusei Light**<br/>`kinmokusei` | 金木犀の香る秋 | やや暗め / 色味付き / 鮮やか / 標準 / 罫線 | [UI](previews/kinmokusei-ui.png) · [Code](previews/kinmokusei-code1.png) |
| **Kohaku Light**<br/>`kohaku` | 蜂蜜色（#FAEED2、橙黄寄り）の地に琥珀と焦げ茶 | 暖色 / 標準 / 標準 / 罫線 | [UI](previews/kohaku-ui.png) · [Code](previews/kohaku-code1.png) |
| **Kujaku Light**<br/>`kujaku` | 孔雀の羽の青緑とマゼンタの二色 | 派手(pop) / 色味付き / 鮮やか / 標準 / フラット | [UI](previews/kujaku-ui.png) · [Code](previews/kujaku-code1.png) |
| **Kuri Light**<br/>`kuri` | 栗の渋皮色 | やや暗め / 暖色 / 鮮やか / 標準 / 罫線 | [UI](previews/kuri-ui.png) · [Code](previews/kuri-code1.png) |
| **Matcha Light**<br/>`matcha` | 抹茶そのものの淡い黄緑の背景（bg0 #F0F7E1、L 0.965 / C 0.030 / H 121）に深緑 | 色味付き / 控えめ / 標準 / フラット | [UI](previews/matcha-ui.png) · [Code](previews/matcha-code1.png) |
| **Melon Light**<br/>`melon` | メロンの果肉の黄緑（H 126〜141）と果皮の青緑寄りの深緑 | 派手(pop) / 色味付き / 鮮やか / 標準 / 罫線 | [UI](previews/melon-ui.png) · [Code](previews/melon-code1.png) |
| **Mikan Light**<br/>`mikan` | みかんの橙 | 派手(pop) / 暖色 / 鮮やか / 標準 / 罫線 | [UI](previews/mikan-ui.png) · [Code](previews/mikan-code1.png) |
| **Neon Light**<br/>`neon` | ホットピンクとシアンのネオン | 派手(pop) / ニュートラル / 鮮やか / 標準 / フラット | [UI](previews/neon-ui.png) · [Code](previews/neon-code1.png) |
| **Noon Light**<br/>`noon` | 正午の日差しのように明快な高コントラスト | ニュートラル / 鮮やか / 高コントラスト / 罫線 | [UI](previews/noon-ui.png) · [Code](previews/noon-code1.png) |
| **Ramune Light**<br/>`ramune` | ラムネ瓶のガラスの水色・青と、駄菓子の桃・黄緑・橙 | ニュートラル / 鮮やか / 標準 / フラット | [UI](previews/ramune-ui.png) · [Code](previews/ramune-code1.png) |
| **Ruri Light**<br/>`ruri` | 青紫寄りの白（bg0 #F0F3FF・H275）に、瑠璃（ラピスラズリ）の青紫〜群青（H243〜310）だけで構文を塗り分ける統一感重視のテーマ | 寒色 / 鮮やか / 標準 / フラット | [UI](previews/ruri-ui.png) · [Code](previews/ruri-code1.png) |
| **Sakura Light**<br/>`sakura` | 淡い桜色の背景（OKLCH C≈0.011 の低彩度ピンク）に、薔薇（accent/type）と梅紫（keyword/secondary）を載せた、やわらかく華やかなソフトコン… | 色味付き / 標準 / ソフト / フラット | [UI](previews/sakura-ui.png) · [Code](previews/sakura-code1.png) |
| **Sango Light**<br/>`sango` | 橙寄りの桃白（#FFF4EA、H≈65）の上に、UI は澄んだ青緑（accent.primary #057176：タブ上辺・ボタン・Remote・focus・リンク・バッジ）、… | 色味付き / 標準 / 標準 / フラット | [UI](previews/sango-ui.png) · [Code](previews/sango-code1.png) |
| **Seiji Light**<br/>`seiji` | 青磁（せいじ）色の淡い背景（bg0 #EFF9F3、面の色相 H≈161、C≈0.013〜0.019）に、緑寄りの翡翠〜青緑の透明感 | 色味付き / 控えめ / 標準 / 罫線 | [UI](previews/seiji-ui.png) · [Code](previews/seiji-code1.png) |
| **Shinryoku Light**<br/>`shinryoku` | 雨上がりの新緑 | やや暗め / 色味付き / 鮮やか / 標準 / フラット | [UI](previews/shinryoku-ui.png) · [Code](previews/shinryoku-code1.png) |
| **Snow Light**<br/>`snow` | 無彩色寄りの清潔な白（bg0 #FBFCFE）に青のアクセント | ニュートラル / 標準 / 標準 / 罫線 | [UI](previews/snow-ui.png) · [Code](previews/snow-code1.png) |
| **Soda Light**<br/>`soda` | はじけるソーダの青 | 派手(pop) / 寒色 / 鮮やか / 標準 / 罫線 | [UI](previews/soda-ui.png) · [Code](previews/soda-code1.png) |
| **Sorairo Light**<br/>`sorairo` | 薄い空色の背景（#F2F8FD）に澄んだ青緑 | 寒色 / 標準 / 標準 / 罫線 | [UI](previews/sorairo-ui.png) · [Code](previews/sorairo-code1.png) |
| **Sumi Light**<br/>`sumi` | 紙白（#FFFDF7）に濃墨（#1A1612、本文 17:1 超） | 暖色 / 鮮やか / 高コントラスト / 罫線 | [UI](previews/sumi-ui.png) · [Code](previews/sumi-code1.png) |
| **Sumire Light**<br/>`sumire` | 菫（すみれ）の紫 | 派手(pop) / 色味付き / 鮮やか / 標準 / フラット | [UI](previews/sumire-ui.png) · [Code](previews/sumire-code1.png) |
| **Tsubaki Light**<br/>`tsubaki` | 椿の深紅 | やや暗め / 色味付き / 鮮やか / 標準 / フラット | [UI](previews/tsubaki-ui.png) · [Code](previews/tsubaki-code1.png) |
| **Tsutsuji Light**<br/>`tsutsuji` | 桃紫の地（bg0 #FCF3FF、H≈318・C 0.026）に、躑躅の鮮烈なマゼンタ（OKLCH H 345〜350）を keyword とアクセント（primary/リンク… | 色味付き / 鮮やか / 標準 / 罫線 | [UI](previews/tsutsuji-ui.png) · [Code](previews/tsutsuji-code1.png) |
| **Umi Light**<br/>`umi` | 浅い海 | やや暗め / 色味付き / 鮮やか / 標準 / 罫線 | [UI](previews/umi-ui.png) · [Code](previews/umi-code1.png) |
| **Wakaba Light**<br/>`wakaba` | ほぼ白（わずかに緑を含む）の地に、黄みの強い瑞々しい若葉色（H≈138）を差した、初夏の木漏れ日のように爽やかなテーマ | ニュートラル / 鮮やか / 標準 / 罫線 | [UI](previews/wakaba-ui.png) · [Code](previews/wakaba-code1.png) |
| **Washi Light**<br/>`washi` | 生成りの和紙に墨と藍 | 暖色 / 控えめ / 標準 / フラット | [UI](previews/washi-ui.png) · [Code](previews/washi-code1.png) |
| **Yuzu Light**<br/>`yuzu` | 柚子の黄（bg0 #FDF7DC（軽い柚子黄）、bg1 #F5EDCB・bg2 #F0E7C0・bg3 #E7DDB5 は低彩度の黄（C 0.042〜0.054）で面を分ける）… | 色味付き / 鮮やか / 標準 / フラット | [UI](previews/yuzu-ui.png) · [Code](previews/yuzu-code1.png) |

<!-- themes:end -->

> プレビュー画像は、実際の TextMate 文法で着色した静的レンダリングです（`npm run preview`）。実機の VS Code とは細部が異なる場合があります。

## 設計

- 設計原則・品質基準・開発ワークフローは [CLAUDE.md](./CLAUDE.md)、計画と進捗は [PLAN.md](./PLAN.md) にあります。
- 各テーマのコンセプトと設計メモは `src/themes/<slug>/NOTES.md`。
- 品質検査の中身（Hard/Soft）は [CLAUDE.md §5](./CLAUDE.md) を参照。

## 開発

```bash
npm install
npm run build              # src/themes/*/palette.json → themes/*.json と package.json を生成
npm run check              # コントラスト・識別性・色覚シミュレーション検査
npm run preview            # previews/ に静的プレビューを生成（要 Google Chrome）
npm test                   # 基盤のテスト + 全テーマの Hard 検査
npm run package            # .vsix を作成
```

テーマを追加するには `src/themes/<slug>/palette.json` と `NOTES.md` を作り、`npm run build && npm run check` が通ることを確認します（[docs/agents/creator.md](docs/agents/creator.md) に制作の手引きがあります）。

## ライセンス

[Apache License 2.0](./LICENSE)
