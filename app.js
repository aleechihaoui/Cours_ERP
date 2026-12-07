{
const BOOK = window.BOOK, GLO = window.GLOSSARY, QUIZ = window.QUIZ;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => (Math.round(n * 100) / 100).toLocaleString('fr-FR');
const RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const flat = [];
BOOK.forEach((c, ci) => c.pages.forEach((p, pi) => flat.push({ c, ci, p, pi })));
let cur = 0, seen = new Set(), timer = null;
try { JSON.parse(localStorage.getItem('erp-seen') || '[]').forEach(i => seen.add(i)); } catch (e) {}
const save = () => { try { localStorage.setItem('erp-seen', JSON.stringify([...seen])); } catch (e) {} };

/* ---------- small helpers for figures ---------- */
const node = (t, d, cls) => `<div class="node ${cls || ''}"><b>${t}</b>${d ? `<small>${d}</small>` : ''}</div>`;
function lineHTML(posts, opts) {
  // posts: [{n, sub, cls, pile, pileLab}] ; draws MP → posts → PF
  const o = opts || {};
  let h = `<div class="line"><div class="post"><div class="pile"></div><div class="bx"><b>MP</b>${o.inLab || 'Matière'}</div></div>`;
  posts.forEach(p => {
    h += `<span class="flowarrow">→</span><div class="post ${p.cls || ''}"><div class="pile">${p.pile ? `<i style="height:${Math.min(56, p.pile)}px"></i><s>${p.pileLab || ''}</s>` : ''}</div><div class="bx"><b>${p.n}</b>${p.sub || ''}</div></div>`;
  });
  h += `<span class="flowarrow">→</span><div class="post ok"><div class="pile"></div><div class="bx"><b>PF</b>${o.outLab || 'Sortie'}</div></div></div>`;
  return h;
}
const meter = (pct, hot) => `<div class="meter ${hot ? 'hot' : ''}"><b style="width:${Math.max(0, Math.min(100, pct))}%"></b></div>`;
const seg = (items, active, name) => `<div class="seg" role="group" aria-label="${name || 'Choix'}">${items.map((t, i) => `<button type="button" data-i="${i}" aria-pressed="${i === active}">${t}</button>`).join('')}</div>`;
function bindSeg(el, fn) { el.querySelectorAll('.seg button').forEach(b => b.onclick = () => { el.querySelectorAll('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b)); fn(+b.dataset.i); }); }

/* ---------- figure renderers: each returns {n, show(i)} ; n=0 means interactive ---------- */
const R = {};
R.steps = (v, st, ui) => {
  const it = v.items;
  let h = '';
  if (v.center) h += `<div class="flow"><div class="node hot" style="max-width:260px"><b>${v.center}</b><small>au centre de toutes les fonctions</small></div></div>`;
  if (v.layout === 'chain') h += `<div class="flow">${it.map((x, k) => (k ? '<span class="arr">→</span>' : '') + node(x.t, x.d, x.cls)).join('')}</div>`;
  else if (v.layout === 'col') h += `<div style="display:flex;flex-direction:column;gap:6px">${it.map(x => node(x.t, x.d, x.cls).replace('class="node', 'style="max-width:none;text-align:left" class="node')).join('')}</div>`;
  else h += `<div class="${v.layout === 'grid3' ? 'grid3' : 'grid2'}">${it.map(x => node(x.t, x.d, x.cls).replace('class="node', 'style="max-width:none" class="node')).join('')}</div>`;
  st.innerHTML = h;
  const nodes = [...st.querySelectorAll('.node')].slice(v.center ? 1 : 0);
  return { n: it.length, show(i) { nodes.forEach((nd, k) => nd.classList.toggle('dim', k > i)); ui.cap(it[i].t, it[i].d || ''); } };
};
R.table = (v, st, ui) => {
  st.innerHTML = `<div class="tw"><table class="t"><thead><tr>${v.head.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${v.rows.map((r, k) => `<tr class="${(v.hot || []).includes(k) ? 'hot' : ''}">${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const rows = [...st.querySelectorAll('tbody tr')];
  if (!v.steps) { ui.cap(v.head.filter(Boolean).join(' · '), 'Compare les colonnes ligne par ligne.'); return { n: 0 }; }
  return { n: rows.length, show(i) { rows.forEach((r, k) => { r.style.opacity = k > i ? .18 : 1; }); const r = v.rows[i]; ui.cap(r[0] || v.head[1], r.slice(1).filter(Boolean).map((c, k) => `${v.head[k + 1] ? v.head[k + 1] + ' : ' : ''}${c}`).join(' — ')); } };
};
R.tabs = (v, st, ui) => {
  st.innerHTML = seg(v.tabs.map(t => t.name), 0, 'Onglets') + '<div class="sub" style="display:flex;flex-direction:column;gap:10px;justify-content:center;flex:1"></div>';
  const sub = st.querySelector('.sub');
  const open = i => ui.setCtrl(mount(v.tabs[i].v, sub, ui));
  bindSeg(st, open);
  return mount(v.tabs[0].v, sub, ui);
};
R.sort = (v, st, ui) => {
  const order = v.items.map((x, i) => i).sort((a, b) => ((a * 7 + 3) % 11) - ((b * 7 + 3) % 11));
  let sel = null, ok = 0, placed = 0;
  const draw = () => {
    st.innerHTML = `<p class="note" style="text-align:center">${v.prompt}</p><div class="pool">${order.map(i => `<button type="button" data-i="${i}" aria-pressed="false">${v.items[i][0]}</button>`).join('')}</div><div class="bins">${v.cats.map((c, k) => `<button type="button" class="bin" data-c="${k}"><b>${c}</b></button>`).join('')}</div><div class="ctl"><button type="button" class="again">Recommencer</button></div>`;
    st.querySelectorAll('.pool button').forEach(b => b.onclick = () => { st.querySelectorAll('.pool button').forEach(x => x.setAttribute('aria-pressed', x === b)); sel = b; });
    st.querySelectorAll('.bin').forEach(bin => bin.onclick = () => {
      if (!sel) { ui.cap('Choisis d\'abord un élément', 'Touche un élément en pointillés, puis la bonne catégorie.'); return; }
      const i = +sel.dataset.i, good = v.items[i][1] === +bin.dataset.c;
      bin.insertAdjacentHTML('beforeend', `<span class="chip ${good ? 'good' : 'bad'}">${v.items[i][0]}${good ? '' : ' ✗'}</span>`);
      sel.remove(); sel = null; placed++; if (good) ok++;
      ui.cap(good ? 'Bien placé' : `Non : c'est « ${v.cats[v.items[i][1]]} »`, `${ok} bien placé${ok > 1 ? 's' : ''} sur ${placed}. ${placed === v.items.length ? 'Terminé !' : ''}`);
    });
    st.querySelector('.again').onclick = () => { ok = 0; placed = 0; sel = null; draw(); ui.cap('À toi de jouer', v.prompt); };
  };
  draw(); ui.cap('À toi de jouer', v.prompt);
  return { n: 0 };
};
R.carto = (v, st, ui) => {
  const steps = [
    ['Exigences des clients', 'À gauche : les exigences des clients et des autres parties intéressées entrent dans le système.'],
    ['Processus de pilotage', 'En haut : pilotage, suivi et amélioration. Ils orientent les autres processus.'],
    ['Processus de réalisation', 'Au centre : méthodes → coupe → fabrication → finition et emballage.'],
    ['Processus de support', 'En bas : maintenance, GRH, achat, logistique, contrôle qualité.'],
    ['Satisfaction des clients', 'À droite : le résultat attendu de toute la cartographie.']];
  st.innerHTML = `<div style="display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:stretch">
   <div class="node st" data-k="0" style="writing-mode:vertical-rl;transform:rotate(180deg);max-width:none;display:flex;align-items:center;justify-content:center"><b>Exigences des clients</b></div>
   <div style="display:flex;flex-direction:column;gap:8px">
    <div class="band" data-k="1" style="border-color:var(--acc)"><h4>Processus de pilotage</h4><div class="chips"><span class="chip">Pilotage, suivi et amélioration</span></div></div>
    <div class="band" data-k="2" style="border-color:var(--steel)"><h4>Processus de réalisation</h4><div class="flow">${['Méthodes', 'Coupe', 'Fabrication', 'Finition & emballage'].map((x, k) => (k ? '<span class="arr">→</span>' : '') + node(x, '', 'st')).join('')}</div></div>
    <div class="band" data-k="3"><h4>Processus de support</h4><div class="chips">${['Maintenance', 'GRH', 'Achat', 'Logistique', 'Contrôle qualité'].map(x => `<span class="chip">${x}</span>`).join('')}</div></div>
   </div>
   <div class="node ok" data-k="4" style="writing-mode:vertical-rl;max-width:none;display:flex;align-items:center;justify-content:center"><b>Satisfaction clients</b></div></div>`;
  const els = [...st.querySelectorAll('[data-k]')];
  return { n: 5, show(i) { els.forEach(e => e.style.opacity = +e.dataset.k > i ? .2 : 1); ui.cap(steps[i][0], steps[i][1]); } };
};
R.flux = (v, st, ui) => {
  const chain = ['Fournisseurs', 'Transport', 'Stockage', 'Manutention', 'Fabrication', 'Assemblage / conditionnement', 'Stockage', 'Transport', 'Clients'];
  const grp = ['Approvisionnements', '', '', 'Production', '', '', 'Distribution physique', '', ''];
  const modes = [
    ['Flux physique', 'Les marchandises descendent des fournisseurs vers les clients : transport, stockage, manutention, fabrication. C\'est le flux le plus lent.'],
    ["Flux d'information", 'Les données circulent dans les deux sens : commandes, options, fréquences de livraison, gammes, capacités, niveaux de stock.'],
    ['Plans', 'Le plan industriel et commercial pilote le plan d\'approvisionnements, le plan de production et la planification des livraisons.']];
  st.innerHTML = seg(modes.map(m => m[0]), 0, 'Flux') + `<div class="fx" style="display:grid;grid-template-columns:minmax(0,1fr) 46px minmax(0,140px);gap:4px 8px;align-items:center"></div>`;
  const fx = st.querySelector('.fx');
  const draw = m => {
    fx.innerHTML = chain.map((c, k) => {
      const plan = m === 2 ? ({ 1: "Plan d'approvisionnements", 4: 'Plan de production', 7: 'Planification des livraisons' }[k] || '') : '';
      const arrow = m === 0 ? (k < chain.length - 1 ? '↓' : '') : m === 1 ? (k < chain.length - 1 ? '⇅' : '') : (plan ? '←' : '');
      return `${node(c, '', k === 0 || k === chain.length - 1 ? 'st' : (m === 0 && k === 4 ? 'hot' : ''))}<span class="arr" style="text-align:center;color:${m === 0 ? 'var(--acc)' : 'var(--steel)'}">${arrow}</span><span class="note">${plan ? `<b style="color:var(--acc)">${plan}</b>` : grp[k]}</span>`;
    }).join('') + (m === 2 ? `<span></span><span></span><span class="note"><b>Plan industriel et commercial</b> au-dessus de tout</span>` : '');
    fx.querySelectorAll('.node').forEach(n => { n.style.maxWidth = 'none'; n.style.padding = '5px 8px'; });
    ui.cap(modes[m][0], modes[m][1]);
  };
  bindSeg(st, draw); draw(0);
  return { n: 0 };
};
R.valeur = (v, st, ui) => {
  const box = (t, l, cls) => `<div class="band" style="border-color:${cls}"><h4 style="color:${cls}">${t}</h4><div class="chips">${l.map(x => `<span class="chip">${x}</span>`).join('')}</div></div>`;
  const parts = [
    ['Qualité', ['Satisfaire les besoins', 'Fitness for use', 'Intégrité des processus', 'Minimum d\'écart', 'Élimination des gaspillages', 'Amélioration continue'], 'var(--ok)'],
    ['Service', ['Support client', 'Service produit', 'Support produit', 'Flexibilité (besoins clients)', 'Flexibilité (marché)'], 'var(--ok)'],
    ['Coût', ['Conception et ingénierie', 'Conversion', 'Assurance qualité', 'Distribution', 'Administration', 'Stock', 'Matières'], 'var(--acc)'],
    ['Délai', ['Arrivée sur le marché', 'Réponse aux forces du marché', 'Délais', 'Matières', 'Stock'], 'var(--acc)']];
  st.innerHTML = `<div class="formula">Valeur = (Qualité + Service) ÷ (Coût + Délai)</div><div class="grid2">${parts.map(p => box(p[0], p[1], p[2])).join('')}</div>`;
  const bands = [...st.querySelectorAll('.band')];
  const txt = ['Augmenter la qualité augmente la valeur.', 'Le service est le 4e axe de performance : nécessaire aujourd\'hui.', 'Réduire les coûts augmente la valeur.', 'Réduire les délais augmente la valeur.'];
  return { n: 4, show(i) { bands.forEach((b, k) => b.style.opacity = k > i ? .2 : 1); ui.cap(parts[i][0], txt[i]); } };
};
R.goulotDemand = (v, st, ui) => {
  const caps = v.posts;
  const calc = d => { let f = d; const out = caps.map(c => { const inF = f; f = Math.min(f, c); return { c, inF, f, stock: inF - f }; }); return { out, final: f }; };
  if (v.demands) {
    st.innerHTML = `<p class="vt">Besoin client</p>` + seg(v.demands.map(d => d + ' p/h'), 2, 'Besoin client') + '<div class="ln"></div>';
    const ln = st.querySelector('.ln');
    const draw = k => {
      const d = v.demands[k]; const r = calc(Math.max(...caps));
      const gs = caps.map((c, i) => c <= d ? i : -1).filter(i => i >= 0);
      ln.innerHTML = lineHTML(caps.map((c, i) => ({ n: 'Poste ' + (i + 1), sub: `${c} p/h<br>${c <= d ? '<b style="color:var(--acc)">goulot</b>' : 'non goulot'}`, cls: c <= d ? 'hot' : '' })), { outLab: `${r.final} p/h` });
      ui.cap(`Besoin ${d} p/h : ${gs.length} goulot${gs.length > 1 ? 's' : ''}`, gs.length ? `Poste${gs.length > 1 ? 's' : ''} ${gs.map(i => i + 1).join(' et ')} : capacité ≤ ${d} p/h, ${gs.length > 1 ? 'ils ne permettent' : 'il ne permet'} pas de répondre au besoin. Les autres ont un surplus de capacité.` : `Toutes les capacités dépassent ${d} p/h : aucun goulot.`);
    };
    bindSeg(st, draw); draw(2);
    return { n: 0 };
  }
  const r = calc(v.fixed);
  const H = v.anim ? 4 : 1;
  const show = h => {
    st.innerHTML = (v.intro ? `<p class="note" style="text-align:center">${v.intro}</p>` : '') + lineHTML(r.out.map((o, i) => ({ n: 'Poste ' + (i + 1), sub: `${o.c} p/h`, cls: o.stock === Math.max(...r.out.map(x => x.stock)) && o.stock > 0 ? 'hot' : '', pile: o.stock * h * 0.11, pileLab: o.stock ? `S = ${o.stock * h}` : '' })), { inLab: `${v.fixed} p/h`, outLab: `${r.final} p/h` });
    const big = r.out.reduce((a, b, i) => b.stock > r.out[a].stock ? i : a, 0);
    ui.cap(v.anim ? `Après ${h} heure${h > 1 ? 's' : ''}` : 'Où se forme le stock ?', `${r.out.filter(o => o.stock).map(o => `${o.stock * h} pièces devant le poste ${r.out.indexOf(o) + 1}`).join(', ')}. Le plus gros encours est devant le poste ${big + 1} : c'est le goulot. La ligne ne sort que ${r.final} p/h.`);
  };
  if (!v.anim) { show(1); return { n: 0 }; }
  return { n: H, show(i) { show(i + 1); } };
};
R.retards = (v, st, ui) => {
  const P = { P1: ['E5', 'E6', 'E7'], P2: ['E1', 'E2', 'E4'], P3: ['E3', 'E6'], P4: ['E4', 'E6', 'E7'] };
  const late = { P1: 1, P2: 0, P3: 0, P4: 1 };
  const E = ['E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7'];
  st.innerHTML = `<div class="grid2">${Object.keys(P).map(p => `<div class="band" data-p="${p}" style="border-color:${late[p] ? 'var(--acc)' : 'var(--ok)'}"><h4>${p} · ${late[p] ? 'en retard' : "à l'heure"}</h4><div class="chips">${P[p].map(e => `<span class="chip" data-e="${e}">${e}</span>`).join('')}</div></div>`).join('')}</div><p class="vt">Teste une ressource : si elle était le goulot…</p><div class="seg">${E.map(e => `<button type="button" data-e="${e}" aria-pressed="false">${e}</button>`).join('')}</div>`;
  st.querySelectorAll('.seg button').forEach(b => b.onclick = () => {
    const e = b.dataset.e; st.querySelectorAll('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b));
    st.querySelectorAll('.chip').forEach(c => { c.style.background = c.dataset.e === e ? 'var(--acc)' : ''; c.style.color = c.dataset.e === e ? '#fff' : ''; });
    const hit = Object.keys(P).filter(p => P[p].includes(e));
    const okLate = hit.every(p => late[p]) && Object.keys(late).filter(p => late[p]).every(p => hit.includes(p));
    ui.cap(okLate ? `${e} est le goulot` : `${e} n'est pas le goulot`, hit.length ? `${e} est utilisée par ${hit.join(', ')}. ${okLate ? 'Exactement les produits en retard, et aucun produit livré à l\'heure.' : hit.some(p => !late[p]) ? `Mais ${hit.filter(p => !late[p]).join(', ')} est livré à l'heure : contradiction.` : "Mais elle n'explique pas tous les retards."}` : `${e} n'est utilisée par aucun produit.`);
  });
  ui.cap('Où est le goulot ?', 'P1 et P4 sont toujours en retard, P2 et P3 à l\'heure. Teste chaque ressource E1 à E7.');
  return { n: 0 };
};
R.regle1 = (v, st, ui) => {
  const sc = [
    { t: 'Normal', p3: 8, p22: 50 }, { t: 'Panne du poste 3 (1 h)', p3: 7, p22: 50 }, { t: 'Poste 2.2 à 70 %', p3: 8, p22: 35 }];
  st.innerHTML = seg(sc.map(s => s.t), 0, 'Scénario') + '<div class="ln"></div><div class="grid3 kp"></div>';
  const draw = k => {
    const s = sc[k]; const p1 = 100 * 8, p2 = Math.min(p1, (50 + s.p22) * 8), p3 = Math.min(p2, 100 * s.p3);
    const sp2 = p1 - p2, sp3 = p2 - p3;
    st.querySelector('.ln').innerHTML = lineHTML([
      { n: 'Poste 1', sub: '100 p/h' },
      { n: 'Postes 2.1 + 2.2', sub: `50 + ${s.p22} p/h`, cls: s.p22 < 50 ? 'hot' : '', pile: sp2 * .4, pileLab: sp2 ? `S = ${sp2}` : '' },
      { n: 'Poste 3', sub: `100 p/h${s.p3 < 8 ? '<br>panne 1 h' : ''}`, cls: s.p3 < 8 ? 'hot' : '', pile: sp3 * .4, pileLab: sp3 ? `S = ${sp3}` : '' }], { outLab: `${p3} / jour` });
    st.querySelector('.kp').innerHTML = `<div class="band"><h4>Sortie / jour</h4><div class="big">${p3}</div></div><div class="band"><h4>Cadence</h4><div class="big">${fmt(p3 / 8)} p/h</div></div><div class="band"><h4>Stock créé</h4><div class="big">${sp2 + sp3}</div></div>`;
    const txt = ['Capacités équilibrées à 100 p/h : 800 pièces en 8 h, aucun stock. Mais ce bel équilibre ne résiste à aucun aléa.',
      'Le poste 3 perd 1 h : il ne peut pas la rattraper, il n\'a aucune réserve. 100 pièces s\'accumulent devant lui et la journée ne sort que 700 pièces.',
      'Le poste 2 ne fait plus que 50 + 35 = 85 p/h : la cadence moyenne tombe à 85 p/h et 15 pièces par heure s\'accumulent devant lui (120 sur la journée).'];
    ui.cap(sc[k].t, txt[k]);
  };
  bindSeg(st, draw); draw(0);
  return { n: 0 };
};
R.regle2 = (v, st, ui) => {
  st.innerHTML = `<div class="inp"><label for="r2a">Production du poste A (p/h)<input id="r2a" type="range" min="40" max="160" step="10" value="100"></label></div><div class="ln"></div><div class="band"><h4>Utilisation du poste B (capacité 120 p/h)</h4><div class="r2m"></div></div>`;
  const inp = st.querySelector('#r2a');
  const draw = () => {
    const a = +inp.value, b = Math.min(a, 120), u = b / 120 * 100, s = a - b;
    st.querySelector('.ln').innerHTML = lineHTML([{ n: 'Poste A', sub: `${a} p/h` }, { n: 'Poste B', sub: `cap. 120<br>fait ${b} p/h`, cls: s > 0 ? 'hot' : '', pile: s * .8, pileLab: s ? `+${s} p/h` : '' }], { outLab: `${b} p/h` });
    st.querySelector('.r2m').innerHTML = `<div class="big">${fmt(u)} %</div>${meter(u, u >= 100)}`;
    ui.cap(`A produit ${a} p/h`, s > 0 ? `B est saturé : c'est lui le goulot, ${s} p/h s'accumulent devant lui.` : `B ne traite que ce qu'il reçoit : ${b} p/h, soit ${fmt(u)} % de sa capacité. Son utilisation dépend de A, pas de son propre potentiel.`);
  };
  inp.oninput = draw; draw();
  return { n: 0 };
};
R.regle34 = (v, st, ui) => {
  const caps = [200, 120, 100, 150], names = ['A', 'B', 'C', 'D'];
  if (v.mode === 3) {
    st.innerHTML = seg(['Saturer toutes les ressources', 'Lancer au rythme du goulot (100 p/h)'], 0, 'Mode') + '<div class="ln"></div>';
    const draw = k => {
      const entry = k ? 100 : 200; let f = entry; const posts = caps.map((c, i) => { const inF = f; f = Math.min(f, c); return { n: 'Poste ' + names[i], sub: `cap. ${c}<br>fait ${f}`, cls: c === 100 ? 'hot' : '', pile: (inF - f) * .6, pileLab: inF - f ? `S = ${inF - f}` : '' }; });
      st.querySelector('.ln').innerHTML = lineHTML(posts.map((p, i) => i === 0 ? { ...p, pile: 0, pileLab: '', sub: `cap. 200<br>fait ${entry}` } : p), { outLab: `${f} p` });
      ui.cap(k ? 'Lancer au rythme du goulot' : 'Saturer 1 heure', k ? 'Même sortie de 100 pièces, sans aucun stock : A et B tournent en dessous de leur capacité, et c\'est très bien ainsi.' : 'A fait 200, B 120, C 100 : 80 pièces restent devant B et 20 devant C. Sortie : 100 pièces seulement. Saturer n\'a créé que du stock.');
    };
    bindSeg(st, draw); draw(0); return { n: 0 };
  }
  st.innerHTML = `<div class="inp"><label for="r4c">Production réelle du goulot C pendant l'heure<input id="r4c" type="range" min="50" max="100" step="5" value="90"></label></div><div class="ln"></div><div class="grid2 kp"></div>`;
  const inp = st.querySelector('#r4c');
  const draw = () => {
    const c = +inp.value;
    st.querySelector('.ln').innerHTML = lineHTML([{ n: 'Poste A', sub: 'fait 200' }, { n: 'Poste B', sub: 'fait 120', pile: 80 * .6, pileLab: 'S = 80' }, { n: 'Poste C', sub: `cap. 100<br>fait ${c}`, cls: 'hot', pile: (120 - c) * .6, pileLab: `S = ${120 - c}` }, { n: 'Poste D', sub: `cap. 150<br>fait ${c}` }], { outLab: `${c} p` });
    st.querySelector('.kp').innerHTML = `<div class="band"><h4>Sortie de la ligne</h4><div class="big">${c}</div></div><div class="band"><h4>Perdu pour le système</h4><div class="big" style="color:var(--acc)">${100 - c}</div></div>`;
    ui.cap(`Le goulot fait ${c} au lieu de 100`, c < 100 ? `D ne reçoit que ${c} pièces : la ligne sort ${c}. Les ${100 - c} pièces perdues ne seront jamais rattrapées, car C n'a aucune réserve de capacité.` : 'Aucune perte : le goulot a tourné toute l\'heure.');
  };
  inp.oninput = draw; draw();
  return { n: 0 };
};
R.regle5 = (v, st, ui) => {
  const caps = [200, 120, 100, 150];
  st.innerHTML = `<div class="seg"><button type="button" id="sB" aria-pressed="false">SMED sur B (réglage 2 h → 1 h)</button><button type="button" id="sC" aria-pressed="false">SMED sur le goulot C (1 h → 0,5 h)</button></div><div class="ln"></div><div class="grid2 kp"></div>`;
  let b = false, c = false;
  const draw = () => {
    const setup = [1, b ? 1 : 2, c ? .5 : 1, 1]; let f = null;
    const prod = caps.map((cap, i) => { const p = cap * (8 - setup[i]); f = f === null ? p : Math.min(f, p); return f; });
    const own = caps.map((cap, i) => cap * (8 - setup[i]));
    st.querySelector('.ln').innerHTML = lineHTML(['A', 'B', 'C', 'D'].map((n, i) => ({ n: 'Poste ' + n, sub: `réglage ${fmt(setup[i])} h<br>fait ${prod[i]}`, cls: i === 2 ? 'hot' : '', pile: i ? (prod[i - 1] - prod[i]) * .05 : 0, pileLab: i && prod[i - 1] - prod[i] ? `S = ${prod[i - 1] - prod[i]}` : '' })), { outLab: `${prod[3]} p` });
    st.querySelector('.kp').innerHTML = `<div class="band"><h4>Sortie en 8 h</h4><div class="big">${prod[3]}</div></div><div class="band"><h4>Stock en cours</h4><div class="big">${prod[0] - prod[3]}</div></div>`;
    ui.cap(c ? (b ? 'SMED sur B et sur C' : 'SMED sur le goulot C seul') : (b ? 'SMED sur B seulement' : 'Situation de départ'),
      !b && !c ? 'Réglages : A 1 h, B 2 h, C 1 h, D 1 h. B fait 720, C 700 : la ligne sort 700 pièces, avec 680 pièces devant B et 20 devant C.' :
      b && !c ? 'B produit maintenant 840 (7 h × 120)… mais C reste à 700 : la sortie ne bouge pas. Le gain d\'1 h sur un non-goulot n\'a fait qu\'augmenter le stock devant C (140). C\'est un leurre.' :
      c && b ? 'C produit 7,5 h × 100 = 750 : la ligne sort 750 pièces. 30 minutes gagnées sur le goulot = 50 pièces de plus pour tout le système.' :
      `C pourrait produire 750, mais B (réglage 2 h) ne lui livre que ${own[1]} : la sortie monte à ${prod[3]}. B devient la contrainte.`);
  };
  st.querySelector('#sB').onclick = e => { b = !b; e.currentTarget.setAttribute('aria-pressed', b); draw(); };
  st.querySelector('#sC').onclick = e => { c = !c; e.currentTarget.setAttribute('aria-pressed', c); draw(); };
  draw(); return { n: 0 };
};
R.regle6 = (v, st, ui) => {
  const caps = [['A', 120], ['B', 120], ['C', 80]];
  st.innerHTML = `<div class="inp"><label for="r6">Matière lancée en entrée (p/h)<input id="r6" type="range" min="40" max="140" step="10" value="120"></label></div><div class="fn" style="display:flex;flex-direction:column;align-items:center;gap:4px"></div>`;
  const inp = st.querySelector('#r6');
  const draw = () => {
    let f = +inp.value; const rows = [];
    caps.forEach(([n, c]) => { const inF = f; f = Math.min(f, c); rows.push(`<div style="width:${c / 140 * 100}%;min-width:120px;padding:8px;border-radius:8px;text-align:center;background:${c === 80 ? 'var(--accbg)' : 'var(--page)'};border:1.5px solid ${c === 80 ? 'var(--acc)' : 'var(--line)'}"><b>Poste ${n}</b> · capacité ${c} p/h${inF - f > 0 ? `<br><span style="color:var(--acc);font-weight:700">stock +${inF - f} p/h en amont</span>` : ''}</div>`); });
    rows.push(`<div class="node ok" style="max-width:220px"><b>Sortie : ${f} p/h</b><small>production limitée</small></div>`);
    st.querySelector('.fn').innerHTML = rows.join('<span class="arr">↓</span>');
    ui.cap(`Entrée ${inp.value} p/h → sortie ${f} p/h`, +inp.value > 80 ? `Le goulot C (80 p/h) fixe le débit. Tout ce qui est lancé au-delà (${+inp.value - 80} p/h) devient du stock en amont de C.` : 'L\'entrée est réglée sous la cadence du goulot : aucun stock, mais le goulot n\'est pas plein. L\'idéal : lancer exactement 80 p/h.');
  };
  inp.oninput = draw; draw(); return { n: 0 };
};
R.regle7 = (v, st, ui) => {
  const rates = [210, 140, 70, 140], names = ['A', 'B', 'C', 'D'], lots = [140, 70, 35, 28, 20, 14, 10];
  const sim = lot => { const n = 140 / lot; let prev = Array(n).fill(0); return rates.map(r => { let t = 0; const bars = []; const ends = []; for (let j = 0; j < n; j++) { const s = Math.max(t, prev[j]); t = s + lot / r * 60; bars.push([s, t]); ends.push(t); } prev = ends; return bars; }); };
  const hm = m => `${Math.floor(m / 60)} h ${String(Math.round(m % 60)).padStart(2, '0')}`;
  st.innerHTML = `<p class="vt">Lot de transfert (lot de production = 140)</p>` + seg(lots.map(String), 2, 'Lot de transfert') + '<div class="gantt"></div>';
  const g = st.querySelector('.gantt');
  const draw = k => {
    const lot = lots[k], bars = sim(lot), total = bars[3][bars[3].length - 1][1], T = 280;
    g.innerHTML = bars.map((bs, i) => `<div class="grow"><b>Poste ${names[i]}</b><div class="gtrack">${bs.map(([a, b]) => `<span class="gbar ${i === 2 ? 'hot' : ''}" style="left:${a / T * 100}%;width:calc(${(b - a) / T * 100}% - 1px)">${(b - a) >= 30 && bs.length < 5 ? Math.round(b - a) + ' min' : ''}</span>`).join('')}</div></div>`).join('') + `<div class="gaxis"><span>0</span><span>1 h</span><span>2 h</span><span>3 h</span><span>4 h 40</span></div>`;
    ui.cap(`Lot de transfert ${lot} : délai ${hm(total)}`, lot === 140 ? 'Chaque poste attend le lot entier : A 40 min, B 1 h, C 2 h, D 1 h, en séquence = 4 h 40.' : `Les postes travaillent en même temps par paquets de ${lot} : le lot de 140 sort en ${hm(total)}, soit ${hm(280 - total)} de gain. Le goulot C (en orange) travaille sans interruption.`);
  };
  bindSeg(st, draw); draw(2); return { n: 0 };
};
R.exoCours = (v, st, ui) => {
  const def = [0.02, 0.04, 0.025, 0.05, 0.025];
  st.innerHTML = `<div class="inp">${def.map((t, i) => `<label for="ec${i}">OP${i + 1} (h/pièce)<input id="ec${i}" type="number" step="0.005" min="0.005" value="${t}"></label>`).join('')}<label for="ech">Horaire / jour (h)<input id="ech" type="number" min="1" step="1" value="16"></label></div><div class="tw"><table class="t ec"></table></div><div class="ctl"><button type="button" class="rs">Valeurs du cours</button></div>`;
  const draw = () => {
    const H = +st.querySelector('#ech').value || 16, t = def.map((d, i) => +st.querySelector('#ec' + i).value || d);
    const cap = t.map(x => H / x), prod = Math.min(...cap), g = cap.indexOf(prod);
    st.querySelector('.ec').innerHTML = `<thead><tr><th></th>${t.map((x, i) => `<th class="n">OP${i + 1}</th>`).join('')}</tr></thead><tbody>
     <tr><td>Capacité / jour</td>${cap.map((c, i) => `<td class="n ${i === g ? 'hot' : ''}">${fmt(c)}</td>`).join('')}</tr>
     <tr><td>Production / jour</td>${t.map(() => `<td class="n">${fmt(prod)}</td>`).join('')}</tr>
     <tr><td>Heures de production</td>${t.map(x => `<td class="n">${fmt(prod * x)} h</td>`).join('')}</tr>
     <tr><td>Occupation</td>${t.map((x, i) => `<td class="n ${i === g ? 'hot' : ''}">${fmt(prod * x / H * 100)} %</td>`).join('')}</tr></tbody>`;
    ui.cap(`Goulot : OP${g + 1} (${fmt(prod)} pièces / jour)`, `Capacité = ${H} h ÷ temps unitaire. Toute la ligne produit ${fmt(prod)} pièces, la capacité du goulot. Heures = ${fmt(prod)} × temps unitaire ; le goulot est occupé à 100 %.`);
  };
  st.querySelectorAll('input').forEach(i => i.oninput = draw);
  st.querySelector('.rs').onclick = () => { def.forEach((d, i) => st.querySelector('#ec' + i).value = d); st.querySelector('#ech').value = 16; draw(); };
  draw(); return { n: 0 };
};
R.td1 = (v, st, ui) => {
  const M = ['M1', 'M2', 'M3', 'M4'], tu = [0.01, 0.02, 0.04, 0.01], H = [8, 8, 16, 8], nc = [10, 5, 10, 15];
  const cap = tu.map((t, i) => H[i] / t), good = cap.map((c, i) => c * (1 - nc[i] / 100));
  const views = [
    () => [`<div class="tw"><table class="t"><thead><tr><th></th>${M.map(m => `<th class="n">${m}</th>`).join('')}</tr></thead><tbody><tr><td>Temps (h)</td>${tu.map(x => `<td class="n">${fmt(x)}</td>`).join('')}</tr><tr><td>Horaire (h)</td>${H.map(x => `<td class="n">${x}</td>`).join('')}</tr><tr><td>Capacité</td>${cap.map(x => `<td class="n">${fmt(x)}</td>`).join('')}</tr><tr><td>Non-conformité</td>${nc.map(x => `<td class="n">${x} %</td>`).join('')}</tr><tr><td>Conformes</td>${good.map((x, i) => `<td class="n ${i === 2 ? 'hot' : ''}">${fmt(x)}</td>`).join('')}</tr></tbody></table></div>`, 'Q1 · Capacités', 'Capacité = horaire ÷ temps ; conformes = capacité × (1 − NC). À première vue, M3 est le goulot avec 360 pièces conformes.'],
    () => { const fl = []; let f = null; M.forEach((m, i) => { const inp = f === null ? cap[i] : Math.min(f, cap[i]); f = inp * (1 - nc[i] / 100); fl.push([inp, f]); }); return [lineHTML(M.map((m, i) => ({ n: m, sub: `traite ${fmt(fl[i][0])}<br>bonnes ${fmt(fl[i][1])}`, cls: i === 1 ? 'hot' : '' })), { inLab: '800 / j', outLab: `${Math.floor(f)} / j` }), 'Q2 · Régime permanent : 290 pièces conformes / jour', 'M2 ne rend que 380 pièces bonnes : M3 ne peut donc en traiter que 380 (pas 400) → 342 bonnes → M4 → 290,7. La ligne produit 290 pièces conformes par jour : la vraie contrainte est M2.']; },
    () => { const q = [308, 277, 263, 236]; return [`<div class="flow">${M.map((m, i) => (i ? '<span class="arr">→</span>' : '') + node(m, `lancer <b>${q[i]}</b><br>÷ ${fmt(1 - nc[i] / 100)}`, i === 0 ? 'hot' : '')).join('')}<span class="arr">→</span>${node('200', 'conformes', 'ok')}</div><p class="note" style="text-align:center">On remonte depuis la fin : 200 ÷ 0,85 = 235,3 → 236 ; 236 ÷ 0,9 → 263 ; 263 ÷ 0,95 → 277 ; 277 ÷ 0,9 → 308.</p>`, 'Q3 · Quantités à demander à chaque machine', 'Pour obtenir 200 pièces conformes, il faut lancer 308 pièces sur M1, 277 sur M2, 263 sur M3 et 236 sur M4.']; },
    () => { const A = 8 * 60, Z = 20 * 60, s = m => (m - A) / (Z - A) * 100; const rows = [['M1', 480, 665], ['M2', 487, 820], ['M3', 500, 1132], ['M4', 529, 960]]; return [`<div class="gantt">${rows.map(([m, a, b]) => `<div class="grow"><b>${m}</b><div class="gtrack"><span class="gbar ${m === 'M3' ? 'hot' : ''}" style="left:${s(a)}%;width:${s(b) - s(a)}%">${Math.floor(a / 60)}h${String(a % 60).padStart(2, '0')}–${Math.floor(b / 60)}h${String(b % 60).padStart(2, '0')}</span></div></div>`).join('')}<div class="grow"><b>M4 J2</b><div class="gtrack"><span class="gbar" style="left:0;width:${40 / 720 * 100 * 1.66}%">8h00–8h40</span></div></div><div class="gaxis"><span>8 h</span><span>11 h</span><span>14 h</span><span>17 h</span><span>20 h</span></div></div><p class="note">Lots de transfert de 10 pièces, rebuts répartis régulièrement. M4 travaille de 8 h à 16 h : les dernières pièces de M3 (fin 18 h 52) attendent le lendemain.</p>`, 'Gantt · fin le lendemain à 8 h 40', 'M1 8 h 00–11 h 05 · M2 8 h 07–13 h 40 · M3 8 h 20–18 h 52 (2 × 8 h) · M4 8 h 49–16 h 00, puis J2 8 h 00–8 h 40. Si M4 pouvait travailler après 16 h, tout serait fini vers 18 h 55.']; }];
  return { n: views.length, show(i) { const [h, t, d] = views[i](); st.innerHTML = h; ui.cap(t, d); } };
};
R.td2 = (v, st, ui) => {
  const views = [
    [`<div class="tw"><table class="t"><thead><tr><th>Machine</th><th>Calcul pour 1 A</th><th class="n">Temps</th></tr></thead><tbody><tr><td>MOCN1</td><td>2 C × 15 s (dressage)</td><td class="n">30 s</td></tr><tr class="hot"><td>MOCN2</td><td>2 C × 42 s + 1 B × 33 s</td><td class="n">117 s</td></tr><tr><td>Assemblage</td><td>1 × 22 s (montage)</td><td class="n">22 s</td></tr></tbody></table></div>`, 'Q1 · Temps pour une pièce A', 'Avec A = 1 B + 2 C. MOCN2 cumule l\'usinage des 2 C et le fraisage de B : 117 s. C\'est la machine la plus chargée : le goulot (hypothèse : Tu en secondes).'],
    [`<div class="formula">3 400 min ÷ 1,95 min = 1 743 A / semaine</div><div class="grid3"><div class="band"><h4>MOCN1</h4>3 000 ÷ 0,5 = 6 000</div><div class="band" style="border-color:var(--acc)"><h4>MOCN2</h4>3 400 ÷ 1,95 = <b>1 743</b></div><div class="band"><h4>Assemblage</h4>2 850 ÷ 0,367 = 7 772</div></div>`, 'Q2 · Règle 6 : 1 743 A par semaine au maximum', 'Le goulot détermine le débit de sortie : MOCN2 ne peut pas sortir plus de 1 743 A par semaine, ce qui couvre la demande de 1 500.'],
    [`<div class="tree"><div class="lvl"><span class="tn">A<small>1 743</small></span></div><div class="lvl"><span class="tn">B ×1<small>1 743</small></span><span class="tn">C ×2<small>3 486</small></span></div><div class="lvl"><span class="tn">D ×1<small>1 743 à commander</small></span><span class="tn" style="border-color:var(--acc)">E ×1 par C<small>3 486 à commander</small></span></div></div>`, 'Q3 · D = 1 743, E = 3 486 par semaine', 'On suit la nomenclature à partir du débit du goulot : 1 D par B, 1 E par C, et 2 C par A.'],
    [`${[['MOCN1', 1743 * 0.5 / 3000 * 100], ['MOCN2', 1743 * 1.95 / 3400 * 100], ['Assemblage', 1743 * 22 / 60 / 2850 * 100]].map(([m, p]) => `<div class="band"><h4>${m} · ${fmt(p)} %</h4>${meter(p, p > 95)}</div>`).join('')}`, 'Q4 · Taux d\'occupation', 'Occupation = débit × temps unitaire ÷ capacité. Le goulot est à ~100 %, les autres machines ont un large surplus.'],
    [`<div class="flow">${node('MOCN1', 'C : dressage')}<span class="arr">→</span>${node('Stock tampon', '1 h de goulot ≈ 31 jeux<br>(31 B + 62 C)', 'hot')}<span class="arr">→</span>${node('MOCN2', 'goulot', 'st')}<span class="arr">→</span>${node('Assemblage', '')}</div>`, 'Q5 · Protéger le goulot', 'Un stock tampon d\'1 h de travail du goulot devant MOCN2 (60 ÷ 1,95 ≈ 31 jeux) : un aléa en amont, qui ne dépasse jamais 1 h, n\'arrête plus le goulot. S\'y ajoutent la maintenance préventive et le contrôle avant le goulot.']];
  return { n: views.length, show(i) { st.innerHTML = views[i][0]; ui.cap(views[i][1], views[i][2]); } };
};
R.bike = (v, st, ui) => {
  const C = [['Cadres', 1, 10, 20, 1], ['Roues', 2, 30, 0, 2], ['Écrous', 4, 80, 40, 1]];
  const views = [
    [`<div class="tree"><div class="lvl"><span class="tn">Bicyclette<small>50 à produire en S4</small></span></div><div class="lvl">${C.map(c => `<span class="tn">${c[0]}<small>× ${c[1]}</small></span>`).join('')}</div></div>`, 'Nomenclature', '1 bicyclette = 1 cadre + 2 roues + 4 écrous.'],
    [`<div class="tw"><table class="t"><thead><tr><th>Composant</th><th>Calcul</th><th class="n">Besoin brut</th></tr></thead><tbody>${C.map(c => `<tr><td>${c[0]}</td><td>50 × ${c[1]}</td><td class="n">${50 * c[1]}</td></tr>`).join('')}</tbody></table></div>`, 'Besoins bruts', 'Cadres 50 · roues 100 · écrous 200.'],
    [`<div class="tw"><table class="t"><thead><tr><th>Composant</th><th class="n">Brut</th><th class="n">Stock</th><th class="n">Réception S2</th><th class="n">Net</th></tr></thead><tbody>${C.map(c => `<tr><td>${c[0]}</td><td class="n">${50 * c[1]}</td><td class="n">${c[2]}</td><td class="n">${c[3]}</td><td class="n hot">${50 * c[1] - c[2] - c[3]}</td></tr>`).join('')}</tbody></table></div>`, 'Besoins nets', 'Besoin net = brut − (stock + réceptions) : cadres 20 · roues 70 · écrous 80.'],
    [`<div class="gantt">${C.map(c => { const w = 4 - c[4]; return `<div class="grow"><b>${c[0]}</b><div class="gtrack">${[1, 2, 3, 4].map(s => `<span class="gbar ${s === w ? 'hot' : ''}" style="left:${(s - 1) * 25}%;width:24%;${s === w || s === 4 ? '' : 'opacity:.12'}">${s === w ? 'commander ' + (50 * c[1] - c[2] - c[3]) : s === 4 ? 'réception' : ''}</span>`).join('')}</div></div>`; }).join('')}<div class="gaxis"><span>S1</span><span>S2</span><span>S3</span><span>S4</span></div></div>`, 'Plan de commande', 'Cadres : 20 en S3 (délai 1) · roues : 70 en S2 (délai 2) · écrous : 80 en S3 (délai 1). Tout est reçu en S4.']];
  return { n: views.length, show(i) { st.innerHTML = views[i][0]; ui.cap(views[i][1], views[i][2]); } };
};
R.mrpTree = (v, st, ui) => {
  st.innerHTML = `<div class="tree"><div class="lvl"><span class="tn">A<small>stock 100</small></span><span class="lab">Niveau 0</span></div><div class="arr">↓</div><div class="lvl"><span class="tn">B ×2<small>stock 80</small></span><span class="tn">D ×1<small>stock 30</small></span><span class="lab">Niveau 1</span></div><div class="arr">↓</div><div class="lvl"><span class="tn">C ×2 (de A)<small>stock 50</small></span><span class="tn" style="border-color:var(--acc)">E ×1 (de B) + ×1 (de D)<small>stock 60</small></span><span class="tn">F ×2 (de D)<small>stock 30</small></span><span class="lab">Niveau 2</span></div></div>
  <div class="tw"><table class="t"><thead><tr><th>Semaine</th><th class="n">1</th><th class="n">2</th><th class="n">3</th><th class="n">4</th></tr></thead><tbody><tr><td>Ventes de A</td><td class="n">50</td><td class="n">60</td><td class="n">50</td><td class="n">40</td></tr></tbody></table></div><p class="note" style="text-align:center">Délai d'une semaine pour tous les articles · lot pour lot · stock de sécurité 0</p>`;
  ui.cap('Le point délicat : E', 'E entre dans B et dans D. Son besoin brut sera la somme des lancements de B et de D, la même semaine.');
  return { n: 0 };
};
/* MRP engine (convention du corrigé : un ordre qui devrait partir en S0 est lancé en S1) */
const MRP = (() => {
  const stock = { A: 100, B: 80, C: 50, D: 30, E: 60, F: 30 };
  const memo = {};
  const calc = a => {
    if (memo[a]) return memo[a];
    const L = x => calc(x).deb;
    const gross = a === 'A' ? [50, 60, 50, 40] : a === 'B' || a === 'C' ? L('A').map(x => 2 * x) : a === 'D' ? L('A') : a === 'E' ? L('B').map((x, i) => x + L('D')[i]) : L('D').map(x => 2 * x);
    let s = stock[a]; const net = [], proj = [], fin = [];
    gross.forEach(g => { const n = Math.max(0, g - s); s = Math.max(0, s - g); net.push(n); proj.push(s); fin.push(n); });
    const deb = [0, 0, 0, 0]; let late = 0;
    fin.forEach((f, w) => { if (!f) return; if (w === 0) { late += f; deb[0] += f; } else deb[w - 1] += f; });
    return memo[a] = { a, gross, net, proj, fin, deb, late, s0: stock[a] };
  };
  return calc;
})();
const SRC = { A: 'ventes de A', B: '2 × lancements de A', C: '2 × lancements de A', D: '1 × lancements de A', E: 'lancements de B + lancements de D', F: '2 × lancements de D' };
R.mrp = (v, st, ui) => {
  let cur = 0;
  const holder = document.createElement('div');
  const draw = (a, w) => {
    const r = MRP(a), W = [0, 1, 2, 3];
    const cell = (val, k, cls) => `<td class="n ${cls || ''}" style="${k > w ? 'opacity:.12' : ''}">${val}</td>`;
    holder.innerHTML = `<div class="tw"><table class="t"><thead><tr><th>Article ${a} · stock ${r.s0} · délai 1</th><th class="n">S0</th>${W.map(k => `<th class="n">S${k + 1}</th>`).join('')}</tr></thead><tbody>
      <tr><td>Besoin brut</td><td></td>${W.map(k => cell(r.gross[k], k)).join('')}</tr>
      <tr><td>Ordres lancés</td><td></td>${W.map(k => cell('', k)).join('')}</tr>
      <tr><td>Besoin net</td><td></td>${W.map(k => cell(r.net[k], k, r.net[k] ? 'hot' : '')).join('')}</tr>
      <tr><td>Stock prévisionnel</td><td class="n">${r.s0}</td>${W.map(k => cell(r.proj[k], k)).join('')}</tr>
      <tr><td>Ordre prévu · fin</td><td></td>${W.map(k => cell(r.fin[k] || '', k)).join('')}</tr>
      <tr><td>Ordre prévu · début</td><td class="n" style="${r.late ? 'color:var(--acc)' : ''}">${r.late ? `<s>${r.late}</s>` : ''}</td>${W.map(k => cell(r.deb[k] || '', k, k === 0 && r.late ? 'hot' : '')).join('')}</tr></tbody></table></div><p class="note">Besoin brut = ${SRC[a]}.</p>`;
    const g = r.gross[w], before = w === 0 ? r.s0 : r.proj[w - 1];
    let d = `Besoin brut ${g}, stock disponible ${before} → besoin net ${r.net[w]}, stock restant ${r.proj[w]}.`;
    if (r.fin[w]) d += w === 0 ? ` Ces ${r.fin[w]} pièces auraient dû être lancées en S0 : ordre en retard, lancé dès S1${r.deb[0] > r.fin[w] ? ` avec l'ordre prévu (total ${r.deb[0]})` : ''}.` : ` Ordre de ${r.fin[w]} à recevoir en S${w + 1}, donc lancé en S${w}.`;
    ui.cap(`${a} · semaine ${w + 1}`, d);
  };
  const tabs = v.arts.length > 1 ? seg(v.arts.map(a => 'Article ' + a), 0, 'Article') : '';
  st.innerHTML = tabs; st.appendChild(holder);
  const ctrl = a => ({ n: 4, show(w) { draw(a, w); } });
  if (tabs) bindSeg(st, k => { cur = k; ui.setCtrl(ctrl(v.arts[k])); });
  return ctrl(v.arts[0]);
};
function mount(v, el, ui) { el.innerHTML = ''; return (R[v.type] || R.steps)(v, el, ui); }

/* ---------- page rendering ---------- */
const lp = $('#lp'), rp = $('#rp');
function renderTabs() {
  $('#chtabs').innerHTML = BOOK.map((c, i) => `<button type="button" data-c="${i}" aria-current="${flat[cur].ci === i}">${i + 1} · ${c.short}</button>`).join('');
  $('#chtabs').querySelectorAll('button').forEach(b => b.onclick = () => go(flat.findIndex(f => f.ci === +b.dataset.c)));
}
function go(i, keepHash) {
  cur = Math.max(0, Math.min(flat.length - 1, i));
  const { c, ci, p, pi } = flat[cur];
  seen.add(cur); save();
  lp.innerHTML = `<div class="kick">Chapitre ${ci + 1} · ${c.short} — page ${pi + 1} / ${c.pages.length}</div><h2>${p.t}</h2><p class="goal">Objectif : ${p.g}</p>
   <div class="theory">${p.th.map(x => /^<(ul|ol)/.test(x) ? x : `<p>${x}</p>`).join('')}</div>
   <div class="tk"><b>À retenir — </b>${p.k}</div>
   <div class="chk"><button type="button" class="cb">✓ Vérifier ma compréhension</button><div class="q"><b>${p.q.q}</b>${p.q.o.map((o, k) => `<button type="button" class="opt" data-k="${k}">${o}</button>`).join('')}<p class="fb" aria-live="polite"></p></div></div>`;
  lp.querySelector('.cb').onclick = () => lp.querySelector('.q').classList.toggle('on');
  lp.querySelectorAll('.opt').forEach(b => b.onclick = () => { const k = +b.dataset.k, good = k === p.q.a; lp.querySelectorAll('.opt').forEach(x => x.classList.remove('good', 'bad')); b.classList.add(good ? 'good' : 'bad'); if (!good) lp.querySelector(`.opt[data-k="${p.q.a}"]`).classList.add('good'); lp.querySelector('.fb').innerHTML = `<b>${good ? 'Exact.' : 'Pas tout à fait.'}</b> ${p.q.e}`; });
  rp.innerHTML = `<div class="stage" id="stage"></div><div class="cap" id="cap"></div><div class="ctl" id="ctl"><button type="button" id="sp" aria-label="Étape précédente">◀</button><button type="button" id="sr">↺ Rejouer</button><button type="button" id="sn" aria-label="Étape suivante">▶</button><div class="dots" id="sd"></div></div>`;
  let ctrl = null, step = 0;
  const ui = {
    cap(t, d) { $('#cap').innerHTML = `<b>${ctrl && ctrl.n > 1 ? `Étape ${step + 1}/${ctrl.n} — ` : ''}${t}</b>${d}`; },
    setCtrl(cn) { ctrl = cn; step = 0; stop(); paint(); if (ctrl.n > 1) auto(); }
  };
  const paint = () => {
    const has = ctrl && ctrl.n > 0;
    $('#ctl').style.display = has && ctrl.n > 1 ? '' : 'none';
    if (has) { ctrl.show(step); $('#sd').innerHTML = Array.from({ length: ctrl.n }, (_, k) => `<i class="${k <= step ? 'on' : ''}"></i>`).join(''); $('#sp').disabled = step === 0; $('#sn').disabled = step === ctrl.n - 1; }
  };
  const stop = () => { if (timer) clearInterval(timer); timer = null; };
  const auto = () => { if (RM) { step = ctrl.n - 1; paint(); return; } timer = setInterval(() => { if (step < ctrl.n - 1) { step++; paint(); } else stop(); }, 1900); };
  ctrl = mount(p.v, $('#stage'), ui);
  ui.setCtrl(ctrl);
  $('#sp').onclick = () => { stop(); step = Math.max(0, step - 1); paint(); };
  $('#sn').onclick = () => { stop(); step = Math.min(ctrl.n - 1, step + 1); paint(); };
  $('#sr').onclick = () => { stop(); step = 0; paint(); auto(); };
  $('#pdots').innerHTML = c.pages.map((_, k) => { const gi = flat.findIndex(f => f.ci === ci && f.pi === k); return `<button type="button" aria-label="Page ${k + 1}" class="${gi === cur ? 'on' : seen.has(gi) ? 'seen' : ''}" data-g="${gi}"></button>`; }).join('');
  $('#pdots').querySelectorAll('button').forEach(b => b.onclick = () => go(+b.dataset.g));
  $('#pnum').textContent = `${cur + 1} / ${flat.length}`;
  $('#prev').disabled = cur === 0; $('#next').disabled = cur === flat.length - 1;
  const pct = Math.round(seen.size / flat.length * 100); $('#progbar').style.width = pct + '%'; $('#progtxt').textContent = pct + ' %';
  renderTabs();
  if (!keepHash && location.hash !== '#p' + (cur + 1)) { try { history.replaceState(null, '', '#p' + (cur + 1)); } catch (e) { location.hash = 'p' + (cur + 1); } }
  if (window.innerWidth < 900 && !keepHash) $('#book').scrollIntoView({ block: 'start' });
}
$('#prev').onclick = () => go(cur - 1);
$('#next').onclick = () => go(cur + 1);
document.addEventListener('keydown', e => {
  if (document.querySelector('.dlg.on')) { if (e.key === 'Escape') closeAll(); return; }
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
  if (e.key === 'ArrowRight') go(cur + 1); else if (e.key === 'ArrowLeft') go(cur - 1);
});
const fromHash = () => { const m = /^#p(\d+)$/.exec(location.hash); return m ? +m[1] - 1 : 0; };
window.addEventListener('hashchange', () => { const i = fromHash(); if (i !== cur) go(i, true); });

/* ---------- dialogs ---------- */
const closeAll = () => document.querySelectorAll('.dlg').forEach(d => d.classList.remove('on'));
document.querySelectorAll('[data-close]').forEach(b => b.onclick = closeAll);
document.querySelectorAll('.dlg').forEach(d => d.addEventListener('click', e => { if (e.target === d) closeAll(); }));
const openDlg = id => { closeAll(); $(id).classList.add('on'); const f = $(id).querySelector('input,button.x'); if (f) f.focus(); };
$('#bToc').onclick = () => {
  $('#tocBody').innerHTML = BOOK.map((c, ci) => `<div><h4>${c.title}</h4><ol>${c.pages.map((p, pi) => { const g = flat.findIndex(f => f.ci === ci && f.pi === pi); return `<li class="${seen.has(g) ? 'seen' : ''}"><a href="#p${g + 1}" data-g="${g}">${p.t}</a></li>`; }).join('')}</ol></div>`).join('');
  $('#tocBody').querySelectorAll('a').forEach(a => a.onclick = e => { e.preventDefault(); closeAll(); go(+a.dataset.g); });
  openDlg('#dToc');
};
const drawGlo = () => { const q = $('#gq').value.trim().toLowerCase(); const ch = { c1: 'Chap. 1', c2: 'Chap. 2', c3: 'Chap. 3' }; $('#gList').innerHTML = GLO.filter(g => !q || (g[0] + ' ' + g[1]).toLowerCase().includes(q)).map(g => `<dt>${esc(g[0])}<small>${ch[g[2]]}</small></dt><dd>${esc(g[1])}</dd>`).join('') || '<dd>Aucun terme trouvé.</dd>'; };
$('#gq').oninput = drawGlo;
$('#bGlo').onclick = () => { drawGlo(); openDlg('#dGlo'); };
let fi = 0, flip = false, fset = GLO.map((g, i) => i);
const drawFla = () => {
  const g = GLO[fset[fi]];
  $('#flBody').innerHTML = seg(['Tous', 'Chap. 1', 'Chap. 2', 'Chap. 3'], ['all', 'c1', 'c2', 'c3'].indexOf(drawFla.f || 'all'), 'Chapitre') + `<div class="card" role="button" tabindex="0" aria-label="Retourner la carte">${flip ? `<p>${esc(g[1])}</p>` : `<div class="disp">${esc(g[0])}</div><p class="note">Touche la carte pour voir la définition</p>`}</div><div class="ctl"><button type="button" id="fp">◀</button><span>${fi + 1} / ${fset.length}</span><button type="button" id="fn">▶</button><button type="button" id="fs">Mélanger</button></div>`;
  const card = $('#flBody .card'); card.onclick = () => { flip = !flip; drawFla(); }; card.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip = !flip; drawFla(); } };
  $('#fp').onclick = () => { fi = (fi - 1 + fset.length) % fset.length; flip = false; drawFla(); };
  $('#fn').onclick = () => { fi = (fi + 1) % fset.length; flip = false; drawFla(); };
  $('#fs').onclick = () => { for (let i = fset.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [fset[i], fset[j]] = [fset[j], fset[i]]; } fi = 0; flip = false; drawFla(); };
  bindSeg($('#flBody'), k => { const f = ['all', 'c1', 'c2', 'c3'][k]; drawFla.f = f; fset = GLO.map((g, i) => i).filter(i => f === 'all' || GLO[i][2] === f); fi = 0; flip = false; drawFla(); });
};
$('#bFla').onclick = () => { drawFla(); openDlg('#dFla'); };
let qi = 0, qs = 0, qdone = false;
const drawQuiz = () => {
  if (qi >= QUIZ.length) { $('#qzBody').innerHTML = `<div class="score">${qs} / ${QUIZ.length}</div><p>${qs >= 16 ? 'Excellent, tu maîtrises le cours.' : qs >= 10 ? 'Bien. Relis les pages des questions ratées.' : 'Reprends les chapitres avec les schémas, puis recommence.'}</p><div class="ctl"><button type="button" id="qr">Recommencer</button></div>`; $('#qr').onclick = () => { qi = 0; qs = 0; drawQuiz(); }; return; }
  const [q, o, a] = QUIZ[qi]; qdone = false;
  $('#qzBody').innerHTML = `<p class="note">Question ${qi + 1} / ${QUIZ.length} · score ${qs}</p>${meter(qi / QUIZ.length * 100)}<div class="qq">${q}</div>${o.map((x, k) => `<button type="button" class="opt" data-k="${k}">${x}</button>`).join('')}<p class="fb"></p><div class="ctl"><button type="button" id="qn" disabled>Question suivante ▶</button></div>`;
  $('#qzBody').querySelectorAll('.opt').forEach(b => b.onclick = () => { if (qdone) return; qdone = true; const k = +b.dataset.k; if (k === a) qs++; b.classList.add(k === a ? 'good' : 'bad'); $('#qzBody').querySelector(`.opt[data-k="${a}"]`).classList.add('good'); $('#qzBody .fb').innerHTML = k === a ? '<b>Exact.</b>' : `<b>Non.</b> Réponse : ${o[a]}.`; $('#qn').disabled = false; });
  $('#qn').onclick = () => { qi++; drawQuiz(); };
};
$('#bQuiz').onclick = () => { drawQuiz(); openDlg('#dQuiz'); };

go(fromHash(), true);
}
