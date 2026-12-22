# CLAUDE.md

このリポジトリで作業する Claude 向けの恒久的なガイド。計画・進捗・タスクは **[PLAN.md](./PLAN.md)** が唯一の正本。作業前に必ず両方を読むこと。

## 1. 目的

VS Code 用カラーテーマを**独自に設計・制作**し、拡張機能として配布できる形で揃える。

- **明るい配色（ライトテーマ）に特化**する。ダークテーマは作らない。
- 「明るい」の中で**多様なバリエーション**を持たせる（背景の色温度・アクセント色相・彩度・コントラスト強度・UI の質感）。単なる色違いの量産にしない。
- **人間にとって見やすいこと**を最優先する。見た目の好みより、可読性・長時間作業での疲れにくさ・色覚多様性への配慮を上位に置く。
- 既存テーマ（GitHub Light / Solarized Light / One Light / Quiet Light 等）の配色を**複製しない**。着想を得るのは構わないが、パレットは各テーマのコンセプトから独自に導く。

**第 2 シリーズ「dim vivid」（2026-12-22 追加、10 種）**: 背景を多少暗くした（`editor.background` の相対輝度 0.72〜0.82）、ビビッドな配色のライトテーマ。第 1 シリーズ（20 種）が「明るい」（相対輝度 ≥ 0.85 中心）のに対し、落ち着いた中間トーンの面に、宝石のように深く鮮やかな色を載せる。**ダークテーマではない**（Hard の明るさ基準 ≥ 0.70 は変わらない）。パレットの `tags.tone` を `"dim"` にする。

**第 3 シリーズ「bright pop」（2026-12-22 追加、10 種）**: 面は明るく（`editor.background` の相対輝度 ≥ 0.85）、配色はビビッドで**派手**。派手さは、構文色・UI アクセントの鮮やかさに加えて、パレットの任意項目 `bands`（ステータスバー/タイトルバー/アクティビティバーの**彩度の高い色帯**）で出す。`tags.style` を `"pop"` にし、`bands` を 2 つ以上定義する。帯の文字は帯の背景に対して 4.5:1（Hard）。エディタ・サイドバー・タブ・パネルは明るいまま（Hard の明るさ基準はこれらに適用）。

プロジェクト名は **Hiyori（日和）**（2026-12-22 確定）。テーマ数は第 1 シリーズ 20 種＋第 2 シリーズ 10 種＋第 3 シリーズ 10 種の **計 40 種**（カタログは PLAN.md §4 と各シリーズの表）。拡張機能 ID・publisher の確定は PLAN.md のタスク（P0-01）で行う。

## 2. 設計原則

1. **可読性 > 雰囲気**。コントラスト基準（§5）を満たさない配色は、どれだけ綺麗でも採用しない。
2. **色だけに頼らない**。エラー/警告/情報、diff の追加/削除は、色相差に加えて明度差・下線種別・アイコン・太字/斜体などの冗長な手掛かりを持たせる。
3. **階層を作る**。エディタ本文 > 構文トークン > UI クローム > コメント/無効状態の順に視覚的な重みを下げる。強調色は少数に絞り、同時に多くの色が主張しないようにする。
4. **明るさの質を揃える**。ライトテーマは眩しさ（ハレーション）が課題。純白を使うテーマは意図を明記し、それ以外は背景を僅かに色づける。本文色は純黒を避ける（`noon` のみ例外）。
5. **構文色は役割で決める**。同じ意味の要素（関数、型、文字列…）は言語をまたいで同じ色にする。テーマごとに「どの役割をどの色相に割り当てるか」の流儀を変えてよいが、テーマ内では一貫させる。
6. **1 テーマ = 1 コンセプト**。各テーマは `NOTES.md` に 3〜5 行でコンセプト・想定する使用場面・避けたことを書く。

## 3. バリエーション軸

テーマは次の軸で配置し、カタログ全体が軸上に散らばるようにする（一覧は PLAN.md §4）。

| 軸 | 取りうる値 |
|---|---|
| 背景の色温度/色味 | neutral / warm / cool / tinted（ピンク・緑・黄・紫など） |
| アクセント色相 | 青系 / 緑系 / 赤〜桃系 / 橙〜黄系 / 紫系 / 無彩色寄り |
| 彩度 | muted / standard / vivid |
| コントラスト強度 | soft / standard / high |
| UI クロームの質感 | flat（面で分ける）/ bordered（線で分ける） |
| 派手さ（スタイル） | classic（既定）/ pop（第 3 シリーズ。`bands` で色帯のクローム） |
| 明るさ（トーン） | bright（既定。第 1 シリーズ）/ dim（やや暗め。第 2 シリーズ。背景相対輝度 0.72〜0.82） |

`palette.json` の `tags` にこれらを必ず記入する。新テーマを足すときは、既存テーマと軸上で近すぎないか（同じ値の組が重ならないか）を確認する。

## 4. アーキテクチャ

テーマは**パレット（小さな JSON）から生成する**。VS Code のテーマ JSON を手書きしない。これにより、多数のテーマを並行開発しても作業範囲が衝突せず、品質チェックを機械化できる。

```
.
├─ CLAUDE.md / PLAN.md / README.md / LICENSE
├─ package.json                 # 拡張機能マニフェスト（contributes.themes はビルドが生成）
├─ src/
│  ├─ palette.schema.json       # パレットの JSON Schema
│  ├─ roles/                    # パレットの「役割」→ VS Code キーへの写像（全テーマ共通）
│  │  ├─ workbench.mjs          #   colors（UI）
│  │  ├─ tokens.mjs             #   tokenColors（TextMate スコープ）
│  │  └─ semantic.mjs           #   semanticTokenColors（ANSI 16 色は workbench.mjs に含む）
│  └─ themes/<slug>/            # ★テーマ作成者が触るのはここだけ
│     ├─ palette.json           #   パレット本体（役割ごとの色）
│     ├─ overrides.json         #   任意。VS Code キーを直接上書きする最終手段
│     └─ NOTES.md               #   コンセプトと設計メモ
├─ scripts/
│  ├─ build.mjs                 # palette → themes/*.json と package.json の contributes を生成
│  ├─ check.mjs                 # コントラスト・識別性・色覚シミュレーション検査（shiki で samples/ を実トークン化）
│  ├─ preview.mjs               # samples/ を使った静的プレビュー（HTML + Chrome ヘッドレスで PNG）を生成
│  ├─ color-tool.mjs            # パレット設計の補助（contrast / oklch / ramp / distance / info）
│  └─ lib/                      # color.mjs, validate.mjs, theme.mjs, checks.mjs, tokenize.mjs
├─ samples/                     # 検査・プレビュー用コード（ts, py, go, rust, md, json, css, diff, yaml …）
├─ themes/<slug>-color-theme.json   # 生成物（コミットする。手編集禁止）
└─ previews/                    # 生成物（レビュー用画像）
```

### パレットの役割（概要。確定版は `src/palette.schema.json`）

- `neutral`: `bg0`(エディタ) `bg1`(サイドバー) `bg2`(パネル/浮き上がり) `bg3`(ホバー/選択の基調) `border` `fg0`(本文) `fg1`(補助) `fg2`(淡色) `comment`
- `accent`: `primary`(フォーカス・アクティブ) `secondary`
- `status`: `error` `warning` `info` `success`
- `syntax`: `keyword` `string` `number` `function` `type` `variable` `constant` `property` `operator` `tag` `attribute` `regex` `escape` `decorator` `punctuation` `invalid`
- `diff`: `added` `removed` `modified`
- `terminal`: ANSI 16 色
- `tags`: §3 の軸の値

役割→キーの写像は `src/roles/` に**一箇所だけ**持つ。テーマ側でスコープや UI キーを増やしたくなったら、テーマ固有の `overrides.json` に逃がさず、まず共通写像の不足として扱い、メインセッションに報告する。

### 絶対ルール

- `themes/*.json` と `package.json` の `contributes` は**生成物**。直接編集しない。変更は `palette.json`（または `src/roles/`）→ `npm run build`。
- 生成物はコミットする。`npm run build` 後に差分が出る状態でコミットしない。
- `overrides.json` は**最終手段**で、理由を `NOTES.md` に書く。許容される用途: (a) 選択/フォーカス/ハイライト色（共通写像は `accent.primary` の半透明を使うため、primary と面の色相が離れたテーマで濁る/赤が error に見える）、(b) 高コントラストテーマの枠線・選択の強調、(c) 暖色 primary による UI の過剰な赤の抑制、(d) UI の一部の差し替え（例: Remote）。構文色は必ず `palette.json` で決める。
- 共通写像の設計判断（変更するときは全テーマを再 build・再 check・必要なら再レビュー）: 検索一致は palette に依らず固定の蛍光黄（`warning` 由来だと色付きの面で濁る）。TextMate の `fontStyle` は上位スコープから継承されるため、`tokens.mjs` は全ルールで `fontStyle` を明示する（さもないと `keyword` を太字にしたテーマで演算子まで太字になる）。flat クロームでは、タブ帯とアクティビティバーをサイドバーより半段濃くして層を作る。
- 依存パッケージは最小限（可能なら Node 標準のみ）。拡張機能の実行時依存はゼロ。

## 5. 品質基準（見やすさの定義）

`scripts/check.mjs` が機械判定する。**Hard** は 1 つでも落ちたらテーマは未完成、**Soft** は警告で、残す場合は `NOTES.md` に理由を書く。数値は初期値で、パイロット（PLAN.md P1）で校正して確定する。

### Hard（失敗でビルド不合格）

| 対象 | 基準（WCAG コントラスト比） |
|---|---|
| 「明るい」の定義 | `editor.background` の相対輝度 ≥ 0.70、主要面（サイドバー/パネル/タブ/ステータスバー）≥ 0.55 |
| エディタ本文 vs 背景 | ≥ 7:1 |
| 構文トークン（コメント除く）vs 背景 | ≥ 4.5:1 |
| コメント vs 背景 | ≥ 4.0:1、かつ本文より控えめ（本文のコントラスト比未満） |
| UI テキスト（サイドバー・パネル・タブ・ステータスバー・メニュー）vs 各背景 | ≥ 4.5:1（無効/非アクティブは ≥ 3:1） |
| 選択範囲上の本文 | 選択背景を合成した上で ≥ 4.5:1 |
| 現在行ハイライト上の構文トークン（コメント除く）/ コメント | ≥ 4.5:1 / ≥ 4.0:1 |
| `focusBorder` / エラー・警告の波線とガター | ≥ 3:1 |
| ターミナル ANSI 16 色 vs ターミナル背景 | ≥ 4.5:1（`white`/`brightWhite` のみ ≥ 3:1） |

### Soft（警告。`--strict` で失敗扱い）

- 本文コントラストが高すぎない（非 HC テーマで 8〜15:1 を目安。HC テーマは本文 ≥ 12:1、構文 ≥ 7:1 を目標に評価）。
- 主要 8 役割（keyword/string/number/function/type/variable/constant/comment）が OKLab 距離 ≥ 0.05 で識別でき、1 型・2 型色覚シミュレーション後も ≥ 0.035。
- **隣接しやすい役割**（comment/punctuation、tag/type、property/keyword、attribute/string、attribute/number、decorator/keyword、function/regex、constant/decorator、string/escape ほか）が OKLab ≥ 0.035（色覚シミュレーション後 ≥ 0.025）。
- error/warning/info、error/success、ANSI の red/green/yellow、diff の added/removed/modified が色覚シミュレーション後も識別できる（≥ 0.04）。赤と緑は**明度差**を付けて分ける。
- ANSI の bright 8 色が、それぞれ通常色から OKLab ≥ 0.03 離れている（特に white と brightWhite を同値にしない）。
- 選択・検索一致・現在行が背景と識別できる（選択/検索一致 ≥ 0.04、現在行 ≥ 0.008）。list の hover → inactive → active が段階的に識別できる。選択範囲上でも構文色とコメントが 4:1 以上。
- flat クロームでは、サイドバーとエディタの面が OKLab ≥ 0.03 で分離している。
- `tags.style: pop` のテーマは、`editor.background` の相対輝度 ≥ 0.85、帯（`bands`）を 2 つ以上、各帯は OKLCH 彩度 ≥ 0.09（Soft）。帯の文字は 4.5:1（Hard）。
- `tags.tone: dim` のテーマは、`editor.background` の相対輝度が 0.72〜0.82 に収まる。
- 構文トークンの彩度が過剰でない（muted 0.14 / standard 0.18 / vivid 0.22）。

機械判定できない観点（全体の調和、長時間の疲れにくさ、色の意味付けの自然さ、UI 階層の分かりやすさ）は**レビューエージェント**が評価する（§6）。

## 6. 開発ワークフロー（サブエージェント並行開発）

メインセッションが**オーケストレーター**、テーマ制作は **Sonnet 5.5 のサブエージェント**、品質確認は**独立したレビューエージェント**が担当する。

### 役割

| 役割 | 実行者 | 権限・責務 |
|---|---|---|
| オーケストレーター | メインセッション | 計画、ブリーフ作成、サブエージェント起動、結果の取り込み、**PLAN.md の更新（唯一の書き手）**、共通コード（`src/roles/` `scripts/` `samples/`）の変更 |
| テーマ制作エージェント | Agent ツール、`model: "sonnet"`（Sonnet 5.5）。**テーマ 1 つにつき 1 体**、並行起動 | `src/themes/<slug>/` の中だけ書き込む。build/check を自分で回して Hard を全て通してから提出 |
| レビューエージェント | Agent ツール（新規コンテキスト、`model: "sonnet"`）。テーマごとに 1 体 | **読み取り専用**。ファイルを編集せず、判定と具体的な修正案だけを返す |

### 制作エージェントへのブリーフ（必須項目）

1. 担当 slug、コンセプト、タグ（PLAN.md §4 の行をそのまま渡す）、背景/アクセントのシード色。
2. 読むべきファイル: 本 CLAUDE.md の §2・§5、`src/palette.schema.json`、完成済みの参照テーマ 1〜2 個（構造の参考であり、**色は流用しない**）。
3. 書き込み可能範囲: `src/themes/<slug>/` のみ。共通コードの不足・不具合は**直さず報告**。
4. 完了条件: `npm run build -- --theme <slug>` と `npm run check -- --theme <slug>` が Hard 全通過、`NOTES.md` 記入、プレビュー生成済み。
5. 報告形式: 最終パレット（役割と HEX の表）、各色の意図、check の結果要約、迷った点・Soft 警告の理由。

### レビューエージェントへのブリーフ（必須項目）

- 渡すもの: slug、コンセプトとタグ、`palette.json`、check の出力、プレビュー画像（PNG を Read で参照）。
- **渡さないもの**: 制作エージェントの自己評価や説明。先入観を避け、独立して判定させる。
- 評価ルーブリック（各 1〜5 点＋根拠）:
  1. 本文・構文の可読性（コントラスト数値に出ない、字面の見分けやすさ含む）
  2. 構文色の識別性と意味付けの一貫性
  3. UI 階層（エディタ/サイドバー/タブ/ステータス/パネルの重み付け）
  4. 目の疲れにくさ（眩しさ、彩度、背景との馴染み）
  5. 色覚多様性への配慮（冗長な手掛かり）
  6. コンセプトの一貫性と他テーマとの差別化
  7. 独自性（既存人気テーマの配色に酷似していないか）
- 出力形式: `PASS` / `REVISE`、ルーブリックの点数、**直す箇所を役割名＋推奨 HEX 付きで列挙**、重大度（blocker / major / minor）。
- 判定基準: blocker が 0 かつ全項目 ≥ 3 点かつ平均 ≥ 3.8 で `PASS`。

### ループ

```
Brief → 制作 → 自己 check（Hard 全通過）→ レビュー → PASS ─→ 人間の目視確認 → Done
                                            └ REVISE → 同じ制作エージェントに修正を戻す（最大 2 往復）
                                                       └ 2 往復で PASS しなければ blocked にして人間に判断を仰ぐ
```

### 運用ルール

- 同時起動する制作エージェントは**最大 5 体**。独立したタスクは 1 メッセージで同時に起動する。
- 制作エージェント同士は互いの `src/themes/<slug>/` を読み書きしない（差別化のため、他テーマの色に引きずられない）。
- PLAN.md を更新するのはオーケストレーターのみ。サブエージェントは結果を返すだけで PLAN.md を編集しない。
- 共通基盤（`src/roles/` `scripts/`）に変更を入れたら、影響を受ける全テーマを再 build・再 check する。
- サブエージェントの作業用ファイルは**エージェントごとの専用サブディレクトリ**（例: scratchpad の `<slug>-work/`）に置かせる。共有ファイル名（`gen.mjs` 等）は並行エージェント間で上書きされ、他テーマの palette を書き換える事故が実際に起きた。
- 往復は最大 2 回が原則。レビュアーの指摘が往復ごとに食い違い収束しない場合（例: 背景の彩度を下げろ/上げろ）は、オーケストレーターが一方を選び、例外として 1 往復追加するか、条件付きで受け入れて `PLAN.md` に記録する。
- 制作エージェントは `SendMessage` で同一コンテキストに戻せる（修正往復はこれを使う）。レビューは毎回新規エージェントで、制作者の説明は渡さない。
- レビュー指摘のうち、複数テーマで繰り返すものは**共通写像と check（Soft）に還元**する（例: 隣接ロールの CVD、ANSI bright、list の段差、検索一致色）。テーマごとに直すだけでは再発する。
- 個別テーマの完成後に、**カタログ横断レビュー**（`scripts/compare.mjs` と全パレット画像）を必ず行い、似すぎた組を差別化する。単体では PASS でも、並べると同じに見えることがある。
- 最終的な「良い/好き」の判断は人間。エージェント PASS は必要条件であって十分条件ではない。

## 7. コマンド

```
npm run build [-- --theme <slug>]     # palette から themes/*.json と package.json を生成
npm run check [-- --theme <slug>] [--verbose] [--json] [--strict]   # 品質検査。Hard 失敗は非 0 終了
npm run preview [-- --theme <slug>]   # previews/<slug>-{ui,code1,code2}.png を生成（要 Google Chrome）
npm test                              # 基盤のテスト + 全テーマの Hard 検査
node scripts/color-tool.mjs <cmd>     # 色の設計補助（ヘッダ参照）
npm run package                       # vsce で .vsix を作成（P4）
```

動作確認は、VS Code の拡張機能開発ホスト（F5）または `.vsix` のインストールで実機確認する。`_` で始まる slug は非公開のフィクスチャ（`--theme _name` でのみ扱う）。ブリーフ雛形は `docs/agents/creator.md` と `docs/agents/reviewer.md`。

## 8. 規約

- slug: 小文字 ASCII のケバブケース（例: `washi`, `sorairo`）。表示名は `Hiyori <Name> Light` の形式（仮）。拡張機能名は `Hiyori`、パッケージ名は `hiyori-themes`。
- 色は `#RRGGBB`（透明度が必要な箇所のみ `#RRGGBBAA`）。パレット内で一度定義した色を役割間で使い回すより、役割ごとに意図して決める。
- JSON は 2 スペースインデント、キー順は生成スクリプトで安定化する。
- コミットは小さく、テーマ単位で。メッセージは「何のテーマ/基盤に何をしたか」を 1 行目に書く。コミットはユーザーの依頼があったときのみ行う。
- 日本語で議論・記述してよい。コード・識別子・キー名は英語。
