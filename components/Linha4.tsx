'use client';
import { useEffect, useRef } from 'react';
import { BotaoInteresse } from './BotaoInteresse';

/**
 * Módulo interativo da Linha 4-Amarela.
 * Traçado ilustrativo (sentido real SO → NE), contagem de estações a partir da São Paulo-Morumbi.
 * Interações: botões de destino, toque/clique nas estações, arrastar o trem, setas do teclado.
 * O desenho é imperativo (SVG + requestAnimationFrame) para manter 60 fps sem re-renderizar o React.
 */
type Estacao = { n: string; d: [number, number]; m: [number, number]; c?: [string, string, string][] };
const ST: Estacao[] = [
  { n: 'Vila Sônia', d: [.06, .86], m: [.30, .95] },
  { n: 'São Paulo-Morumbi', d: [.13, .74], m: [.22, .865] },
  { n: 'Butantã', d: [.25, .64], m: [.15, .765] },
  { n: 'Pinheiros', d: [.36, .55], m: [.22, .655], c: [['9', '#00a88f', 'Linha 9-Esmeralda']] },
  { n: 'Faria Lima', d: [.45, .50], m: [.30, .575] },
  { n: 'Fradique Coutinho', d: [.53, .47], m: [.36, .505] },
  { n: 'Oscar Freire', d: [.61, .43], m: [.41, .435] },
  { n: 'Paulista', d: [.70, .37], m: [.42, .355], c: [['2', '#007e5e', 'Linha 2-Verde']] },
  { n: 'Higienópolis-Mackenzie', d: [.78, .28], m: [.36, .275] },
  { n: 'República', d: [.86, .21], m: [.30, .195], c: [['3', '#ee372f', 'Linha 3-Vermelha']] },
  { n: 'Luz', d: [.95, .12], m: [.24, .11], c: [['1', '#0455a1', 'Linha 1-Azul'], ['C', '#8a8a8a', 'Trens da CPTM']] },
];
const HOME = 1;
const DESTINOS = [3, 4, 7, 9, 10, 0];
const INICIAL = 4;

export function Linha4() {
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = raiz.current!;
    const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as T;
    const svg = $<SVGSVGElement>('.l4-svg'), fig = $('.l4-fig'), NS = 'http://www.w3.org/2000/svg';
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let target = INICIAL, cur = HOME, anim = 0, L: number[] = [], path: SVGPathElement | null = null;
    let W = 0, H = 0, vert = false, samp: [number, number, number][] = [], dragging = false, lastT = -1, iniciou = false;
    const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
    const curve = (p: number[][]) => { let d = `M${p[0][0]},${p[0][1]}`; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c; d += ` C${b[0] + (c[0] - a[0]) / 6},${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6},${c[1] - (e[1] - b[1]) / 6} ${c[0]},${c[1]}`; } return d; };
    const lenAt = (f: number) => { const i = Math.floor(f), t = f - i; return L[i] + (L[Math.min(i + 1, 10)] - L[i]) * t; };

    function build() {
      W = fig.clientWidth; H = fig.clientHeight; vert = W < 600;
      const P = ST.map((s) => { const q = vert ? s.m : s.d; return [q[0] * W, q[1] * H]; });
      const d = curve(P);
      const r0 = P[2], r1 = P[3], mx = (r0[0] + r1[0]) / 2, my = (r0[1] + r1[1]) / 2;
      const rv = vert ? `M-20,${my + 40} C${W * .3},${my + 10} ${W * .6},${my - 30} ${W + 20},${my - 10}` : `M${mx - 70},-20 C${mx - 10},${H * .3} ${mx + 40},${H * .6} ${mx - 20},${H + 20}`;
      let s = `<defs><pattern id="l4-pts" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#fbf7f1" fill-opacity=".07"/></pattern><clipPath id="l4-clip"><rect width="${W}" height="${H}"/></clipPath></defs>`;
      s += `<rect width="${W}" height="${H}" fill="url(#l4-pts)"/>`;
      s += `<path d="${rv}" fill="none" stroke="#7fb3bd" stroke-opacity=".16" clip-path="url(#l4-clip)" stroke-width="${vert ? 18 : 22}" stroke-linecap="round"/>`;
      const rl = vert ? [W * .82, my - 34] : [mx + 30, H * .92];
      s += `<text x="${rl[0]}" y="${rl[1]}" font-size="12" font-style="italic" font-weight="600" fill="#9cc3cb" text-anchor="middle">Rio Pinheiros</text>`;
      ST.forEach((st, i) => { if (!st.c) return; const p = P[i], c = st.c[0][1]; const a = vert ? [p[0] - 18, p[1]] : [p[0] - 13, p[1] - 13], b = vert ? [p[0] + 18, p[1]] : [p[0] + 13, p[1] + 13]; s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`; });
      s += `<path d="${d}" fill="none" stroke="#f5bf3a" stroke-opacity=".28" stroke-width="10" stroke-linecap="round"/>`;
      s += `<path class="l4-glow" d="${d}" fill="none" stroke="#fed27a" stroke-opacity=".35" stroke-width="20" stroke-linecap="round"/>`;
      s += `<path class="l4-run" d="${d}" fill="none" stroke="#f5bf3a" stroke-width="10" stroke-linecap="round"/>`;
      s += `<g class="l4-stns"></g><g class="l4-train l4-grab" role="slider" tabindex="0" aria-label="Trem: arraste ao longo da linha ou use as setas" aria-valuemin="0" aria-valuemax="10"><circle r="26" fill="transparent"/><g class="l4-car"><rect x="-21" y="-10" width="42" height="20" rx="9" fill="#fbf7f1" stroke="#2e1a1f" stroke-width="2"/><rect x="-14" y="-5" width="9" height="7" rx="2" fill="#5b343b"/><rect x="-2" y="-5" width="9" height="7" rx="2" fill="#5b343b"/><rect x="10" y="-5" width="7" height="10" rx="3" fill="#2e1a1f"/><circle cx="19" cy="0" r="2.2" fill="#fed27a"/><rect x="-21" y="5" width="42" height="3" fill="#f5bf3a"/></g></g>`;
      svg.innerHTML = s;
      path = svg.querySelector<SVGPathElement>('.l4-run');
      const T = path!.getTotalLength();
      samp = []; for (let k = 0; k <= 600; k++) { const q = path!.getPointAtLength(T * k / 600); samp.push([q.x, q.y, T * k / 600]); }
      L = P.map((p) => { let best = 0, bd = 1e9; samp.forEach((q) => { const dd = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2; if (dd < bd) { bd = dd; best = q[2]; } }); return best; });

      let g = '';
      ST.forEach((st, i) => {
        const p = P[i], home = i === HOME, name = esc(st.n);
        let lx: number, ly: number, an = 'middle', lines = [name];
        if (vert) { lx = p[0] + (home ? 26 : 20); ly = p[1] + 5; an = 'start'; }
        else {
          const below = home || i % 2 === 1; lx = p[0]; ly = below ? p[1] + (home ? 42 : 34) : p[1] - 24;
          if (i === 0) { lx = p[0] - 18; ly = p[1] + 5; an = 'end'; }
          if ((W < 1000 || i === 8) && st.n.includes('-') && !home) lines = name.split('-').map((t, k, a) => (k < a.length - 1 ? t + '-' : t));
        }
        const fs = vert ? 15 : W < 900 ? 12 : 13, fw = home ? 800 : 600;
        g += `<g class="l4-stn" data-i="${i}" ${home ? '' : 'tabindex="0" role="button"'} aria-label="${name}">`;
        g += `<circle cx="${p[0]}" cy="${p[1]}" r="24" fill="transparent"/>`;
        if (home) g += `<circle class="l4-halo" cx="${p[0]}" cy="${p[1]}" r="14" fill="#f5bf3a"/>`;
        g += `<circle class="l4-dot" data-d="${i}" cx="${p[0]}" cy="${p[1]}" r="${home ? 13 : 8}" fill="${home ? '#f5bf3a' : '#fbf7f1'}" stroke="${home ? '#fbf7f1' : '#f5bf3a'}" stroke-width="${home ? 4 : 3}"/>`;
        const ty = ly - (lines.length - 1) * (vert ? 0 : 14) * (vert ? 1 : ly < p[1] ? 1 : 0);
        g += `<text class="l4-lbl" data-t="${i}" x="${lx}" y="${ty}" text-anchor="${an}" font-size="${fs}" font-weight="${fw}" fill="${home ? '#fbf7f1' : '#e2cfc6'}">${lines.map((t, k) => `<tspan x="${lx}" dy="${k ? 15 : 0}">${t}</tspan>`).join('')}</text>`;
        if (st.c && !vert) st.c.forEach((c, k) => { const cx = p[0] + 18 + k * 22, cy = p[1] - (i % 2 ? 18 : -16); g += `<g><circle cx="${cx}" cy="${cy}" r="9" fill="${c[1]}"/><text x="${cx}" y="${cy + 4}" font-size="10" font-weight="800" fill="#fff" text-anchor="middle">${c[0]}</text></g>`; });
        if (st.c && vert) { const tw = st.n.length * 8.6 + 30; st.c.forEach((c, k) => { const cx = p[0] + tw + k * 22, cy = p[1]; g += `<g><circle cx="${cx}" cy="${cy}" r="9" fill="${c[1]}"/><text x="${cx}" y="${cy + 4}" font-size="10" font-weight="800" fill="#fff" text-anchor="middle">${c[0]}</text></g>`; }); }
        g += '</g>';
      });
      const hp = P[HOME];
      const bx = vert ? hp[0] + 26 : hp[0] - 44, by = vert ? hp[1] + 14 : hp[1] - 48;
      g += `<g class="l4-tag"><rect x="${bx}" y="${by}" width="88" height="26" rx="13" fill="#f5bf3a"/><path d="M${bx + 14} ${by + 18}v-8l6-4 6 4v8z" fill="#2e1a1f"/><text x="${bx + 56}" y="${by + 17}" text-anchor="middle" font-size="11" font-weight="800" fill="#2e1a1f">SOLARIS</text></g>`;
      svg.querySelector('.l4-stns')!.innerHTML = g;
      if (vert) { try { const bb = (svg.querySelector('[data-t="1"]') as SVGTextElement).getBBox(); svg.querySelector('.l4-tag')!.setAttribute('transform', `translate(${bb.x + bb.width + 10 - bx},${hp[1] - 13 - by})`); } catch { /* sem layout */ } }
      $('.l4-dica').textContent = vert ? 'Toque numa estação ou arraste o trem pela linha.' : 'Clique numa estação ou arraste o trem pela linha.';

      const tr = svg.querySelector<SVGGElement>('.l4-train')!;
      tr.onpointerdown = (e) => { e.preventDefault(); cancelAnimationFrame(anim); dragging = true; tr.setPointerCapture(e.pointerId); };
      tr.onpointermove = (e) => {
        if (!dragging) return;
        const m = svg.getScreenCTM()!.inverse(), pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
        let best = 0, bd = 1e9; for (const q of samp) { const dd = (q[0] - pt.x) ** 2 + (q[1] - pt.y) ** 2; if (dd < bd) { bd = dd; best = q[2]; } }
        let f = 0; for (let i = 0; i < 10; i++) { if (best >= L[i] && best <= L[i + 1]) { f = i + (best - L[i]) / ((L[i + 1] - L[i]) || 1); break; } if (best > L[10]) f = 10; }
        const t = Math.round(f); if (t !== target) { target = t; info(); } cur = f; paint(cur);
      };
      const fim = () => { if (!dragging) return; dragging = false; snap(Math.round(cur)); };
      tr.onpointerup = fim; tr.onpointercancel = fim;
      tr.onkeydown = (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); go(Math.min(10, target + 1)); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); go(Math.max(0, target - 1)); } };
      svg.querySelectorAll<SVGGElement>('.l4-stn[role=button]').forEach((el) => { const i = Number(el.dataset.i); el.onclick = () => go(i); el.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i); } }; });
      paint(cur);
    }

    function paint(f: number) {
      if (!path) return;
      const T = path.getTotalLength(), a = lenAt(HOME), b = lenAt(f), lo = Math.min(a, b), span = Math.abs(b - a);
      svg.querySelectorAll('.l4-run, .l4-glow').forEach((p) => p.setAttribute('stroke-dasharray', `0 ${lo} ${span} ${T}`));
      const p = path.getPointAtLength(b), q = path.getPointAtLength(Math.min(T, Math.max(0, b + (target >= HOME ? 2 : -2))));
      let ang = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI; if (b === a && target === HOME) ang = 0;
      const tr = svg.querySelector('.l4-train')!; tr.setAttribute('transform', `translate(${p.x},${p.y})`); tr.setAttribute('aria-valuenow', String(Math.round(f))); tr.setAttribute('aria-valuetext', ST[Math.round(f)].n);
      svg.querySelector('.l4-car')!.setAttribute('transform', `rotate(${ang})`);
      ST.forEach((_, i) => {
        if (i === HOME) return;
        const passed = target > HOME ? i > HOME && i <= f + 0.02 : i < HOME && i >= f - 0.02;
        const on = i === target && Math.abs(f - target) < 0.02;
        const d = svg.querySelector(`[data-d="${i}"]`)!, t = svg.querySelector(`[data-t="${i}"]`)!;
        d.setAttribute('fill', on ? '#f5bf3a' : passed ? '#fed27a' : '#fbf7f1'); d.setAttribute('r', on ? '11' : '8');
        t.setAttribute('fill', on || passed ? '#fbf7f1' : '#e2cfc6'); t.setAttribute('font-weight', on ? '800' : '600');
      });
      $('.l4-num').textContent = String(Math.floor(Math.abs(f - HOME) + 0.02));
      const done = !dragging && Math.abs(f - target) < 0.02;
      if (done && lastT !== target && !reduce && iniciou) {
        lastT = target; const pp = path.getPointAtLength(L[target]);
        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('cx', String(pp.x)); c.setAttribute('cy', String(pp.y)); c.setAttribute('r', '10'); c.setAttribute('fill', 'none'); c.setAttribute('stroke', '#fed27a'); c.setAttribute('stroke-width', '3'); c.setAttribute('class', 'l4-ping');
        svg.querySelector('.l4-stns')!.appendChild(c); setTimeout(() => c.remove(), 950);
      }
      if (!done) lastT = -1;
      $('.l4-unit').textContent = done ? (Math.abs(target - HOME) === 1 ? 'estação até' : 'estações até') : 'passando por';
      $('.l4-dest').textContent = done ? ST[target].n : ST[Math.round(f)].n;
      const k = Math.abs(target - HOME);
      $('.l4-dots').innerHTML = Array.from({ length: k }, (_, j) => `<i class="${j < Math.floor(Math.abs(f - HOME) + 0.02) ? 'on' : ''}"></i>`).join('');
    }

    function info() {
      const st = ST[target];
      $('.l4-sentido').textContent = target >= HOME ? 'Sentido Luz' : 'Sentido Vila Sônia';
      $('.l4-conn').innerHTML = st.c
        ? st.c.map((c) => `<span><b style="background:${c[1]}">${c[0]}</b>${esc('Integração: ' + c[2])}</span>`).join('')
        : `<em>${target === 0 ? 'A outra ponta da linha, a uma estação do Solaris.' : 'Sem integração com outras linhas nesta estação.'}</em>`;
      root.querySelectorAll<HTMLButtonElement>('.l4-destinos button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.i) === target)));
    }

    function snap(i: number) {
      target = i; info(); const s0 = cur, dur = reduce ? 0 : Math.max(200, Math.abs(i - s0) * 300), t0 = performance.now();
      if (!dur) { cur = i; paint(cur); return; }
      const step = (t: number) => { const k = Math.min(1, (t - t0) / dur), e = 1 - (1 - k) ** 3; cur = s0 + (i - s0) * e; paint(cur); if (k < 1) anim = requestAnimationFrame(step); };
      anim = requestAnimationFrame(step);
    }

    function go(i: number) {
      iniciou = true; target = i; info(); cancelAnimationFrame(anim);
      const start = HOME, end = i, dur = reduce ? 0 : Math.max(700, Math.abs(end - start) * 380), t0 = performance.now();
      if (!dur) { cur = end; paint(cur); return; }
      const step = (t: number) => { const k = Math.min(1, (t - t0) / dur), e = k < .5 ? 4 * k * k * k : 1 - ((-2 * k + 2) ** 3) / 2; cur = start + (end - start) * e; paint(cur); if (k < 1) anim = requestAnimationFrame(step); };
      anim = requestAnimationFrame(step);
    }

    root.querySelectorAll<HTMLButtonElement>('.l4-destinos button').forEach((b) => { b.onclick = () => go(Number(b.dataset.i)); });
    const ro = new ResizeObserver(() => { if (fig.clientWidth !== W || fig.clientHeight !== H) build(); });
    ro.observe(fig);
    build(); info();
    // a viagem inicial começa quando o módulo entra na tela
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { go(INICIAL); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(fig);
    return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(anim); };
  }, []);

  return (
    <div ref={raiz} className="l4" aria-labelledby="l4-titulo">
      <div className="l4-ttl">
        <p className="l4-kick"><span className="l4-ro">4</span>Linha 4-Amarela</p>
        <h3 id="l4-titulo" className="l4-h">De casa ao seu destino pela Linha 4.</h3>
        <p className="l4-lead">O Solaris fica ao lado da Estação São Paulo-Morumbi. Escolha para onde você vai e veja o caminho pela linha.</p>
      </div>
      <div className="l4-placa" aria-live="polite">
        <div className="l4-barra"><span className="l4-ro">4</span><span className="l4-sentido">Sentido Luz</span></div>
        <div className="l4-corpo">
          <div className="l4-num">0</div>
          <div className="l4-unit">estações até</div>
          <div className="l4-dest">Faria Lima</div>
          <div className="l4-dots" />
          <div className="l4-conn" />
        </div>
      </div>
      <div className="l4-escolha">
        <div className="l4-destinos" role="group" aria-label="Destinos">
          {DESTINOS.map((i) => <button key={i} type="button" data-i={i} aria-pressed={i === INICIAL}>{ST[i].n}</button>)}
        </div>
        <p className="l4-hint"><span className="l4-mao" aria-hidden /><span className="l4-dica">Clique numa estação ou arraste o trem pela linha.</span></p>
      </div>
      <div className="l4-fig"><svg className="l4-svg" role="img" aria-label="Mapa da Linha 4-Amarela, de Vila Sônia a Luz, com o Solaris na Estação São Paulo-Morumbi" /></div>
      <div className="l4-rodape">
        <p>Traçado ilustrativo, com as estações na ordem da linha. Contagem a partir da Estação São Paulo-Morumbi.</p>
        <BotaoInteresse interesse="informacoes" origem="linha-4" className="botao botao--primario">Quero conhecer o Solaris</BotaoInteresse>
      </div>
    </div>
  );
}
