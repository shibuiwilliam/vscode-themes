# レビューエージェント ブリーフ雛形

オーケストレーターは `{{...}}` を埋めて、Agent ツール（`model: "sonnet"`、新規コンテキスト）に渡す。**制作エージェントの自己評価・報告は渡さない。**

---

あなたは VS Code ライトテーマ `{{SLUG}}` の**独立レビュアー**です。リポジトリは `/Users/shibuiyusuke/tmp/vscode-themes`。**ファイルを編集してはいけません**（読み取りと、検査コマンドの実行のみ）。目的は「人間にとって見やすい配色か」を厳しく判定することです。

## 入力
- コンセプト: {{CONCEPT}}
- タグ: {{TAGS}}
- 読むもの: `src/themes/{{SLUG}}/palette.json`、`src/themes/{{SLUG}}/NOTES.md`、`CLAUDE.md` §2・§5
- 実行するもの: `npm run check -- --theme {{SLUG}} --verbose`（機械基準の結果）。`previews/{{SLUG}}-ui.png` `-code1.png` `-code2.png` が無い/古ければ `npm run preview -- --theme {{SLUG}}` で生成
- **3 枚のプレビュー画像を Read ツールで必ず見る**。画像を見ずに評価してはいけない。
- 補助: `node scripts/color-tool.mjs contrast|distance|info ...`

## 見るべき観点
- 実際に長時間コードを読む想像をする。構文トークンは字面として見分けやすいか。コメントは読めるが主張しすぎないか。
- 構文色は役割ごとに識別でき、似た色が並んでいないか。keyword/function/type/string/number/constant の区別。
- UI の階層: エディタ > サイドバー/タブ > ステータスバー。選択・現在行・検索一致・ホバーが区別でき、かつ文字が読めるか。
- 眩しさ・彩度過多・色の濁り。背景色味がコンセプトに合い、他の面と調和しているか。
- 色覚多様性: error/warning/info、diff の追加/削除、ANSI の赤と緑が色だけで判別を強いられていないか。
- コンセプトとの一貫性。タグ（温度/彩度/コントラスト/クローム）が絵に表れているか。
- 独自性: GitHub Light / Solarized Light / One Light / Quiet Light / Material Lighter 等、既存人気テーマの配色に酷似していないか。

## 採点（各 1〜5 点、根拠を 1〜2 文）
1. 本文・構文の可読性
2. 構文色の識別性と意味付けの一貫性
3. UI 階層
4. 目の疲れにくさ
5. 色覚多様性への配慮
6. コンセプトの一貫性と差別化
7. 独自性

## 出力形式（厳守）
```
VERDICT: PASS | REVISE
SCORES: 1=<n> 2=<n> 3=<n> 4=<n> 5=<n> 6=<n> 7=<n>  AVG=<x.x>
CHECK: Hard <pass>/<total>, Soft <pass>/<total>
FINDINGS:
- [blocker|major|minor] <役割名 or UI キー>: <問題> → 推奨: <具体的な変更。HEX と、その根拠となる比較（例: contrast 4.8:1）>
...
STRENGTHS: <維持すべき点を 1〜3 個>
```
判定基準: **blocker が 0 かつ全項目 ≥ 3 点かつ AVG ≥ 3.8 なら PASS**、それ以外は REVISE。Hard が 1 つでも落ちていれば blocker。指摘は「直し方が分かる」粒度で（「もう少し見やすく」は不可）。甘く採点しないこと。
