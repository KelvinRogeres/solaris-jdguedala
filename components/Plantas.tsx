'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { IMAGENS } from '@/lib/conteudo';
import { Fechar, Lupa, Seta } from './Icones';
import { BotaoInteresse } from './BotaoInteresse';

const ABAS = [
  { id: '1', curto: '1 dormitório', longo: '1 dormitório com varanda' },
  { id: '2', curto: '2 dormitórios', longo: '2 dormitórios com varanda' },
] as const;

export function Plantas() {
  const [aba, setAba] = useState<'1' | '2'>('1');
  const dialogo = useRef<HTMLDialogElement>(null);
  const origem = useRef<HTMLButtonElement>(null);

  const teclas = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); setAba((a) => (a === '1' ? '2' : '1')); }
  };

  return (
    <section id="plantas" className="secao bg-creme-50" aria-labelledby="plantas-titulo">
      <div className="container plantas">
        <div className="plantas__esq">
          <p className="sobretitulo">Plantas</p>
          <h2 id="plantas-titulo" className="titulo-secao">Escolha o tamanho da sua próxima fase.</h2>
          <p className="texto-lead">Plantas de 1 e 2 dormitórios, todas com varanda. Veja como os ambientes se organizam e receba as plantas completas com um consultor.</p>
          <div className="abas" role="tablist" aria-label="Tipologias" onKeyDown={teclas}>
            {ABAS.map((a) => (
              <button key={a.id} id={`aba-${a.id}`} role="tab" type="button" className="seletor" aria-selected={aba === a.id} aria-controls={`painel-${a.id}`} tabIndex={aba === a.id ? 0 : -1} onClick={() => setAba(a.id)}>
                <span className="so-desktop">{a.longo}</span><span className="so-mobile">{a.curto}</span>
              </button>
            ))}
          </div>
          <div id={`painel-${aba}`} role="tabpanel" aria-labelledby={`aba-${aba}`} className="planta">
            {aba === '1' ? (
              <>
                <div className="planta__img">
                  <Image src={IMAGENS.planta1.src} alt={IMAGENS.planta1.alt} fill sizes="(max-width: 1023px) 100vw, 606px" />
                  <button ref={origem} type="button" className="planta__ampliar" onClick={() => dialogo.current?.showModal()}>
                    <Lupa /> Ampliar planta
                  </button>
                </div>
                <p className="legenda-pequena" style={{ fontSize: 13 }}>Planta ilustrativa do apartamento de 1 dormitório com varanda. Medidas e opções de cada unidade são apresentadas pelo consultor.</p>
              </>
            ) : (
              <div className="planta__vazia">
                <p>As plantas de 2 dormitórios (ponta e meio) são apresentadas pelo consultor.</p>
                <BotaoInteresse interesse="informacoes" origem="plantas-2-dorms" className="botao botao--secundario">Receber a planta</BotaoInteresse>
              </div>
            )}
          </div>
        </div>
        <div className="plantas__dir">
          <div className="foto plantas__decorado">
            <Image src={IMAGENS.decorado.src} alt={IMAGENS.decorado.alt} fill sizes="(max-width: 1023px) 100vw, 480px" />
            <span className="foto__tag">Living · apartamento decorado</span>
          </div>
          <p className="legenda-pequena">Perspectiva ilustrada. Móveis e objetos de decoração não fazem parte do imóvel.</p>
          <BotaoInteresse interesse="informacoes" origem="plantas" className="botao botao--secundario">Receber as plantas <Seta /></BotaoInteresse>
        </div>
      </div>

      <dialog ref={dialogo} className="lightbox" aria-label="Planta ampliada" onClose={() => origem.current?.focus()} onClick={(e) => { if (e.target === dialogo.current) dialogo.current?.close(); }}>
        <div className="lightbox__topo">
          <span>1 dormitório com varanda</span>
          <button type="button" className="lightbox__fechar" aria-label="Fechar" onClick={() => dialogo.current?.close()}><Fechar /></button>
        </div>
        <div className="lightbox__img">
          <Image src={IMAGENS.planta1.src} alt={IMAGENS.planta1.alt} fill sizes="960px" />
        </div>
        <p className="legenda-pequena" style={{ color: '#FBF7F1', textAlign: 'center', padding: 12 }}>Planta ilustrativa. No celular, use dois dedos para ampliar.</p>
      </dialog>
    </section>
  );
}
