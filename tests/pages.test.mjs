// The rules of tests/pages.mjs, each with the fault it is there for.
//   node --test tests/
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {anchors, appliesProblem, imagesOf, pageProblems, translationProblems} from './pages.mjs';

const says = (text, zh = false, path = 'taishanpi-3m/x.md') => pageProblems(text, path, zh).map(([n, what]) => `${n} ${what}`).join('\n');

test('personal data copied from a terminal is found, placeholders are not', () => {
  assert.match(says('a\ncd /home/zhangsan/sdk'), /^2 shows the home folder of "zhangsan"/);
  assert.match(says('BSSID 3c:6a:2c:11:90:fe'), /shows a MAC address/);
  assert.match(says(`export KEY=${'sk-'}${'a1B2'.repeat(8)}`), /API key/);
  assert.equal(says('cd /home/user/sdk and ~/workspace, XX:XX:XX:XX:XX:XX, https://example.com/home/zh/x'), '');
});

test('links to a renamed repository are found, those to the new name are not', () => {
  assert.match(says('https://github.com/gahingwoo/woa-rk3576/releases'), /it is woa-rockchip$/);
  assert.match(says('https://github.com/gahingwoo/woa-rk3576-npu'), /it is woa-rockchip-npu$/);
  assert.equal(says('https://github.com/gahingwoo/woa-rockchip-npu https://github.com/gahingwoo/wddm-mali'), '');
});

test('an address that only works without the base URL is found', () => {
  assert.match(says('<img src="/img/a.webp" />'), /starts with \//);
  assert.match(says('[x](/docs/boards)'), /links \/docs/);
  assert.equal(says('![a](/img/a.webp)\n<a href="//example.com">'), '');
});

test('a Chinese sentence on an English page is found, a quoted label is not', () => {
  assert.match(says('这个页面还没有翻译成英文'), /Chinese sentence/);
  assert.match(says('```sh\n# 将目标文件添加到编译选项中\n```'), /Chinese sentence/);
  assert.equal(says('Click "保存全部草稿并且关闭窗口" (Save all drafts)'), '');
  assert.equal(says('这个页面还没有翻译成英文', true), '');
});

test('dashes', () => assert.match(says('a \u2014 b'), /em dash/));

test('the "Applies to" line has one form in each language', () => {
  assert.equal(appliesProblem('**Applies to:** any system', false), null);
  assert.match(appliesProblem('**Applies to** any system', false), /must start with/);
  assert.match(appliesProblem('**适用于:** 任何系统', true), /must start with/);
});

test('a heading whose anchor only one language has is found', () => {
  assert.deepEqual(anchors('# Audio\n## Audio\n## Set `it` up {#setup}\n```\n## no\n```'), ['audio-1', 'setup']);
  assert.match(translationProblems('# A\n## The orders', '# 甲\n## 订单 {#orders}').join(), /no heading with \{#the-orders\}/);
  assert.deepEqual(translationProblems('# A\n## The orders', '# 甲\n## 订单 {#the-orders}'), []);
});

test('a picture or a code block missing in the translation is found', () => {
  assert.deepEqual(imagesOf("![a](/img/a.webp) require('@site/static/img/b.webp')"), ['/img/a.webp', '/img/b.webp']);
  assert.match(translationProblems('![a](/img/a.webp)', '').join(), /does not show \/img\/a\.webp/);
  assert.match(translationProblems('```\n```', '').join(), /1 code blocks in English, 0 in Chinese/);
});
