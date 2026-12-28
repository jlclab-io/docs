// Which Armbian images the pages offer, with made-up releases.
//   node --test tests/
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {desktopRows, newestImages} from '../src/lib/armbian-images.mjs';

const release = (tag, date, files, prerelease = false) => ({
  tag_name: tag, html_url: `https://example.com/${tag}`, published_at: date, prerelease, draft: false,
  assets: files.map((f) => ({name: `Armbian_community_${tag}_${f}`, size: 1000, state: 'uploaded', browser_download_url: `https://example.com/${tag}/${f}`})),
});
const rows = (board) => desktopRows(board.images).map((r) => [r.desktop, `${r.best.codename} ${r.best.branch}`, ...r.others.map((o) => `${o.codename} ${o.branch}`)]);

const ALL = ['Lckfb-taishanpi_resolute_edge_7.4.0_gnome_desktop.img.xz', 'Lckfb-taishanpi-3m_trixie_vendor_6.1.172_minimal.img.xz', 'Lckfb-taishanpi-4m_trixie_vendor_6.1.172_minimal.img.xz'];

test('a normal release goes before a newer pre-release', () => {
  const b = newestImages([release('3', '2027-01-03', ALL, true), release('1', '2027-01-01', ALL), release('2', '2027-01-02', ALL)]);
  assert.deepEqual(Object.values(b).map((x) => x.tag), ['2', '2', '2']);
});

test('a release without one board: that board keeps the newest one that has it', () => {
  const b = newestImages([release('2', '2027-01-02', ALL.slice(0, 2)), release('1', '2027-01-01', ALL)]);
  assert.deepEqual([b['lckfb-taishanpi'].tag, b['lckfb-taishanpi-3m'].tag, b['lckfb-taishanpi-4m'].tag], ['2', '2', '1']);
});

test('a pre-release is taken when no normal release has the board', () => {
  const b = newestImages([release('2', '2027-01-02', ALL, true), release('1', '2027-01-01', ALL.slice(0, 2))]);
  assert.deepEqual([b['lckfb-taishanpi-3m'].tag, b['lckfb-taishanpi-4m'].tag, b['lckfb-taishanpi-4m'].prerelease], ['1', '2', true]);
});

test('a board that no release has is left out', () => {
  assert.deepEqual(Object.keys(newestImages([release('1', '2027-01-01', ALL.slice(0, 1))])), ['lckfb-taishanpi']);
});

test('vendor and edge of one desktop: mainline is recommended, vendor is the second link', () => {
  const b = newestImages([release('1', '2027-01-01', [
    'Lckfb-taishanpi-4m_resolute_vendor_6.1.172_gnome_desktop.img.xz',
    'Lckfb-taishanpi-4m_resolute_edge_7.4.0_gnome_desktop.img.xz',
    'Lckfb-taishanpi-4m_resolute_vendor_6.1.172_kde-plasma_desktop.img.xz',
    'Lckfb-taishanpi-4m_resolute_vendor_6.1.172_minimal.img.xz',
    'Lckfb-taishanpi-4m_trixie_vendor_6.1.172_minimal.img.xz',
    'Lckfb-taishanpi-4m_trixie_edge_7.4.0_minimal.img.xz',
  ])]);
  assert.deepEqual(rows(b['lckfb-taishanpi-4m']), [
    ['gnome', 'resolute edge', 'resolute vendor'],
    ['kde-plasma', 'resolute vendor'],
    [null, 'trixie edge', 'trixie vendor'],
  ]);
});

test('current is mainline too; a desktop, distribution and kernel branch nobody knows are shown', () => {
  const b = newestImages([release('1', '2027-01-01', [
    'Lckfb-taishanpi_trixie_current_6.18.68_minimal.img.xz',
    'Lckfb-taishanpi_newname_vendor_6.1.172_cosmic_desktop.img.xz',
    'Lckfb-taishanpi_newname_current_6.18.68_cosmic_desktop.img.xz',
    'Lckfb-taishanpi_newname_other_9.9_xfce_desktop.img.xz',
    'Lckfb-taishanpi_trixie_current_6.18.68_minimal-homeassistant.img.xz',
    'Lckfb-taishanpi_trixie_current_6.18.68_minimal.img.xz.sha',
  ])]);
  assert.deepEqual(rows(b['lckfb-taishanpi']), [
    ['cosmic', 'newname current', 'newname vendor'],
    ['xfce', 'newname other'],
    [null, 'trixie current'],
  ]);
});
