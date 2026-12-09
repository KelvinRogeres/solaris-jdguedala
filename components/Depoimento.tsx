'use client';
import { useState } from 'react';
import { BotaoInteresse } from './BotaoInteresse';
import { Seta } from './Icones';

/**
 * Depoimento em vídeo (YouTube). Carrega só a capa; o player entra ao tocar,
 * pelo domínio youtube-nocookie (sem cookies de rastreio antes do play).
 */
const VIDEO = 'rWWDL3mvnME';
const TITULO_VIDEO = 'Conquista do apartamento próprio aos 43 anos: conheça a história da nossa cliente no Solaris!';

export function Depoimento() {
  const [tocando, setTocando] = useState(false);
  const [capa, setCapa] = useState(`https://i.ytimg.com/vi/${VIDEO}/maxresdefault.jpg`);

  return (
    <section className="secao depo" aria-labelledby="depo-titulo">
      <div className="container depo__grade">
        <div className="depo__texto">
          <p className="sobretitulo">Quem já escolheu</p>
          <h2 id="depo-titulo" className="titulo-secao">O apartamento próprio, conquistado no Solaris.</h2>
          <p className="texto-lead">Assista à história de uma cliente que realizou o sonho do apartamento próprio aos 43 anos no Solaris JD Guedala.</p>
          <BotaoInteresse interesse="informacoes" origem="depoimento" className="botao botao--primario">
            Quero conhecer o Solaris <Seta />
          </BotaoInteresse>
        </div>

        <div className="depo__video">
          {tocando ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title={TITULO_VIDEO}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button type="button" className="depo__capa" onClick={() => {
              setTocando(true);
              const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
              (w.dataLayer ??= []).push({ event: 'video_play', video: VIDEO });
            }} aria-label={`Assistir ao vídeo: ${TITULO_VIDEO}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={capa} alt="" loading="lazy" decoding="async"
                onError={(e) => { if (capa.includes('maxres')) setCapa(`https://i.ytimg.com/vi/${VIDEO}/hqdefault.jpg`); else e.currentTarget.style.visibility = 'hidden'; }} />
              <span className="depo__play" aria-hidden>
                <svg width="28" height="28" viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
              </span>
              <span className="depo__legenda" aria-hidden>Assistir ao depoimento</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
