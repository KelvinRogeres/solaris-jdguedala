import { asset } from '@/lib/base';
import Image from 'next/image';
import { CONTATO, DIFERENCIAIS, FAQ, IMAGENS } from '@/lib/conteudo';
import { Chevron, Conexao, IconeDiferencial, Pino, Trem } from './Icones';
import { LogoSolaris } from './LogoSolaris';
import { Linha4 } from './Linha4';
import { BotaoInteresse } from './BotaoInteresse';

export function Viver() {
  return (
    <section id="o-solaris" className="secao bg-creme-50" aria-labelledby="viver-titulo">
      <div className="container viver">
        <div className="viver__texto">
          <p className="sobretitulo">Viver no Solaris</p>
          <h2 id="viver-titulo" className="titulo-secao">Imagine uma terça-feira comum.</h2>
          <p>Você sai de casa e a Estação São Paulo-Morumbi está ali do lado. Pela Linha 4-Amarela, Pinheiros, Faria Lima e Paulista entram no caminho sem depender do carro.</p>
          <p>No fim do dia, o treino é no fitness do prédio, o jantar com os amigos tem espaço gourmet e a varanda vira o seu lugar para desacelerar.</p>
          <p className="destaque">Uma rotina mais simples, no lugar certo. É isso que o Solaris coloca ao seu alcance.</p>
        </div>
        <div className="circulos">
          <ul className="circulos__grupo" aria-label="Destaques do Solaris" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            <li className="circulo">Ao lado da Estação São Paulo-Morumbi</li>
            <li className="circulo">1 e 2 dorms com varanda</li>
            <li className="circulo">Lazer com rooftop</li>
          </ul>
          <p className="circulos__endereco">Solaris JD Guedala · R. Comendador Elias Assi, 360 · Caxingui, São Paulo</p>
        </div>
      </div>
    </section>
  );
}

export function Localizacao() {
  return (
    <section id="localizacao" className="secao bg-creme-100" aria-labelledby="loc-titulo">
      <div className="container">
        <div className="loc__colunas">
          <div className="loc__texto">
            <p className="sobretitulo">Localização</p>
            <h2 id="loc-titulo" className="titulo-secao">Toda São Paulo ao seu alcance.</h2>
            <p className="texto-lead">O Solaris fica no Caxingui, Zona Oeste de São Paulo, ao lado da Estação São Paulo-Morumbi da Linha 4-Amarela.</p>
            <ul className="loc__lista">
              <li><Trem color="#6B6C34" />Pela Linha 4-Amarela até a Luz, passando por Pinheiros, Faria Lima e Paulista.</li>
              <li><Conexao color="#6B6C34" />Integração com a Linha 9-Esmeralda em Pinheiros e com a Linha 2-Verde na Paulista.</li>
              <li><Pino color="#6B6C34" />R. Comendador Elias Assi, 360 · Caxingui, São Paulo - SP</li>
            </ul>
          </div>
          <div className="loc__mapa">
            <Image src={IMAGENS.mapa.src} alt={IMAGENS.mapa.alt} fill sizes="(max-width: 1023px) 100vw, 648px" />
          </div>
        </div>
        <div className="loc__modulo"><Linha4 /></div>
      </div>
    </section>
  );
}

export function Diferenciais() {
  return (
    <section className="secao bg-creme-50" aria-labelledby="dif-titulo">
      <div className="container">
        <p className="sobretitulo">Diferenciais</p>
        <h2 id="dif-titulo" className="titulo-secao" style={{ marginTop: 20 }}>Detalhes que facilitam a rotina.</h2>
        <ul className="dif__grade" style={{ listStyle: 'none', padding: 0 }}>
          {DIFERENCIAIS.map((d) => (
            <li key={d.titulo} className="dif__item">
              <IconeDiferencial nome={d.icone} />
              <div><h3>{d.titulo}</h3><p>{d.texto}</p></div>
            </li>
          ))}
        </ul>
        <p className="dif__nota">Também: infraestrutura para instalação de wi-fi nas áreas sociais comuns cobertas.</p>
      </div>
    </section>
  );
}

export function AindaDaTempo() {
  return (
    <section className="tempo" aria-labelledby="tempo-titulo">
      <div className="tempo__foto">
        <Image src={IMAGENS.kvMetro.src} alt={IMAGENS.kvMetro.alt} fill sizes="(max-width: 1023px) 100vw, 53vw" />
        <svg className="tempo__diag-mobile" viewBox="0 0 390 62" preserveAspectRatio="none" aria-hidden>
          <polygon points="0,12 390,62 0,62" fill="#5B343B" />
          <polygon points="0,0 390,50 390,62 0,12" fill="#96974F" />
        </svg>
      </div>
      <svg className="tempo__diagonais" viewBox="0 0 1440 640" preserveAspectRatio="none" aria-hidden>
        <polygon points="560,0 596,0 756,640 720,640" fill="#96974F" />
        <polygon points="596,0 1440,0 1440,640 756,640" fill="#5B343B" />
      </svg>
      <div className="tempo__conteudo">
        <p className="sobretitulo sobretitulo--escuro">Próximo passo</p>
        <h2 id="tempo-titulo" className="titulo-secao titulo-secao--claro">Ainda dá tempo de conhecer o Solaris.</h2>
        <p>O Solaris JD Guedala está em lançamento. Converse com um consultor da Engelux para conhecer as opções, tirar dúvidas sobre plantas, valores e formas de pagamento e, se quiser, agendar uma visita.</p>
        <ol className="passos">
          <li><b>01</b>Você deixa seus dados no formulário.</li>
          <li><b>02</b>Um consultor fala com você pelo telefone ou e-mail informado.</li>
          <li><b>03</b>Você recebe as informações ou combina a sua visita.</li>
        </ol>
        <div className="tempo__acoes">
          <BotaoInteresse interesse="informacoes" origem="ainda-da-tempo" className="botao botao--primario">Quero conversar com um consultor</BotaoInteresse>
          <a className="link-sublinhado" href={CONTATO.simulador} target="_blank" rel="noopener">Simular financiamento</a>
        </div>
      </div>
      <p className="tempo__credito">Imagem conceitual da campanha.</p>
    </section>
  );
}

export function Duvidas() {
  return (
    <section id="duvidas" className="secao bg-creme-50" aria-labelledby="faq-titulo">
      <div className="container faq">
        <div className="faq__cab">
          <p className="sobretitulo">Dúvidas</p>
          <h2 id="faq-titulo" className="titulo-secao">Perguntas frequentes</h2>
          <p className="texto-lead">O que não estiver aqui, o consultor responde no atendimento.</p>
        </div>
        <div>
          {FAQ.map((f, i) => (
            <details key={f.p} className="faq__item" open={i === 0}>
              <summary>{f.p}<Chevron /></summary>
              <p>{f.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Fechamento() {
  return (
    <section className="fecho" aria-labelledby="fecho-titulo">
      <div className="fecho__fundo"><Image src={IMAGENS.piscina.src} alt="" fill sizes="100vw" /></div>
      <div className="container fecho__conteudo">
        <LogoSolaris altura={64} />
        <h2 id="fecho-titulo" className="fecho__titulo">Se você já se imagina aqui, o próximo passo é uma conversa.</h2>
        <p className="fecho__sub">Fale com um consultor da Engelux e conheça as opções do Solaris JD Guedala.</p>
        <div className="fecho__acoes">
          <BotaoInteresse interesse="informacoes" origem="fechamento" className="botao botao--primario">Quero conhecer o Solaris</BotaoInteresse>
          <BotaoInteresse interesse="visita" origem="fechamento" className="link-sublinhado">Agendar uma visita</BotaoInteresse>
        </div>
        <p className="fecho__credito">Perspectiva ilustrada da piscina.</p>
      </div>
    </section>
  );
}

export function Rodape() {
  const col = (titulo: string, links: [string, string][]) => (
    <div className="rodape__col">
      <h3>{titulo}</h3>
      {links.map(([l, h]) => <a key={l} href={h}>{l}</a>)}
    </div>
  );
  const e = 'https://www.engelux.com.br';
  return (
    <footer className="rodape">
      <div className="container">
        <div className="rodape__colunas">
          <div className="rodape__inst">
            <Image src={asset("/brand/engelux-negativo.svg")} alt="Engelux" width={167} height={26} unoptimized />
            <p><small>Atendimento ao cliente</small><b><a href="tel:+551138973337">{CONTATO.atendimento}</a></b></p>
            <p><small>Fale com a Engelux</small><b><a href="tel:+551138973333">{CONTATO.engelux}</a></b></p>
            <p className="rodape__redes">
              <a href="https://www.instagram.com/engeluxconstrutora/">Instagram</a>·<a href="https://www.facebook.com/engeluxoficial/">Facebook</a>·<a href="https://www.youtube.com/c/EngeluxConstrutora">YouTube</a>·<a href="https://www.tiktok.com/@engeluxconstrutora">TikTok</a>
            </p>
          </div>
          {col('Imóveis à venda', [['Todos', `${e}/imoveis-a-venda`], ['Lançamento', `${e}/imoveis-a-venda/lancamento`], ['Em construção', `${e}/imoveis-a-venda/em-construcao`], ['Pronto para morar', `${e}/imoveis-a-venda/pronto-para-morar`], ['Unidades HIS-HMP', `${e}/his-hmp`]])}
          {col('Quem somos', [['A Engelux', `${e}/a-engelux`], ['Portfólio', `${e}/portfolio`]])}
          {col('Atendimento', [['Simulador', `${e}/simulador`], ['Parcerias', `${e}/parcerias`], ['Fale conosco', `${e}/fale-conosco`], ['Blog', `${e}/blog`], ['Área do cliente', 'https://engelux.multidadosti.com.br/login.php']])}
        </div>
        <div className="rodape__base">
          <span>© 2026 Engelux. Todos os direitos reservados.</span>
          <a href={CONTATO.privacidade}>Política de Privacidade</a>
        </div>
      </div>
    </footer>
  );
}
