# テスト

画面や保存に依存しない計算ロジック（コーデ提案、色・種類の判定、天気コード、3D仕様書など）のテストです。Node標準テストランナーだけで動きます。ビルドや外部パッケージは不要です。

## 回し方

リポジトリのルートで:

```sh
node --test "tests/*.test.js"
```

Node 18以降で動きます（確認はv24）。

## ファイル

| ファイル | 対象 |
|---|---|
| `recommend.test.js` | コーデ提案ロジック（暖かさ、色の調和、季節外れの除外など） |
| `catalog.test.js` | 色名の判定、服の種類定義、AI判別候補との一致 |
| `ai-map.test.js` | AIの判別結果の順位付けと入力値への変換 |
| `ai-policy.test.js` | 端末判定と軽量／高品質モードの決定 |
| `spec3d.test.js` | 服の種類と3D仕様書の対応、仕様書の検査 |
| `collage.test.js` | コラージュの配置計算、HTMLの無害化 |
| `weather.test.js` | 天気コードの分類と日本語名 |
| `editor.test.js` | トリミング枠の計算 |
| `helpers/load-browser.js` | `module.exports` のないファイルを仮の `window` / `self` で読み込む補助 |

## 追加するとき

- ファイル名は `tests/<対象>.test.js`。`node:test` と `node:assert/strict` を使う
- 対象が `module.exports` を持たない場合は `helpers/load-browser.js` 経由で読み込む
- アプリ側の挙動を変えるためのテストにしない。今の仕様を固定するのが目的
