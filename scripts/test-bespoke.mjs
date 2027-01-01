import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('..' + path, import.meta.url), 'utf8');

for (const [home, page, alt, label, name, contact] of [
  ['/', '/egyedi-projektek/', '/en/bespoke-projects/', 'Egyedi projektek', 'Egyedi projekt', '/kapcsolat/'],
  ['/en/', '/en/bespoke-projects/', '/egyedi-projektek/', 'Bespoke projects', 'Bespoke project', '/en/contact/'],
]) {
  test(page + ' is last in the services menu on desktop and mobile', () => {
    const menus = read(home + 'index.html').split(`href="${page}">${label}</a>`);
    assert.equal(menus.length, 3);
    for(const tail of menus.slice(1)) assert.match(tail, /^\s*<\/div><\/details>/);
    assert.ok(read(contact + 'index.html').includes(`<option>${name}</option>`));
  });
  test(page + ' has linked photo credits, a fixed enquiry type and a translated counterpart', () => {
    const html = read(page + 'index.html');
    assert.ok(html.includes('https://urbanflipstudio.com'+alt));
    assert.ok(read('/sitemap.xml').includes('<loc>https://urbanflipstudio.com'+page+'</loc>'));
    assert.ok(html.includes(`name="szolgaltatas" value="${name}"`));
    assert.ok(html.includes('id="erdeklodes"') && html.includes('href="#erdeklodes"'));
    assert.match(html,/commons\.wikimedia\.org\/wiki\/File:/);
    assert.match(html,/creativecommons\.org\/licenses\/by-sa\/2\.5\/hu/);
    assert.match(html,/unsplash\.com\/photos\//);
    assert.equal((html.match(/<h1\b/g)||[]).length,1);
  });
}
