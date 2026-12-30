// module.exports を持たないブラウザ用スクリプトを、仮の window / self を渡して読み込む
// (対象のコードは変更しない。読み込み時に DOM などへ触れないファイルだけに使える)
const fs = require('node:fs');
const path = require('node:path');

module.exports = function loadBrowser(file) {
  const src = fs.readFileSync(path.join(__dirname, '../..', file), 'utf8');
  const win = {};
  new Function('window', 'self', src)(win, win);
  return win;
};
