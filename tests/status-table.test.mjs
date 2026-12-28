// The Windows status table of woa-rockchip, in the forms it had.
//   node --test tests/
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {boardStatus, mergeStatus, statusPages} from '../scripts/status-table.mjs';

const URL_EN = 'https://github.com/x/y/blob/main/docs/status.md';
const NOW = `# What works

| Board | Chip |
|---|---|
| TaishanPi 3M | RK3576 |

| | CM5-IO | [TaishanPi 3M](a.md) | TaishanPi 4M |
|---|---|---|---|
| Ethernet | yes | yes | yes |
| NVMe | yes | - | yes <sup>1</sup> |
| Encoder | no | partly <sup>2, 3</sup> | no |
| Both screens | - | not tried <sup>1</sup> | yes |

1. Never tried here.
2. See [encoder](video.md#on).
3. Needs *this*.
`;
const ZH = NOW.replace('Ethernet', '以太网').replace('partly', '部分').replace('not tried', '没试过').replace('Needs *this*.', '需要*这个*。');

test('today: a separate page, numbered notes, no heading of its own', () => {
  assert.deepEqual(boardStatus(NOW, 'TaishanPi 3M', URL_EN)[2], {
    feature: 'Encoder', status: 'partly',
    note: 'See [encoder](https://github.com/x/y/blob/main/docs/video.md#on). Needs *this*.',
  });
});

test('before: under a heading of the README, with columns for driver and note', () => {
  const md = '### RK3576 boards\n\ntext\n\n| Feature | Driver | CM5-IO | TaishanPi 3M | Note |\n|---|---|---|---|---|\n| USB-C | inbox | n/a | board-tested | [at power-on](docs/usb.md) |\n';
  assert.deepEqual(boardStatus(md, 'TaishanPi 3M', 'https://github.com/x/y/blob/main/README.md'),
    [{feature: 'USB-C', status: 'board-tested', note: '[at power-on](https://github.com/x/y/blob/main/docs/usb.md)'}]);
});

test('a page without the board in a header has no status', () => {
  assert.equal(boardStatus('| Board | Chip |\n|---|---|\n| TaishanPi 3M | RK3576 |\n', 'TaishanPi 3M', URL_EN), null);
});

test('missing parts are dropped, what nobody tried is "no result"', () => {
  const {paired, rows} = mergeStatus(boardStatus(NOW, 'TaishanPi 3M', URL_EN), boardStatus(ZH, 'TaishanPi 3M', URL_EN));
  assert.equal(paired, true);
  assert.deepEqual(rows.map((r) => [r.feature.zh, r.status.en, r.status.zh]), [['以太网', 'yes', 'yes'], ['Encoder', 'partly', '部分'], ['Both screens', 'no result', '没有结果']]);
  assert.equal(rows[2].note.en, '');
});

test('"work in progress" is "partly" in both languages', () => {
  const row = (status) => [{feature: 'NPU', status, note: ''}];
  assert.deepEqual(mergeStatus(row('work in progress'), row('开发中')).rows[0].status, {en: 'partly', zh: '部分'});
});

test('a Chinese table with other rows is not used', () => {
  const en = boardStatus(NOW, 'TaishanPi 3M', URL_EN);
  const {paired, rows} = mergeStatus(en, boardStatus(ZH, 'TaishanPi 3M', URL_EN).slice(1));
  assert.equal(paired, false);
  assert.equal(rows[0].feature.zh, 'Ethernet');
});

test('the status page is found by the README link', () => {
  assert.deepEqual(statusPages('**[What works](docs/status.md)** [x](https://a.b/status.md) [y](docs/INSTALL.md) [z](./docs/board-status.md#a)'), ['docs/status.md', 'docs/board-status.md']);
});
