import { BotaoInteresse } from './BotaoInteresse';
import { Seta } from './Icones';

/** Depoimento em vídeo: player do YouTube embutido (youtube-nocookie, carregamento preguiçoso). */
const VIDEO = 'rWWDL3mvnME';
const TITULO_VIDEO = 'Conquista do apartamento próprio aos 43 anos: conheça a história da nossa cliente no Solaris!';

export function Depoimento() {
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
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO}?rel=0&modestbranding=1&playsinline=1`}
            title={TITULO_VIDEO}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
