# Hiyori Ichigo Light

- コンセプト: 苺の赤とヘタの緑。明るい桃白（#FFF1F4）の面に、鮮やかな苺赤（H 22）の色帯（タイトルバー・アクティビティバー・ステータスバーの 3 帯、白文字）を載せた第 3 シリーズ（pop）。
- 苺赤は帯・UI アクセント（primary/text）・keyword（太字）に絞り、type（ヘタの黄緑）と decorator（明るい黄緑）でヘタの緑を構文に出し、string は青緑寄りの緑、function は藍、number は紫、constant は濃い青、tag は桃紫、escape は赤紫、property は青、attribute/regex は琥珀・橙に散らした。
- error（#6E0447）と diff.removed は苺赤 keyword と混同しないよう、マゼンタ寄りの暗い赤紫にし、success との明度差も付けた。terminal の red/yellow/green も明度差で分離。
- 想定場面: 明るい部屋での日中作業、フロントエンド/スクリプトの編集。赤い帯で現在のウィンドウが一目で分かる。
- overrides.json の理由: 共通写像の選択系は primary（苺赤）の半透明になり、選択範囲が赤く「エラー行」に見えるため、エディタ/ターミナルの選択系のみ淡い青藍の solid に差し替え（構文色は 4:1 以上を維持）。あわせて、赤い帯の上で非アクティブなアクティビティバーのアイコンが沈まないよう `activityBar.inactiveForeground` を淡い桃（#E8B8C2）にした。
- Soft 警告は 0 件。
