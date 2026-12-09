'use client';
import { useEffect, useState } from 'react';
import { escolherInteresse } from './interesse';

/**
 * Botão flutuante de WhatsApp que acompanha a navegação.
 * - Com NEXT_PUBLIC_WHATSAPP (só dígitos, com DDI e DDD, ex.: 5511999999999) abre a conversa com mensagem pronta.
 * - Sem o número, leva ao formulário do topo (a página oficial também pede os dados antes do WhatsApp).
 * - Um balão de convite aparece uma vez por visita; o anel pulsa para chamar atenção, salvo com "reduzir movimento".
 */
const NUMERO = (process.env.NEXT_PUBLIC_WHATSAPP ?? '').replace(/\D/g, '');
const MENSAGEM = 'Olá! Vim pela página do Solaris JD Guedala e quero saber mais sobre o empreendimento.';
const CHAVE = 'solaris:whats-balao';

const evento = (event: string, dados: Record<string, unknown> = {}) => {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  (w.dataLayer ??= []).push({ event, ...dados });
};

export function WhatsAppFlutuante() {
  const [visivel, setVisivel] = useState(false);
  const [balao, setBalao] = useState(false);

  useEffect(() => {
    // aparece depois que a pessoa começa a rolar (ou em 2,5 s), para não competir com a entrada do topo
    const mostrar = () => setVisivel(true);
    const t = setTimeout(mostrar, 2500);
    const rolar = () => { if (window.scrollY > 120) mostrar(); };
    window.addEventListener('scroll', rolar, { passive: true });

    let jaViu = false;
    try { jaViu = sessionStorage.getItem(CHAVE) === '1'; } catch { /* navegação privada */ }
    const tb = jaViu ? undefined : setTimeout(() => setBalao(true), 7000);
    const tf = jaViu ? undefined : setTimeout(() => setBalao(false), 15000);
    return () => { clearTimeout(t); clearTimeout(tb); clearTimeout(tf); window.removeEventListener('scroll', rolar); };
  }, []);

  const fecharBalao = () => {
    setBalao(false);
    try { sessionStorage.setItem(CHAVE, '1'); } catch { /* ignora */ }
  };

  const href = NUMERO ? `https://wa.me/${NUMERO}?text=${encodeURIComponent(MENSAGEM)}` : '#cadastro';

  return (
    <div className="whats" data-visivel={visivel}>
      {balao && (
        <div className="whats__balao" role="status">
          <p><strong>Ficou com alguma dúvida?</strong> Fale com um consultor da Engelux.</p>
          <button type="button" onClick={fecharBalao} aria-label="Fechar convite">×</button>
        </div>
      )}
      <a
        className="whats__botao"
        href={href}
        {...(NUMERO ? { target: '_blank', rel: 'noopener' } : {})}
        aria-label={NUMERO ? 'Conversar pelo WhatsApp (abre em nova aba)' : 'Falar com um consultor'}
        tabIndex={visivel ? 0 : -1}
        onClick={() => {
          fecharBalao();
          evento('whatsapp_click', { destino: NUMERO ? 'whatsapp' : 'formulario' });
          if (!NUMERO) escolherInteresse('informacoes', 'whatsapp-flutuante');
        }}
      >
        <span className="whats__anel" aria-hidden />
        <span className="whats__anel whats__anel--2" aria-hidden />
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
          <path transform="translate(7.2 7.2) scale(.4)" fill="#fff" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      </a>
    </div>
  );
}
