# Changelog

## 0.3.0 — 2026-12-22

第 3 シリーズ「bright pop」10 テーマを追加（面は明るく＝相対輝度 0.85 以上、配色はビビッドで派手。派手さは構文色に加え、ステータスバー/タイトルバー/アクティビティバーの彩度の高い色帯で出す）。

- 追加: kingyo, soda, ichigo, mikan, sumire, melon, kujaku, himawari, neon, aurora
- パレットに任意項目を追加: `tags.style`（classic/pop）、`bands`（色帯。帯上の文字は 4.5:1 を Hard 検査）
- 共通写像の修正: 色帯の上の Remote 表示を、白文字 4.5:1 になるまで自動で暗くする
- 品質検査の拡張: 帯のコントラスト（Hard）・彩度（Soft）、pop テーマの明るさと帯数（Soft）

## 0.2.0 — 2026-12-22

第 2 シリーズ「dim vivid」10 テーマを追加（背景をやや暗くした＝相対輝度 0.72〜0.82、ビビッドな配色のライトテーマ。ダークテーマではない）。

- 追加: kaede, kinmokusei, shinryoku, umi, aizome, budo, hanabi, kuri, tsubaki, ishi
- パレットに任意項目を追加: `tags.tone`（bright/dim）、`accent.text`（リンクや一致ハイライトなど文字用の accent を、塗り面用の `accent.primary` から分離）
- 品質検査の拡張: 隣接ロールの色覚距離、ANSI bright の分離、list の段差、dim の輝度レンジ
- 共通写像の修正: 検索一致を固定の蛍光黄に、TextMate の `fontStyle` を全ルールで明示（演算子の太字化・CSS プロパティの斜体化を解消）、Markdown リンクも `accent.text` を使用

## 0.1.0 — 2026-12-22

初回リリース。明るい配色の VS Code ライトテーマ 20 種。

- 追加: washi, snow, sakura, matcha, sorairo, yuzu, fuji, hyoga, dune, noon, kasumi, ramune, kohaku, seiji, akane, sumi, ruri, tsutsuji, sango, wakaba
- すべてのテーマがパレット JSON から生成され、Hard 品質基準（本文 7:1、構文 4.5:1、現在行ハイライト上でも 4.5:1、UI テキスト 4.5:1 など）を機械検査で通過
- 色覚シミュレーション（1 型・2 型）で主要な構文役割、status、diff、ANSI の識別性を検査
