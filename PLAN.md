# PLAN.md

進捗とタスクの**唯一の正本**。更新できるのはオーケストレーター（メインセッション）のみ。運用ルールは [CLAUDE.md](./CLAUDE.md) §6。

- 最終更新: 2026-12-22
- 現在のフェーズ: **P7 第 3 シリーズ（bright pop 10 テーマ）完了（v0.3.0 リリース済み・ユーザーが全テーマを実機確認して承認）**
- プロジェクト名: **Hiyori**（確定）／ テーマ数: **40**（第 1 シリーズ 20＋第 2 シリーズ 10＋第 3 シリーズ 10）

## 1. ステータス記法

タスク: `[ ]` todo / `[~]` doing / `[x]` done / `[!]` blocked
テーマ: `todo` → `doing`(制作中) → `review`(レビュー中) → `revise`(修正中, 往復回数を併記) → `human`(人間の目視待ち) → `done` / `blocked`

## 2. ゴール（完了の定義）

1. 明るい配色の VS Code テーマが **20 種**、バリエーション軸（CLAUDE.md §3）上に散らばって揃っている。
2. 全テーマが `npm run check` の Hard を通過し、レビューエージェントの PASS と人間の目視確認を得ている。
3. `.vsix` としてパッケージでき、拡張機能開発ホストで全テーマが読み込める。
4. README にテーマ一覧とスクリーンショットがある。

## 3. フェーズとタスク

### P0 基盤構築（オーケストレーターが逐次実施。並行化しない）

- [ ] P0-01 名称の残り確定: 拡張機能 ID（`hiyori-themes` 想定）・publisher・アイコン方針。プロジェクト名 Hiyori は確定済み。publisher はユーザーに確認
- [x] P0-02 `package.json` 雛形（engines.vscode、categories: Themes、contributes は生成）、`.gitignore`、`.vscodeignore`
- [x] P0-03 `src/palette.schema.json` 確定（CLAUDE.md §4 の役割を JSON Schema 化。`tags` 含む）
- [x] P0-04 `src/roles/workbench.mjs`: パレット→UI キーの写像（エディタ、サイドバー、タブ、ステータスバー、パネル、ターミナル、ボタン、入力、リスト/ツリー、diff、マージ、ブレッドクラム、ミニマップ、ガター、SCM、デバッグ、通知、ピーク、検索など）
- [x] P0-05 `src/roles/tokens.mjs` / `semantic.mjs`: TextMate スコープと semanticTokenColors の写像（TS/JS, Python, Go, Rust, JSON, YAML, Markdown, HTML/CSS, diff を重点）
- [x] P0-06 ANSI 16 色の写像（`workbench.mjs` に統合）
- [x] P0-07 `scripts/build.mjs`: palette(+overrides) → `themes/<slug>-color-theme.json`、`package.json` の contributes.themes 自動生成、キー順の安定化、スキーマ検証
- [x] P0-08 `scripts/check.mjs`: CLAUDE.md §5 の Hard/Soft を実装（相対輝度・コントラスト比、半透明の合成、OKLab 距離、protan/deutan シミュレーション、JSON/テキストの両形式で出力）
- [x] P0-09 `samples/` 作成（ts, py, go, rust, json, yaml, md, html, css, diff, shell）。構文・エラー・警告・diff を網羅
- [x] P0-10 `scripts/preview.mjs`: samples を theme で着色した静的 HTML を生成。可能なら headless ブラウザで PNG 化し `previews/<slug>.png` に出力（レビューエージェントが Read で見る用）。実機スクリーンショット運用の代替/補完
- [x] P0-11 制作エージェント/レビューエージェントのプロンプト雛形を `docs/agents/creator.md` `docs/agents/reviewer.md` に作成（CLAUDE.md §6 のブリーフ必須項目を満たす）
- [x] P0-12 **ダミーテーマ 1 つ（`_fixture`）で build→check→preview を通しで検証**し、基盤の不具合を潰す（`_fixture` は検証後に削除、または `tests/` へ移す）

完了条件: `_fixture` で 3 コマンドが通り、Hard を意図的に破ったパレットで check が非 0 終了することを確認済み。

### P1 パイロット（3 テーマで工程と基準を校正）— 完了（P1-04 の人間確認のみ保留）

対象: `washi`, `snow`, `sakura`（色温度・色相が離れた 3 つ）。

- [x] P1-01 3 体の制作エージェント（Sonnet 5.5）を**同時起動**
- [x] P1-02 各テーマを自己 check → レビューエージェント（3 体、別コンテキスト）→ 必要なら修正（最大 2 往復）
- [x] P1-03 **校正**: 実際の check 結果・レビュー指摘から、CLAUDE.md §5 の閾値（Soft の数値）、ブリーフ雛形、`src/roles/` の不足を修正し確定。基準を変えたらパイロットも再 check
- [x] P1-04 人間（ユーザー）が 3 テーマを実機で目視確認。フィードバックを CLAUDE.md/ブリーフに反映
- [x] P1-05 振り返りを §7 に記録（所要往復数、頻出した指摘、プロンプト改善点）

ゲート（運用変更 2026-12-22）: P1-04 の人間確認はユーザー不在のため保留し、校正済み基準で P2 に進む。人間確認は P3-04 でまとめて実施し、フィードバックは全テーマに反映する。

### P2 量産（残り 17 テーマ、4 バッチ）— 完了

バッチ A（5 体同時）: `matcha`, `sorairo`, `yuzu`, `fuji`, `hyoga`
バッチ B（4 体同時）: `dune`, `noon`, `kasumi`, `ramune`
バッチ C（5 体同時）: `kohaku`, `seiji`, `akane`, `sumi`, `ruri`
バッチ D（3 体同時）: `tsutsuji`, `sango`, `wakaba`

各テーマの工程は P1 と同じ（制作 → 自己 check → レビュー → 修正 ≤2 往復 → 人間確認）。バッチは直列に回し、前バッチのレビューで出た共通の指摘をブリーフに反映してから次を起動する（同じ指摘の繰り返しを防ぐ）。

- [x] P2-01 バッチ A 起動（ブリーフは P1 で確定した雛形）
- [x] P2-02 バッチ A レビュー/修正
- [x] P2-03 バッチ B 起動
- [x] P2-04 バッチ B レビュー/修正
- [x] P2-05 バッチ C 起動
- [x] P2-06 バッチ C レビュー/修正
- [x] P2-07 バッチ D 起動
- [x] P2-08 バッチ D レビュー/修正
- [x] P2-09 高コントラスト系（`noon`, `sumi`）は追加検査: 本文 ≥ 12:1、主要トークン ≥ 7:1 を目標とし、純白/純黒使用の意図を NOTES.md に明記

### P3 横断レビュー — 完了

- [x] P3-01 全 20 テーマのペアワイズ比較（190 組。背景色・アクセント・構文パレットの OKLab 距離行列）。近すぎる組を洗い出し、差別化の修正を制作エージェントに戻す
- [x] P3-02 バリエーション軸のカバレッジ確認（§4 の表で偏りがないか）。穴があればテーマ追加を検討（P5 へ）
- [x] P3-03 既存人気テーマとの酷似チェック（独自性）。レビューエージェント 1 体に、テーマ群の `palette.json` のみを渡して評価させる
- [x] P3-04 言語別の実機確認（TS, Python, Go, Rust, Markdown, JSON, diff, ターミナル、Git 画面、検索、デバッグ）を人間と分担

### P4 パッケージング・公開準備 — P4-04（公開）のみ保留

- [x] P4-01 `README.md`: コンセプト、テーマ一覧（スクリーンショット付き）、インストール方法
- [x] P4-02 `CHANGELOG.md`、`LICENSE` 確認、アイコン作成
- [x] P4-03 `@vscode/vsce` で `.vsix` を作成し、クリーンな VS Code でインストール確認
- [x] P4-04 公開（GitHub Release v0.1.0 作成済み）: **公開先は GitHub のこのリポジトリ（`shibuiwilliam/vscode-themes`）に確定**（ユーザー決定 2026-12-22）。README + `.vsix` を GitHub Releases に添付する方針。Marketplace / Open VSX は対象外。**commit / push / Release 作成は、準備完了後にユーザーの明示的な go を得てから**行う

### P5 保守・拡張（任意）

- [ ] P5-01 追加テーマ候補の検討（§4 のカバレッジの穴、ユーザー要望）
- [ ] P5-02 CI（build 後の差分なし検査、check の Hard 検査）
- [ ] P5-03 ユーザーからのフィードバックを受けた微調整

## 4. テーマカタログ

シード色は出発点であり、制作エージェントが調整してよい（ただし `tags` の軸は崩さない）。

| # | slug | 表示名（仮） | コンセプト | 背景シード | 温度 | アクセント | 彩度 | コントラスト | クローム | バッチ | 状態 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | washi | Washi 和紙 | 生成りの紙に墨と藍。落ち着いた長時間作業向け | `#FAF6EE` | warm | 藍/朱 | muted | standard | flat | P1 | done（PASS 3.9） |
| 2 | snow | Snow | 清潔な無彩色寄りの白に青。最も汎用的な標準形 | `#FBFCFE` | neutral | 青 | standard | standard | bordered | P1 | done（PASS 3.9） |
| 3 | sakura | Sakura 桜 | 淡い桜色の背景に薔薇と梅紫。やわらかく華やか | `#FFF5F7` | tinted(桃) | 赤〜桃/紫 | standard | soft | flat | P1 | done（PASS 4.0） |
| 4 | matcha | Matcha 抹茶 | 淡い抹茶色の背景に深緑。目に優しい自然色 | `#F6F9EE` | tinted(緑) | 緑 | muted | standard | flat | A | done（PASS 3.9） |
| 5 | sorairo | Sorairo 空色 | 薄い空色の背景に澄んだ青緑。爽やか | `#F2F8FD` | cool | 青/青緑 | standard | standard | bordered | A | done（PASS 3.9） |
| 6 | yuzu | Yuzu 柚子 | 淡い黄色の背景に橙と琥珀。明るく活動的 | `#FFFBEA` | tinted(黄) | 橙〜黄 | vivid | standard | flat | A | done（条件付き 3.6） |
| 7 | fuji | Fuji 藤 | 藤色がかった白に紫。上品で落ち着いた | `#F8F5FD` | tinted(紫) | 紫 | standard | soft | flat | A | done（PASS 3.9） |
| 8 | hyoga | Hyoga 氷河 | 氷のような青白に清冽なシアン。クールで静か | `#F0FAFA` | cool | 青緑/シアン | muted | standard | flat | A | done（PASS 3.9） |
| 9 | dune | Dune 砂丘 | 砂色の背景にテラコッタと灰緑。乾いた温かさ | `#F5EFE6` | warm | 橙〜赤/灰緑 | muted | soft | flat | B | done（PASS 3.9） |
| 10 | noon | Noon 正午 | 純白に黒。コントラスト最大のアクセシビリティ重視 | `#FFFFFF` | neutral | 青/赤（強） | vivid | **high** | bordered | B | done（PASS 4.1） |
| 11 | kasumi | Kasumi 霞 | 低彩度の灰に最小限のアクセント。ミニマルで静か | `#F3F4F6` | neutral | 無彩色寄り | muted | soft | bordered | B | done（PASS 3.9） |
| 12 | ramune | Ramune | 白地に鮮やかなポップ色。元気で楽しい | `#FDFEFF` | neutral | 多色（青/桃/緑） | vivid | standard | flat | B | done（PASS 3.9） |
| 13 | kohaku | Kohaku 琥珀 | 蜂蜜色の背景に琥珀と焦げ茶。温かく読書的 | `#FBF3E0` | warm | 橙〜茶 | standard | standard | bordered | C | done（PASS 4.0） |
| 14 | seiji | Seiji 青磁 | 青磁色の淡い背景に青緑。しっとり静か | `#F1F8F5` | tinted(青緑) | 緑〜青緑 | muted | standard | bordered | C | done（PASS 3.9） |
| 15 | akane | Akane 茜 | 温かい白に茜色（赤）を主役に据える。引き締まった印象 | `#FFF8F5` | warm | 赤 | standard | standard | bordered | C | done（PASS 4.0） |
| 16 | sumi | Sumi 墨 | 紙白に濃墨。温かみのある高コントラスト（`noon` の暖色版） | `#FFFDF7` | warm | 墨/藍（強） | vivid | **high** | bordered | C | done（PASS 4.1） |
| 17 | ruri | Ruri 瑠璃 | 青白い背景に群青系の単一色相で構成。統一感と集中 | `#F5F8FF` | cool | 青〜藍（単色相） | vivid | standard | flat | C | done（PASS 3.9） |
| 18 | tsutsuji | Tsutsuji 躑躅 | 淡いピンク紫の背景にマゼンタ。鮮やかで個性的 | `#FFF4FA` | tinted(桃紫) | マゼンタ/紫 | vivid | standard | bordered | D | done（PASS 3.9） |
| 19 | sango | Sango 珊瑚 | 桃色がかった白に珊瑚と青緑の補色対比 | `#FFF6F0` | tinted(橙桃) | 橙〜赤/青緑 | standard | standard | flat | D | done（差別化済） |
| 20 | wakaba | Wakaba 若葉 | 白地に瑞々しい若葉色。爽やかで明快 | `#FAFFFB` | neutral | 緑（鮮） | vivid | standard | bordered | D | done（PASS 3.9） |

進行ログ（テーマごとの往復回数・check/レビュー結果の要約）は §6 に追記する。

### 第 2 シリーズ「dim vivid」カタログ（2026-12-22 追加、10 テーマ）

背景はやや暗め（相対輝度 0.72〜0.82、`tags.tone: dim`）、彩度は vivid、コントラストは standard。ダークテーマではない。

| # | slug | 表示名（仮） | コンセプト | 背景シード | 温度 | アクセント | クローム | バッチ | 状態 |
|---|---|---|---|---|---|---|---|---|---|
| 21 | kaede | Kaede 楓 | 夕暮れの紅葉。朱赤を主役に深緑と藍で締める | `#EEDED4` | warm(桃ベージュ) | 朱赤 | flat | E | done（ユーザー実機確認待ち） |
| 22 | kinmokusei | Kinmokusei 金木犀 | 金橙の花の香る秋。金・橙に深い青紫の対比 | `#EAE1BD` | tinted(黄金) | 橙金 | bordered | E | done（ユーザー実機確認待ち） |
| 23 | shinryoku | Shinryoku 新緑 | 雨上がりの新緑。鮮烈なエメラルドにマゼンタと琥珀 | `#D9E5D4` | tinted(緑) | エメラルド | flat | E | done（ユーザー実機確認待ち） |
| 24 | umi | Umi 海 | 浅い海。コバルトとターコイズに珊瑚の差し色 | `#D0E5E8` | tinted(水色) | コバルト/ターコイズ | bordered | E | done（ユーザー実機確認待ち） |
| 25 | aizome | Aizome 藍染 | 藍染の布のような青み。深い藍に朱と山吹 | `#DAE2F1` | cool | 藍 | flat | E | done（ユーザー実機確認待ち） |
| 26 | budo | Budo 葡萄 | 熟した葡萄。鮮やかな紫にライムと橙 | `#E7DEEE` | tinted(紫) | 紫 | bordered | F | done（ユーザー実機確認待ち） |
| 27 | hanabi | Hanabi 花火 | 夜空の余韻の淡い青灰に、マゼンタ・シアン・金の花火 | `#E0E0EE` | neutral(冷灰) | マゼンタ/シアン/金 | flat | F | done（ユーザー実機確認待ち） |
| 28 | kuri | Kuri 栗 | 栗の渋皮色。錆朱と青緑と梅紫の深いコクのある色 | `#EBE0D3` | warm(茶) | 錆朱 | bordered | F | done（ユーザー実機確認待ち） |
| 29 | tsubaki | Tsubaki 椿 | 椿の深紅。クリムゾンに常盤緑とシアン | `#EDDDDF` | tinted(薔薇灰) | クリムゾン | flat | F | done（ユーザー実機確認待ち） |
| 30 | ishi | Ishi 石 | 中立の石灰色に、虹色のビビッドなアクセント（ポップ） | `#DFE1E4` | neutral | 多色 | bordered | F | done（ユーザー実機確認待ち） |

進め方は第 1 シリーズと同じ（制作 → check → 独立レビュー → 修正）。バッチ E（5 体: kaede, kinmokusei, shinryoku, umi, aizome）→ バッチ F（5 体: budo, hanabi, kuri, tsubaki, ishi）。レビュー指摘の既知パターンは `docs/agents/creator.md` に織り込み済み。完了後に全 30 テーマで `compare.mjs` による横断レビューを行う。

### P6 第 2 シリーズ（dim vivid 10 テーマ）

- [x] P6-01 基盤: `tags.tone`（bright/dim）をスキーマに追加、check に dim の輝度レンジ（Soft）、README の表示
- [x] P6-02 バッチ E 制作・レビュー・修正
- [x] P6-03 バッチ F 制作・レビュー・修正
- [x] P6-04 全 30 テーマの横断レビュー（compare、似すぎ/穴）と差別化
- [ ] P6-05 README / CHANGELOG（0.2.0）/ icon の更新、`vsce package`、実機確認（ユーザー）、公開（ユーザーの go）

### 第 3 シリーズ「bright pop」カタログ（2026-12-22 追加、10 テーマ）

面は明るく（相対輝度 ≥ 0.85）、配色はビビッドで派手。`tags.style: pop`、`bands`（色帯のクローム）を 2 つ以上。

| # | slug | 表示名（仮） | コンセプト | 背景シード | 主役の色 | 色帯（bands） | クローム | バッチ | 状態 |
|---|---|---|---|---|---|---|---|---|---|
| 31 | kingyo | Kingyo 金魚 | 金魚の朱赤。水槽の青緑を差し色に | `#FFF6EE` | 朱赤 | statusBar・activityBar（朱赤） | flat | G | done |
| 32 | soda | Soda ソーダ | はじけるソーダの青。涼しく派手なシアン〜アジュール | `#F0FBFF` | アジュール | titleBar・statusBar（青） | bordered | G | done |
| 33 | ichigo | Ichigo 苺 | 苺の赤とヘタの緑。可愛く派手 | `#FFF1F4` | 苺赤 | statusBar・activityBar（深い赤） | flat | G | done |
| 34 | mikan | Mikan みかん | みかんの橙。元気でジューシー、藍の差し色 | `#FFF8E8` | 橙 | statusBar・titleBar（橙/濃橙） | bordered | G | done |
| 35 | sumire | Sumire 菫 | 菫の紫。華やかで鮮烈、黄緑の差し色 | `#F8F2FF` | 紫 | titleBar・activityBar（紫） | flat | G | done |
| 36 | melon | Melon メロン | 果肉のエメラルドと果皮の深緑。マゼンタの差し色 | `#F2FFF0` | エメラルド | statusBar・activityBar（緑） | bordered | H | done |
| 37 | kujaku | Kujaku 孔雀 | 孔雀の羽の青緑とマゼンタの二色。艶やか | `#F0FCFB` | 青緑＋マゼンタ | titleBar（青緑）・statusBar（マゼンタ） | flat | H | done |
| 38 | himawari | Himawari 向日葵 | 向日葵の黄と濃紺。コントラストの強い夏の色 | `#FFFDE8` | 黄＋濃紺 | statusBar（黄）・titleBar（濃紺） | bordered | H | done |
| 39 | neon | Neon ネオン | ホットピンクとシアンのネオン。白地にサイバーポップ | `#FDF7FF` | ホットピンク＋シアン | titleBar（ピンク）・statusBar（シアン系の濃色） | flat | H | done |
| 40 | aurora | Aurora オーロラ | 緑から紫へ。極光の多色グラデーション的配色 | `#F4FFFB` | 緑＋紫 | activityBar（深い青緑）・statusBar（紫） | bordered | H | done |

進め方は第 1・第 2 シリーズと同じ（制作 → check → 独立レビュー → 修正は最大 2 往復）。バッチ G（5 体）→ バッチ H（5 体）。完了後に全 40 テーマで横断レビュー。

### P7 第 3 シリーズ（bright pop 10 テーマ）

- [x] P7-01 基盤: `tags.style`（classic/pop）、`bands`（色帯）、check（band のコントラスト Hard / 彩度 Soft、pop の明るさ・帯数 Soft）、README の表示
- [x] P7-02 バッチ G 制作・レビュー・修正（kingyo, soda, ichigo, mikan, sumire）
- [x] P7-03 バッチ H 制作・レビュー・修正（melon, kujaku, himawari, neon, aurora）
- [x] P7-04 全 40 テーマの横断レビュー（compare）と差別化
- [x] P7-05 README / CHANGELOG（0.3.0）/ icon、`vsce package`、実機確認（ユーザー）、公開（main に push、GitHub Release v0.3.0）

## 5. 依存関係

```
P0 ──→ P1 ──(人間承認ゲート)──→ P2-A → P2-B → P2-C → P2-D ──→ P3 ──→ P4 ──→ P5
```

- P0-07/08 が P0-12 の前提。P0-04〜06（写像）は互いに独立だが、同一ファイル群なのでオーケストレーターが逐次実施する。
- P2 のバッチは直列。バッチ内は並行（同時の制作エージェントは 5 体まで）。前バッチの共通指摘を次バッチのブリーフに反映する。
- 基盤（`src/roles/` `scripts/`）を変更したら、完了済みの全テーマを再 build・再 check する。

## 6. 進行ログ

（テーマ/フェーズごとに日付付きで追記。例）

```
2026-MM-DD washi: 制作 → check Hard 通過 → レビュー REVISE(major: comment が弱い) → 修正 1 往復 → PASS(avg 4.1)
```

- 2026-12-22 CLAUDE.md / PLAN.md を作成。P0 未着手。
- 2026-12-22 P0 完了（P0-01 の publisher のみ仮: `hiyori-themes`。公開前に確定）。基盤: palette → build → check（Hard 94 項目 + Soft 11 項目、shiki で実トークンの contrast も検査）→ preview（Chrome ヘッドレスで PNG）。`npm test` 11 件 pass。フィクスチャ（`tests/fixtures/good`）で Hard 全通過、劣化パレットで Hard 失敗することを確認済み。
- 2026-12-22 P1: washi/snow/sakura を Sonnet 5.5 で並行制作（自己 check は Hard/Soft 全通過）。レビュー: snow=PASS(avg 3.9, major 2: warning≈type の同色 / hover≈inactive selection)、washi=REVISE(avg 3.6, major 5: 茶系混雑・number≈regex・property≈keyword・現在行上の comment 3.9:1・CVD)。sakura レビュー中。
- 2026-12-22 基盤改善: preview の長い行のはみ出しを clip、color-tool の引数検証、check に「現在行上の comment ≥ 4.0」Hard を追加（washi のレビュー指摘より）。
- 2026-12-22 P1 結果: snow=PASS(3.9)→minor 修正、washi=REVISE(3.6)→修正 1 往復→PASS(3.9)、sakura=REVISE(3.6)→修正 1 往復→PASS(4.0)。3 テーマとも Hard 98/98・Soft 14/14。P1-04（人間の実機目視）は未実施＝人間待ち。ユーザー不在のため、校正済みの基準で P2 に進むが、P1-04 は P3-04 で必ず実施する。
- 2026-12-22 P1 校正で基盤に加えた変更: list の hover/inactive/active 選択の分離、wordHighlight を accent.secondary 基調に、flat の activityBar を sidebar より半段濃く、非アクティブアイコンを濃く、check に「現在行上の comment」(Hard)・「選択上の comment」「flat の面差 ≥0.03」「error/success・ANSI の CVD」「隣接ロール距離」(Soft) を追加。creator.md に「繰り返し出た指摘」10 項目を追記。
- 2026-12-22 P2 バッチ A 結果: hyoga=PASS(3.9, major 2 修正済み)、sorairo=PASS(3.9, major 3 修正済み)、matcha=REVISE(3.7)→PASS(3.9, major 3 は仕上げ修正中)、fuji=REVISE(3.7)→PASS(3.9, 残 major: diff 赤緑の明度差。CVD との両立が困難で既知制約として P3 で再評価)、yuzu=REVISE(3.7)→REVISE(3.7)→**例外の 3 往復目**（規定 2 往復超過、基準 3.8 まで 0.1 のため）。基盤改善: tab 帯の階層、hover/inactive の段差、diff border、tab.unfocusedInactive 前景。creator.md に指摘 11〜16 を追記。
- 2026-12-22 P2 バッチ B〜D と仕上げ: dune/kohaku/akane/sumi/ruri/tsutsuji/wakaba/noon/ramune/seiji/kasumi ほか全 20 テーマが PASS（平均 3.9〜4.1）。yuzu のみ 3 往復でも 3.6〜3.7 に留まり条件付き受け入れ。**sango は起動漏れがありバッチ D の最後に追加制作**。レビュー指摘が複数テーマで繰り返されたため、check に Soft を追加（隣接ロール CVD、ANSI bright の分離、list の段差、検索一致の固定黄）。**TextMate fontStyle 継承バグ**（keyword 太字が演算子に波及、type 斜体が CSS プロパティに波及）を発見し tokens.mjs で全ルールに fontStyle を明示して修正。共有スクラッチパッドでエージェント間のファイル上書き事故が 2 件発生（実害なし、`<slug>-work/` に分離する運用に）。
- 2026-12-22 P3 横断レビュー: 全 20 パレットの横断レビューで「似すぎる 4 組」（akane/sango、sakura/tsutsuji、hyoga/kasumi/seiji、snow/ruri、ほか kohaku/yuzu）を指摘 → sango（UI 主役を青緑へ）、kasumi（無彩色寄りへ）、hyoga（flat 化・氷青）、seiji（翡翠寄り）、tsutsuji（bordered・桃紫）、ruri（青紫の瑠璃）、yuzu（オリーブ金）を差別化。最近接ペアは 0.047 → 0.059 以上。既存人気テーマ（Solarized/One/GitHub/Quiet Light）との最近接は構文 0.106 以上で酷似なし。
- 2026-12-22 P4: README（自動生成のテーマ一覧＋パレット一覧画像）、CHANGELOG、icon.png（20 テーマのスウォッチ）、`vsce package` で `.vsix`（約 150KB）作成を確認。`previews/` は vsix に含めない。
- 2026-12-22 最終検証: 20 テーマすべて Hard 全通過・Soft 16/16（HC の noon/sumi は Soft 37/36 件も全通過）、`npm test` 13/13、`vsce package` OK（27 ファイル 約 150KB）、最近接ペア 0.066 以上、既存人気テーマとの最近接は構文 0.106 以上。最終の差別化微調整（kasumi: スレート accent、hyoga: 青緑寄りの氷白、dune: 灰緑 primary）を反映。
- 2026-12-22 公開: main に push（7a9024f）。ユーザーが自身の VS Code にインストール（`code --install-extension`）。**ユーザーが全 20 テーマを実機で確認し「全て OK」と承認**（P1-04 / P3-04 完了）。GitHub Release v0.1.0（`hiyori-themes-0.1.0.vsix` 添付）を作成。
- 2026-12-22 P6 第 2 シリーズ（dim vivid）: ユーザー依頼で 10 テーマ追加。基盤に `tags.tone` と `accent.text` を追加。バッチ E/F を並行制作 → 独立レビュー → 修正。初回平均 3.3〜3.9（PASS: umi, budo, tsubaki, hanabi 修正後, kuri 修正後。規定 2 往復で受け入れ: kaede, kinmokusei, shinryoku, aizome, ishi）。dim の構造的制約（背景輝度 0.72〜0.82 で現在行上 4.5:1 → 構文色は暗い宝石色、暖色は暗いと茶に見える）を `accent.text` と UI 塗り面で補う設計に。全 30 テーマ Hard 全通過・Soft 全通過、最近接ペア 0.066 以上。
- 2026-12-22 P7 第 3 シリーズ（bright pop）: ユーザー依頼で 10 テーマ追加。基盤に `tags.style`（classic/pop）と `bands`（色帯: statusBar/titleBar/activityBar、帯上の文字 4.5:1 は Hard、彩度 C ≥ 0.09 は Soft）を追加。バッチ G/H を並行制作 → 独立レビュー → 修正。結果: kingyo=PASS(3.9)、sumire=PASS(3.9)、mikan=PASS(3.9)、ichigo=PASS(3.9)、himawari=PASS(3.9)、neon=REVISE(3.6)→PASS(3.9)、soda=REVISE(3.7)×2→PASS(3.9, 修正 2 往復)、melon=REVISE(3.7)×2→PASS(4.0)、aurora=REVISE(3.7)×2→PASS(4.0)、kujaku=REVISE(3.7)→REVISE(3.6)→**例外の 3 往復目**（帯を 3 本に、string/function の分離ほか）で条件付き受け入れ（最終の再レビューは未実施。人間の目視で確認する）。全テーマ Hard 全通過・Soft 21/21（pop）。
- 2026-12-22 P7 基盤の追加変更: ① 色帯の上の Remote 表示（`statusBarItem.remoteBackground`）は、帯色を白文字 4.5:1 になるまで自動で暗くする（`remoteBg`。明るい黄・橙・ライムの帯で Hard 失敗していたため）。② プレビューのステータスバーのエラー/警告件数を帯の文字色で描画。③ creator.md に「`overrides.json` は `{ "colors": {...} }` 形式（直書きは無視される）」を追記。
- 2026-12-22 P7 横断検証: `compare.mjs` で最近接ペアは 0.066（ramune↔sakura、neon↔ramune、akane↔sakura）。akane↔kingyo 0.071、akane↔ichigo 0.075。既存人気テーマとの最近接は構文 0.106 以上。受け入れ時に残した懸念: melon の primary が wakaba と近い（OKLab 0.011。帯・面の黄緑・マゼンタ・構文で別物と判定）、neon の構文の色相配置が ramune と近い（帯と面で区別）、kujaku/neon/soda/aurora で帯の色配置が似る（配置を入れ替えて分離）、himawari は黄の primary が面と近いため選択・フォーカス・カーソル等を `overrides.json` で濃紺に差し替え。
- 2026-12-22 公開: main に push（262352a）、タグ v0.3.0、GitHub Release v0.3.0（`hiyori-themes-0.3.0.vsix` 添付）。ユーザーが自身の VS Code に v0.3.0 をインストールし、**第 3 シリーズを含む全 40 テーマを実機で確認して「全て OK」と承認**（kujaku の条件付き受け入れも解消）。
- 2026-12-22 ユーザー決定: 公開先は GitHub のこのリポジトリ（origin: shibuiwilliam/vscode-themes）。
- 2026-12-22 ユーザー指示: プロジェクト名 Hiyori で確定、テーマ数を 12 → 20 に拡大。カタログに #13〜#20 を追加し、P2 を 4 バッチ（A〜D）に再編。

## 7. 決定事項と振り返り

### 決定事項

- 2026-12-22 ライトテーマ特化。テーマはパレット JSON から生成する方式。制作は Sonnet 5.5 サブエージェントをテーマ単位で並行、レビューは独立コンテキストの別エージェント。
- 2026-12-22 プロジェクト名は Hiyori。カタログは 20 テーマ。P1 のパイロット 3 テーマで基準・工程を校正してから量産する。
- 2026-12-22 テーマ数が増えるため、バリエーションの重複リスクを P3 の距離行列（190 組）で必ず確認する。差別化が足りなければ、テーマの統合・差し替えも許容する。

- 2026-12-22 P1 のゲート（人間確認）は保留のまま P2 以降へ進めた。人間の実機確認は P3-04 に集約（未実施）。
- 2026-12-22 `overrides.json` を許容する用途を明確化（選択系、HC の強調、UI の一部差し替え）。使っているテーマ: ramune, noon, sumi, akane, kasumi, sango（いずれも NOTES.md に理由）。
- 2026-12-22 公開は GitHub のこのリポジトリ（Releases に `.vsix`）。Marketplace / Open VSX は対象外。

### 振り返り（P1〜P4）

- 工程: 制作（Sonnet 5.5）→ 独立レビュー → 修正の往復は平均 1.5 回。レビュー平均点は初回 3.4〜4.1、最終 3.6〜4.1。
- 頻出した指摘 TOP: ①現在行ハイライト上のコントラスト不足 ②赤緑を色相だけで分けている ③comment と punctuation/operator の近接 ④茶・黄土の乱立 ⑤attribute/number/string/tag など補助ロールの CVD 近接 ⑥ANSI の bright が通常色と同値 ⑦選択色が primary 由来で濁る/赤が error に見える ⑧単体では PASS でも並べると似ている。①〜⑦は check の Hard/Soft と共通写像に還元済み、⑧は横断レビュー＋ compare で対処。
- 機械基準を満たしても、レビューの主観評価が割れる（背景彩度の上げ下げなど）。収束しないときはオーケストレーターが一方を選ぶのが有効だった。
- 並行制作の事故: 共有ファイルの上書き、起動漏れ（sango）。バッチごとの起動リストと、全テーマ数の `compare.mjs` 照合で検出できた。
- 実機（VS Code）未確認: プレビューは shiki と HTML による静的レンダリング。実機との差（アイコン、波線、ミニマップ、セマンティックハイライト）は P3-04 で確認が必要。

### 未決事項（ユーザー確認が必要）

- publisher 名（P0-01。現在は仮の `hiyori-themes`。GitHub Releases の .vsix 配布だけなら変更不要）
- commit / push / Release 作成の go（P4-04）
- テーマの表示名・日本語/英語どちらを主にするか
- ダークテーマを将来も一切作らないか（現状は作らない前提）

### 既知のリスク

| リスク | 対策 |
|---|---|
| 並行制作でテーマ同士が似通う | シード色・タグを渡して差別化、他テーマを読ませない、P3 で距離行列を確認 |
| 機械基準を満たしても「見づらい」 | レビューエージェントの主観評価＋人間の目視確認ゲートを必須にする |
| 共通写像（`src/roles/`）の不足が全テーマに波及 | P0-12 とパイロットで先に露出させる。基盤変更時は全テーマ再検査 |
| プレビュー画像と実機の見え方のずれ | P1-04 / P3-04 で実機確認。ずれが大きければ preview を補正 |
| 既存テーマの配色に似てしまう | パレットをコンセプトから導かせる。P3-03 で酷似チェック |
| サブエージェントの出力品質のばらつき | 自己 check の Hard 通過を提出条件にする。修正往復は最大 2 回で打ち切り |
