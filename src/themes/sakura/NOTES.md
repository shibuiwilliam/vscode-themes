# Hiyori Sakura Light

- コンセプト: 淡い桜色の背景（OKLCH C≈0.011 の低彩度ピンク）に、薔薇（accent/type）と梅紫（keyword/secondary）を載せた、やわらかく華やかなソフトコントラストのテーマ。
- 想定場面: 日中〜夕方の長時間コーディング、ドキュメント執筆。本文は 10.3:1（Hard の 7:1 は確保しつつ soft 設計）。
- 構文の流儀: keyword=梅紫、type=薔薇、function=青、string=若草、number=朱橙、constant=深い青緑、tag=モーヴ、property=スレート、regex=茶。色相を散らし、error/success と ANSI red/green は明度差で分け（red 暗め、green 明るめ）、type と variable、string と number の識別も明度差で補った（protan/deutan シミュレーションでも距離 ≥ 0.035）。
- 避けたこと: 背景の彩度を上げてピンクを強く見せること（疲れの原因）、純黒の本文、紫とピンクだけで構文を塗ること（識別性低下）。
- Soft 警告: 残していない（check は Hard 96/96, Soft 11/11）。
