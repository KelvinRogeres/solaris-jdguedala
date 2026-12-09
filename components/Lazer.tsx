'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { LAZER_DESTAQUES, LAZER_ITENS } from '@/lib/conteudo';
import { ChevronDir, ChevronEsq } from './Icones';

function Foto({ i, sizes, priority = false, className = '' }: { i: number; sizes: string; priority?: boolean; className?: string }) {
  const d = LAZER_DESTAQUES[i];
  return (
    <figure className={`foto ${className}`} style={{ margin: 0 }}>
      <Image src={d.img.src} alt={d.img.alt} fill sizes={sizes} priority={priority} />
      <figcaption className="foto__tag">{d.legenda}</figcaption>
    </figure>
  );
}

export function Lazer() {
  const trilho = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);

  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => { if (e.isIntersecting && e.intersectionRatio > 0.6) setAtual(Number((e.target as HTMLElement).dataset.i)); });
    }, { root: el, threshold: [0.6] });
    el.querySelectorAll('[data-i]').forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const ir = (i: number) => {
    const alvo = trilho.current?.querySelector<HTMLElement>(`[data-i="${Math.max(0, Math.min(LAZER_DESTAQUES.length - 1, i))}"]`);
    alvo?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
  };

  return (
    <section id="lazer" className="secao bg-creme-100" aria-labelledby="lazer-titulo">
      <div className="container">
        <div className="lazer__topo">
          <div>
            <p className="sobretitulo">Lazer</p>
            <h2 id="lazer-titulo" className="titulo-secao" style={{ marginTop: 20 }}>Tempo livre que começa no elevador.</h2>
          </div>
          <p className="texto-lead">Piscina para o sábado, coworking para o dia de home office, espaço gourmet para receber quem você gosta. As áreas comuns são entregues equipadas e decoradas.</p>
        </div>

        <div className="mosaico">
          <Foto i={0} sizes="600px" />
          <div className="mosaico__grade">
            {[1, 2, 3, 4].map((i) => <Foto key={i} i={i} sizes="284px" />)}
          </div>
        </div>

        <div className="carrossel" aria-roledescription="carrossel" aria-label="Fotos do lazer">
          <div ref={trilho} className="carrossel__trilho" tabIndex={0} onKeyDown={(e) => { if (e.key === 'ArrowRight') ir(atual + 1); if (e.key === 'ArrowLeft') ir(atual - 1); }}>
            {LAZER_DESTAQUES.map((_, i) => (
              <div key={i} data-i={i} data-ativo={i === atual} className="carrossel__item" aria-label={`${i + 1} de ${LAZER_DESTAQUES.length}`}>
                <Foto i={i} sizes="82vw" className="carrossel__foto" />
              </div>
            ))}
          </div>
          <div className="carrossel__controles">
            <span className="carrossel__contador" aria-live="polite">{atual + 1} de {LAZER_DESTAQUES.length}</span>
            <button type="button" className="seta" aria-label="Foto anterior" disabled={atual === 0} onClick={() => ir(atual - 1)}><ChevronEsq /></button>
            <button type="button" className="seta" aria-label="Próxima foto" disabled={atual === LAZER_DESTAQUES.length - 1} onClick={() => ir(atual + 1)}><ChevronDir /></button>
          </div>
        </div>

        <div className="lazer__lista">
          <h3>Também no Solaris</h3>
          <ul className="chips">{LAZER_ITENS.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
        <p className="legenda-pequena" style={{ marginTop: 32 }}>Imagens: perspectivas ilustradas do empreendimento.</p>
      </div>
    </section>
  );
}
