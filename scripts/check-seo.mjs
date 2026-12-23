// 빌드 뒤 자동 검사(postbuild). 검색에 나가는 쪽마다 제목·설명 길이, 겹침, h1, 그림 설명을 봐요. 하나라도 걸리면 빌드가 멈춰서 올라가지 않아요.
// 까닭: 빙 "too short" 경고가 12/11, 12/19, 12/23에 새 글·새 쪽에서 다시 생겼어요. 빙 기준 설명 150자 이상, 제목은 짧다고 걸린 것이 9~16자.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
const DIST = process.argv[2] || 'dist', MIN_TITLE = 25, MIN_DESC = 150;
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.html') ? [join(d, e.name)] : []));
const un = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
const bad = [], titles = new Map(), descs = new Map(), dead = new Map(); let n = 0;
for (const f of walk(DIST)) {
	const s = readFileSync(f, 'utf8'), p = '/' + relative(DIST, f).split(sep).join('/').replace(/index\.html$/, '');
	if (p === '/404.html' || /http-equiv="refresh"/i.test(s) || /<meta[^>]+name="robots"[^>]+noindex/i.test(s) || !/<title/i.test(s)) continue;
	n++;
	const t = un(s.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? ''), d = un(s.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i)?.[1] ?? '');
	const body = s.replace(/<(script|style|template|noscript)\b[\s\S]*?<\/\1>/gi, '');
	for (const m of body.matchAll(/<a\b[^>]*\bhref="(\/(?!\/)[^"#?]*)/gi)) {
		const h = decodeURI(un(m[1])), q = join(DIST, h);
		if (!existsSync(h.endsWith('/') ? join(q, 'index.html') : q) && !existsSync(q + '.html') && !existsSync(join(q, 'index.html'))) dead.set(h, p);
	}
	if ([...t].length < MIN_TITLE) bad.push(`${p} 제목 ${[...t].length}자(${MIN_TITLE}자 이상): ${t}`);
	if ([...d].length < MIN_DESC) bad.push(`${p} 설명 ${[...d].length}자(${MIN_DESC}자 이상)`);
	const h1 = (body.match(/<h1\b/gi) || []).length; if (h1 !== 1) bad.push(`${p} h1 ${h1}개(1개여야 해요)`);
	const noAlt = (body.match(/<img\b[^>]*>/gi) || []).filter((x) => !/\balt(=|\s|>|\/)/i.test(x)).length; if (noAlt) bad.push(`${p} 설명(alt) 없는 그림 ${noAlt}개`);
	if (titles.has(t)) bad.push(`${p} 제목이 ${titles.get(t)} 와 같아요`); else titles.set(t, p);
	if (d && descs.has(d)) bad.push(`${p} 설명이 ${descs.get(d)} 와 같아요`); else descs.set(d, p);
}
for (const [h, p] of dead) bad.push(`${p} 안 열리는 링크: ${h}`);
if (bad.length) { console.error(`검색 검사: ${n}쪽 가운데 고칠 곳 ${bad.length}개\n- ` + bad.join('\n- ')); process.exit(1); }
console.log(`검색 검사 통과: ${n}쪽(제목 ${MIN_TITLE}자·설명 ${MIN_DESC}자 이상, 겹침 없음)`);
