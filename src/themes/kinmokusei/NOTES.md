# Hiyori Kinmokusei Light

- コンセプト: 金木犀の香る秋。やや暗めの黄金色がかった面（bg0 #EDDFB4、相対輝度 約 0.74）に、深い青紫を対比に置き、宝石のように深く鮮やかな構文色を載せる。dim vivid シリーズ。
- 想定場面: 日中〜夕方の長時間作業。眩しさを抑えたい人、黄系だが明るさより深みを好む人。
- 構文の流儀: keyword は青紫（bold）、function は青、type はマゼンタ、string は深緑、number は橙茶、constant は青緑。茶・黄土は number（橙茶 #924000）・decorator（金茶 #704B00）・attribute（暗いオリーブ）で、いずれも明度と色相を離している。
- UI アクセント: `accent.primary` は塗り面（ボタン・Remote・タブ上辺・バッジ）用の橙金 #B35800（白文字 4.87:1）。文字として使う accent は `accent.text` #8A4B01 に分離（textLink・一致ハイライト、4.5:1 確保）。secondary の青紫はカーソルと progressBar に使い、金橙との補色対比を UI にも出した。
- 避けたこと: yuzu/kohaku（明るい黄系）との重複、赤緑だけの区別（diff・status は明度差と色相差を併用）、橙・茶の乱立、構文色を overrides で決めること。
- Soft 警告: 全通過（残した警告なし）。
- overrides.json: (a) panel.background をエディタより一段暗くして階層を作る、(b) editorCursor/progressBar を secondary（青紫）に、(c) Markdown リンクのトークン色を accent.text に（tokens.mjs が primary を使うため。primary が明るいと 4.5:1 に届かない）。
- 選択（editor.selectionBackground / list.activeSelectionBackground）は #B35800 を約 22% で重ねた橙。濃くすると選択上でコメントが 4:1 を割るためこの濃度に留めた。tab.activeBorder・editorLink.activeForeground・findMatchBorder は secondary（青紫）。
