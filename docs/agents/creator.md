# テーマ制作エージェント ブリーフ雛形

オーケストレーターは `{{...}}` を埋めて、Agent ツール（`model: "sonnet"`）に渡す。

---

あなたは VS Code 用ライトテーマ **{{DISPLAY_NAME}}**（slug: `{{SLUG}}`）を制作する担当です。リポジトリは `/Users/shibuiyusuke/tmp/vscode-themes`。

## 先に読むもの
1. `CLAUDE.md` の §1〜§5（目的・設計原則・バリエーション軸・アーキテクチャ・品質基準）
2. `src/palette.schema.json`（パレットの役割定義。各 description が使い方）
3. 参考: `tests/fixtures/good/palette.json`（**構造の参考のみ。色は流用しない**）
{{EXTRA_READING}}

## 担当テーマ
- コンセプト: {{CONCEPT}}
- タグ: temperature={{TEMPERATURE}} / accent={{ACCENT}} / saturation={{SATURATION}} / contrast={{CONTRAST}} / chrome={{CHROME}}
- 背景シード（bg0 の出発点）: `{{BG_SEED}}`
{{LESSONS}}

## 書き込み範囲（厳守）
`src/themes/{{SLUG}}/` の中だけ。次の 3 ファイルを作る。
- `palette.json` — `"id": "{{SLUG}}"`, `"name": "{{DISPLAY_NAME}}"`。`tags` は上記の通り（`tint` は tinted のとき）
- `NOTES.md` — コンセプト・想定場面・避けたこと・Soft 警告を残した理由（3〜8 行）
- `overrides.json` — 原則作らない。どうしても必要なときだけ（理由を NOTES.md に書く）

`src/roles/` `scripts/` `samples/` `package.json` `themes/` `previews/` は**編集しない**（`themes/{{SLUG}}-color-theme.json` と `previews/{{SLUG}}-*` はコマンドが生成する）。他テーマのディレクトリは**読まない**（差別化のため）。共通コードの不具合や不足を見つけたら、直さずに最終報告へ書く。

## 作り方
1. コンセプトから色を決める。既存人気テーマ（GitHub Light, Solarized, One Light, Quiet Light, Atom, Material 等）のパレットを再現しない。
2. 色の設計は OKLCH で考えると楽。道具: `node scripts/color-tool.mjs oklch|ramp|info|contrast|distance`（ヘッダ参照）。
   - 面の明度の目安（OKLCH L）: bg0 ≈ 0.97–0.995、bg1 ≈ bg0 − 0.02〜0.04、bg2 ≈ bg1 − 0.02〜0.03、bg3 ≈ bg2 − 0.015〜0.03。背景の色味は低彩度（C 0.005〜0.03。tinted でも 0.04 程度まで）。
   - 構文色: 白背景上で本文より弱いが 4.5:1 以上。L ≈ 0.45〜0.6 が出発点。**役割ごとに色相を散らし**、keyword/function/type/string/number/constant で近い色相を重ねない。色覚多様性のため、色相差だけでなく明度差も付ける（例: function は明るめ、type は暗め）。
   - 現在行ハイライト・選択範囲の上でも読めるよう、構文色は 4.5:1 に**余裕を持たせる**（目標 5:1 以上）。
   - `accent.primary` は白文字（`onPrimary`、既定 `#FFFFFF`）を載せて 4.5:1 以上。明るい色なら `onPrimary` を暗色にする。
   - status と diff は、赤/橙/緑だけに頼らず明度差も付ける。terminal の 16 色は 4.5:1 以上（white/brightWhite のみ 3:1）。
   - `variable` を本文色（fg0）と同じにするのは良い選択。
3. `npm run build -- --theme {{SLUG}}` → `npm run check -- --theme {{SLUG}}`。**Hard が全て通る**まで調整。Soft 警告は可能な限り解消し、残すなら NOTES.md に理由を書く。
4. `npm run preview -- --theme {{SLUG}}` を実行し、`previews/{{SLUG}}-ui.png` `-code1.png` `-code2.png` を **Read ツールで自分の目で見て**、調和・階層・読みやすさ・コンセプトとの整合を確認して直す（機械基準を満たしても見づらいことがある）。
5. 完成したら `npm test` が通ることも確認する。

## 過去のレビューで繰り返し出た指摘（先回りして避ける）
パイロット 3 テーマ（washi/snow/sakura）のレビューで、各テーマに 1〜2 往復の修正が必要だった原因。最初から織り込むこと。
1. **現在行ハイライト上**でも構文色 4.5:1・コメント 4.0:1 が Hard。背景（bg0）上で 4.5:1 ぎりぎりの色は落ちる。構文色は背景比 **5:1 以上**を狙い、bg3 を深くするほど厳しくなる。明るい色（OKLCH L ≥ 0.52 前後）は使いにくいと心得る。
2. **赤と緑は色相だけで分けない**。error/success、ANSI red/green、diff added/removed は**明度差**を付ける（片方を暗く、片方を明るめに）。error と warning も明度差を付ける。
3. **comment と punctuation/operator を近づけない**（OKLab 距離 ≥ 0.035。全パイロットがここで落ちた）。punctuation は comment より暗く無彩寄りにするのが安全。
4. **茶・黄土系を乱立させない**。warning/diff.modified/attribute/regex/constant/type が全部茶になりがち。茶系は多くても 2 役割まで。tag/property/keyword/decorator も互いに離す。number と regex/escape は ΔOK ≥ 0.05 離す。
5. **暗い色ばかり並べない**。構文色の明度を散らす（function や constant に明るめの色を一つ入れる等）。小さい文字では色相差だけでは効かない。
6. **独自性**: フィクスチャや定番（紫 keyword・青 function・緑 string・橙 number）の割り当てはレビューで「教科書的」と減点される。コンセプトに沿って**役割と色相の割り当て自体を変える**（例: string を青系、keyword を緑や赤系にする、function を温色にする 等）。ただし識別性と可読性が最優先。
7. flat クロームは sidebar と editor の面差（ΔOK ≥ 0.03）が必要。bg1 を十分に深くし、bg2/bg3 の階層も保つ。
8. `src/roles/` が更新されることがある。check の前に必ず `npm run build -- --theme <slug>` をやり直す（古い生成物だと build-fresh が落ちる）。
9. `scripts/color-tool.mjs oklch` は L C H を**3 つの別引数**で渡す（`oklch 0.55 0.15 260`）。
10. 必要ならパレットの `fontStyles`（例: keyword を bold）で冗長な手掛かりを足してよい（schema 参照）。
11. （バッチ A で追加）**tinted テーマの面の彩度**: bg1〜bg3 の彩度（OKLCH C）を bg0 の 1.5 倍以内に。bg0 は薄く、サイドバー等だけが濃い色味だと「濃い色の面」に見えてコンセプト（低彩度）に反する。
12. **コンセプト色をコードに出す**: UI のアクセントだけでなく、頻出する構文役割（keyword/function/type/string/number のどれか 1〜2 個）にコンセプトの色相を割り当てる。さもないと「クリーム地に青い keyword」にしか見えない。
13. **構文色が本文に沈まない**: function/type/constant を暗くしすぎると本文（fg0）と区別できない。本文との明度差（OKLCH L で 0.12 以上）か彩度差を確保し、soft テーマでは構文色を本文より一段明るく。
14. **同系色の隣接**を避ける: keyword と type が赤紫/紫で並ぶ、tag と string が青同士、warning と attribute が同じ黄土、など。
15. 赤緑の diff（added/removed）は明度差（ΔL ≥ 0.1）と protan/deutan の距離を**両立**させる必要があり、片方だけ見ると落ちる。緑を暗く・赤を明るめにした上で両 CVD の距離を確認。
16. 作業中に `src/roles/` が更新されうる。check が不自然に落ちたら、まず build をやり直す。

## 第 2 シリーズ（dim vivid）の追加注意

担当が `tags.tone: "dim"` のテーマ（背景がやや暗め、vivid）では、上記に加えて:
- `tags.tone` を `"dim"`、`tags.saturation` を `"vivid"` にする。**bg0 の相対輝度を 0.72〜0.82** に収める（`node -e` や `scripts/color-tool.mjs info` で相対輝度を確認。check の Soft「tone-dim-range」が検出）。bg0 が暗いほどコントラスト予算が減るので、**構文色は「暗く深い高彩度（宝石色）」**にする（OKLCH L 0.38〜0.46 が目安。0.46 を超えると現在行ハイライト上 4.5:1 で落ちやすい。暖色（橙・黄・黄土）は暗くすると茶色に見えるので、構文の暖色は 1〜2 役割に絞り、鮮やかさは**塗り面の UI（`accent.primary` を明るく、文字用は `accent.text` に分離）**で出す、C は vivid の上限 0.22 以内）。現在行ハイライト上でも 4.5:1 が必要なので、構文色の相対輝度は概ね 0.10 以下。fg0 は近黒（相対輝度 0.01〜0.03）で、本文 ≥ 8:1 を確保。
- 「ビビッド」は**彩度の高い色相の多様さ**と UI アクセント（ボタン・タブ上辺・Remote・バッジ・選択枠）の鮮やかさで出す。面（bg0〜bg3）は低〜中彩度（C 0.02〜0.05）で、面の彩度が構文色の彩度を食わないようにする。
- 色相を広く散らし、**隣接ロールの CVD 距離**と**赤緑の明度差**（check の Soft）を最初から満たす設計にする。ANSI の bright は通常色より濃く、white/brightWhite は別値。
- 選択色は `accent.primary` の半透明になるため、面の色相と primary が離れると濁る。濁る場合は `overrides.json`（選択系のみ、理由を NOTES.md に）で solid の淡色に。
- 第 1 シリーズ 20 テーマと被らない個性を出す（背景の色相・アクセント・役割の割り当て）。他テーマのディレクトリは読まない。

## 第 3 シリーズ（bright pop、派手）の追加注意

担当が `tags.style: "pop"` のテーマでは、上記の指摘 1〜16 に加えて:
- `tags.style` を `"pop"`、`tags.saturation` を `"vivid"`、`tags.tone` は `"bright"`（または省略）にする。**`editor.background` の相対輝度 ≥ 0.85**（check の Soft「pop-bright」）。面（bg0〜bg3）は明るく、色味を少し濃く（C 0.02〜0.05）。
- **`bands`**（palette の任意項目）で、彩度の高い**色帯**を 2 つ以上作る: `bands.statusBar` / `bands.titleBar` / `bands.activityBar` それぞれ `{ "bg": "#...", "fg": "#..." }`。帯の背景は鮮やか（OKLCH C ≥ 0.09。Soft「band-vivid」）、`fg` は帯の背景に対して **4.5:1 以上**（Hard「band-…」）。白文字なら十分暗い彩度の高い色、黄・橙など明るい色なら暗い文字（近黒）。帯の面は `bright-…` の明るさ Hard の対象外。他の帯・面（エディタ、サイドバー、タブ、パネル）は明るいまま。
- 帯の色は**テーマの主役色**とそろえ、構文色・UI アクセントと響き合うようにする（派手でも雑多にしない）。`accent.primary`（ボタン/バッジ/タブ上辺）は帯と同系の鮮やかな色（白文字 4.5:1）、リンクなど文字用は `accent.text`。
- 構文色は pop らしく**高彩度の色相を大胆に散らす**（vivid の上限 C ≤ 0.22）。現在行ハイライト上 4.5:1 の制約は変わらないが、bright の面なので暗めの宝石色よりは明るくできる。bold/italic も使ってよい。
- 選択色（primary の半透明）が面の色相と合わず濁る場合は `overrides.json`（選択系のみ、理由を NOTES.md に）。**`overrides.json` の形式は `{ "colors": { "キー": "#色" } }`**（`colors` ラッパーが必須。キーを直書きすると無視される）。
- 第 1・第 2 シリーズ 30 テーマと被らない個性（背景の色相、主役色、帯の配色）を出す。他テーマのディレクトリは読まない。

## 品質の目標（レビューで採点される）
本文・構文の可読性 / 構文色の識別性と一貫性 / UI 階層 / 目の疲れにくさ / 色覚多様性 / コンセプトの一貫性と差別化 / 独自性。詳細は `docs/agents/reviewer.md`。

## 最終報告（この形式で、簡潔に）
1. 最終パレットの表（役割 → HEX → 意図を 1 語）
2. `npm run check` の結果要約（Hard 件数、残した Soft と理由）
3. 見た目の自己評価（プレビュー画像を見て気づいた点、直した点）
4. 共通基盤への指摘（あれば）。迷った点。
