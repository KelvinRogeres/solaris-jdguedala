import Image from 'next/image';
import { IMAGENS } from '@/lib/conteudo';
import { FormularioLead } from './FormularioLead';

export function Hero() {
  return (
    <section id="cadastro" className="hero" aria-labelledby="hero-titulo">
      <div className="hero__visual">
        <div className="hero__foto">
          {/* Celular recebe uma versão de 900 px; telas maiores, a original */}
          <picture>
            <source media="(max-width: 767px)" srcSet={IMAGENS.kvPessoa.src.replace('.webp', '-mobile.webp')} />
            <img src={IMAGENS.kvPessoa.src} alt={IMAGENS.kvPessoa.alt} fetchPriority="high" decoding="async" className="hero__img" />
          </picture>
          <svg className="hero__diag-mobile" viewBox="0 0 390 220" preserveAspectRatio="none" aria-hidden>
            <polygon points="0,220 390,152 390,220" fill="#5B343B" />
            <polygon points="0,208 390,140 390,152 0,220" fill="#F7AB59" />
          </svg>
        </div>
        <svg className="hero__diagonais" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden>
          <polygon points="780,0 812,0 662,600 630,600" fill="#F7AB59" />
          <polygon points="812,0 1440,0 1440,600 662,600" fill="#5B343B" />
          <polygon points="1440,330 1440,600 1130,600" fill="#96974F" />
        </svg>
        <div className="hero__totem">
          <Image src={IMAGENS.totem.src} alt={IMAGENS.totem.alt} fill sizes="(max-width: 767px) 191px, 351px" />
        </div>
        <div className="hero__conteudo">
          <p className="selo"><span>Lançamento</span><span>Caxingui · Zona Oeste</span></p>
          <h1 id="hero-titulo" className="hero__h1">Sua próxima fase começa ao lado do metrô.</h1>
          <p className="hero__sub">Apartamentos de 1 e 2 dormitórios com varanda, ao lado da Estação São Paulo-Morumbi. Toda São Paulo ao seu alcance.</p>
        </div>
        <p className="hero__credito">Imagem conceitual da campanha.</p>
      </div>
      <div className="hero__cartao">
        <div className="container">
          <FormularioLead />
        </div>
      </div>
    </section>
  );
}
