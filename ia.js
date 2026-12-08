// The information architecture of Wonkpedia, shared by every prototype: fields, then libraries, then each library's own categories.
window.F = [
  { id: 'ai', name: 'LLMs', k: '#8377c4', kb: '#eeebf8', line: 'Claude, and what people build on top of it.' },
  { id: 'de', name: 'Design', k: '#5c9e83', kb: '#e3f1ea', line: 'Screens, components and styles to copy, and motion to learn from.' },
  { id: 'fi', name: 'Fintech', k: '#cf8a5e', kb: '#f9ebe1', line: 'The field I work in: the companies, and what is written about them.' }];
window.L = [
  { f: 'ai', id: 'claude', name: 'Claude', full: 'The Starred Guide to Claude', role: 'Guide', leaves: ['Articles', 'Releases', 'Apps'], line: "Every article, app and release Anthropic puts out, on one map.", film: 'claude', href: 'https://claude.wonkpedia.com' },
  { f: 'ai', id: 'typesafe', name: 'TypeSafe', full: 'TypeSafe projects', role: 'Projects', leaves: ['Code', 'Agents', 'Games', 'Research', 'Creative'], line: 'GitHub projects built on TypeSafe, sorted by the field each one serves.', film: 'typesafe', href: 'https://typesafe.wonkpedia.com' },
  { f: 'de', id: 'design', name: 'Design library', full: 'Design library', role: 'Library', leaves: ['Systems', 'Components', 'Styles', 'Colour'], line: 'Screens in the manner of Apple, Airbnb and Meta. One click copies a design.', film: 'design', href: 'https://design.wonkpedia.com' },
  { f: 'de', id: 'motion', name: 'Motion graphics', full: 'Motion graphics library', role: 'Library', leaves: ['Explainers', 'Promos', 'Reels', 'Maths', 'UI motion', 'Editing'], line: '713 open-source projects that make motion graphics and video with Claude, from explainers to social reels.', film: 'motion', href: 'https://motion.wonkpedia.com' },
  { f: 'fi', id: 'phonepe', name: 'PhonePe', full: 'PhonePe', role: 'Companies', leaves: ['Positioning', 'Right to win', 'Brand funnel', 'Advisory'], line: "A study of PhonePe's investing business, in four parts.", film: 'phonepe', href: 'https://phonepe.wonkpedia.com' },
  { f: 'fi', id: 'wealth', name: 'Wealth Tech Library', full: 'Wealth Tech Library', role: 'Articles', leaves: ['Broking', 'Mutual funds', 'Wealth', 'Payments', 'Regulation'], line: 'Stories on broking, wealth and payments in India, by company and theme.', film: 'wealth', href: 'https://wealthtech.wonkpedia.com' }];
window.fieldOf = id => F.find(x => x.id === id);
window.vid = l => l.film ? `<video muted loop playsinline autoplay preload="auto" poster="media/${l.film}.jpg" src="media/${l.film}.mp4"></video>` : `<span class="being">Being built</span>`;
const IC = { ai: '<path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5"/>', de: '<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.3"/><circle cx="12" cy="7.5" r="1.3"/><circle cx="15.5" cy="10" r="1.3"/><path d="M12 21a3 3 0 0 1 0-6h2a3 3 0 0 0 3-3"/>', fi: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>' };
window.tile = (s, z) => `<span class="tile" style="--k:${fieldOf(s).k}"><svg viewBox="0 0 24 24" width="${z || 18}" height="${z || 18}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[s]}</svg></span>`;
// the shared frame: top bar with field tabs, the letter, a slot for the map, the ring, and the sections below
window.frame = (mapHtml) => {
  document.body.innerHTML = `<header class="top"><a class="mark" href="#">Wonkpedia</a><nav class="fields">${F.map(f => `<a class="ftab" href="#f-${f.id}">${tile(f.id, 16)}${f.name}</a>`).join('')}</nav><a class="idx" href="#all">Index</a></header>
  <section class="hero"><div class="say"><h1>A <a class="wonk" href="https://en.wiktionary.org/wiki/wonk" target="_blank" rel="noopener" data-def="wonk, noun: someone who studies a subject in great and careful detail.">wonk</a> wants the whole of a subject, laid out in order.</h1>
  <p>When something I care about is in pieces, I draw the map. Here are the maps of LLMs, design and fintech, and how they connect.</p></div><div class="mapwrap" id="map">${mapHtml}</div></section>
  <section class="ringsec"><div class="ringhead"><h2>Walk round the libraries</h2><div class="chips" id="chips"></div><div class="ctl"><button class="rb" data-r="-1" aria-label="Turn left">‹</button><button class="rb spin" data-r="spin" aria-label="Spin the ring">⟳</button><button class="rb" data-r="1" aria-label="Turn right">›</button></div></div><div class="ringstage" id="rs"><div class="ring" id="ring"></div></div></section>
  ${F.map(f => `<section class="fsec" id="f-${f.id}" style="--k:${f.k};--kb:${f.kb}"><div class="fhead">${tile(f.id, 22)}<h2>${f.name}</h2><p>${f.line}</p></div><div class="libs">${L.filter(l => l.f === f.id).map(l => `<a class="lib" id="l-${l.id}" ${l.href ? `href="${l.href}"` : ''}><div class="scr">${vid(l)}</div><div class="lt"><span class="role">${l.role}</span><h3>${l.full}</h3><p>${l.line}</p><div class="leaves">${l.leaves.map(x => `<span>${x}</span>`).join('')}</div>${l.href ? `<span class="go">Open</span>` : `<span class="soon">Being built</span>`}</div></a>`).join('')}</div></section>`).join('')}
  <section class="all" id="all"><h2>Every library</h2><div class="allg">${F.map(f => `<div class="grp" style="--k:${f.k}"><h3>${tile(f.id)}${f.name}</h3>${L.filter(l => l.f === f.id).map(l => `<a ${l.href ? `href="${l.href}"` : ''}>${l.full}<i>${l.role}</i></a>`).join('')}</div>`).join('')}</div></section>`;
  ring();
};
// the ring: films on a turning ring, with turn-left, spin and turn-right buttons, field chips, drag and a slow drift
function ring() {
  const el = document.getElementById('ring'), N = L.length, R = innerWidth < 860 ? 330 : 560; let ang = 0, sel = null, drag = null, idle = 0;
  el.innerHTML = L.map((l, i) => { const f = fieldOf(l.f); return `<a class="card" style="--k:${f.k};transform:rotateY(${i * 360 / N}deg) translateZ(${R}px)" ${l.href ? `href="${l.href}"` : ''} data-f="${l.f}"><div class="scr">${vid(l)}</div><div class="cap"><i></i>${l.full}<small>${f.name}</small></div></a>` }).join('');
  document.getElementById('chips').innerHTML = `<button aria-pressed="true" data-f="">All</button>` + F.map(f => `<button data-f="${f.id}"><i style="background:${f.k}"></i>${f.name}</button>`).join('');
  const set = () => el.style.transform = `translateZ(-${R}px) rotateY(${ang}deg)`; set();
  document.querySelector('.ringsec').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; idle = Date.now();
    if (b.dataset.r === 'spin') { el.classList.add('spun'); ang -= 360; set(); setTimeout(() => el.classList.remove('spun'), 1700) }
    else if (b.dataset.r) { ang -= +b.dataset.r * 360 / N; set() }
    else if ('f' in b.dataset) { sel = b.dataset.f || null; document.querySelectorAll('#chips button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); document.querySelectorAll('.card').forEach(c => c.classList.toggle('dim', !!sel && c.dataset.f !== sel)); if (sel) { ang = -L.findIndex(l => l.f === sel) * 360 / N - 30; set() } } });
  const st = document.getElementById('rs'); st.addEventListener('pointerdown', e => { drag = e.clientX; el.style.transition = 'none'; idle = Date.now() });
  addEventListener('pointerup', () => { if (drag !== null) { drag = null; el.style.transition = '' } }); addEventListener('pointermove', e => { if (drag === null) return; ang += (e.clientX - drag) * 0.25; drag = e.clientX; set() });
  setInterval(() => { if (drag === null && !sel && Date.now() - idle > 6000) { ang -= 360 / N; set() } }, 4000);
  window.turnTo = id => { const i = L.findIndex(l => l.id === id || l.f === id); if (i >= 0) { ang = -i * 360 / N; set(); idle = Date.now() } };
}
