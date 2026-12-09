'use client';
import { useEffect } from 'react';

/**
 * Movimento da página, sem tocar no markup das seções:
 * - revela blocos ao entrar na tela (com escalonamento entre irmãos);
 * - parallax leve nas fotos grandes;
 * - nada disso roda com "reduzir movimento" ligado, e o conteúdo nunca fica escondido sem JS.
 */
const REVELAR = [
  '.sobretitulo', '.titulo-secao', '.texto-lead', '.viver__texto > p', '.circulos', '.circulo',
  '.loc__lista li', '.l4', '.abas', '.planta', '.plantas__dir > *', '.lazer__topo > *',
  '.mosaico', '.carrossel', '.lazer__lista', '.chips li', '.dif__item', '.dif__nota',
  '.tempo__conteudo > *', '.depo__texto > *', '.depo__video', '.faq__cab > *', '.faq__item', '.fecho__conteudo > *', '.rodape__colunas > *',
].join(',');
const IMAGENS = '.loc__mapa, .plantas__decorado, .planta__img';
const PARALLAX: [string, number][] = [['.hero__foto img', 0.22], ['.tempo__foto img', 0.12], ['.fecho__fundo img', 0.18]];

export function Movimento() {
  useEffect(() => {
    const raiz = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { raiz.classList.remove('mov'); return; }
    raiz.classList.add('mov');

    // Revelar
    const alvos = Array.from(document.querySelectorAll<HTMLElement>(`${REVELAR}, ${IMAGENS}`));
    alvos.forEach((el) => {
      el.classList.add(el.matches(IMAGENS) ? 'r-img' : 'r');
      const irmaos = el.parentElement ? Array.from(el.parentElement.children).filter((n) => alvos.includes(n as HTMLElement)) : [];
      el.style.setProperty('--d', `${Math.min(irmaos.indexOf(el), 6) * 80}ms`);
    });
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    alvos.forEach((el) => io.observe(el));

    // Parallax
    const camadas = PARALLAX.flatMap(([sel, f]) => Array.from(document.querySelectorAll<HTMLElement>(sel)).map((el) => ({ el, f })));
    let pedido = 0;
    const pintar = () => {
      pedido = 0;
      const vh = window.innerHeight;
      camadas.forEach(({ el, f }) => {
        const moldura = el.closest('.hero__foto, .tempo__foto, .fecho__fundo') ?? el.parentElement!;
        const caixa = moldura.getBoundingClientRect();
        if (caixa.bottom < -100 || caixa.top > vh + 100) return;
        const centro = caixa.top + caixa.height / 2 - vh / 2;
        // escala 1.14 sobra 7% em cima e embaixo: o deslocamento nunca passa disso
        const limite = caixa.height * 0.065;
        const y = Math.max(-limite, Math.min(limite, -centro * f));
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(1.14)`;
      });
    };
    const agendar = () => { if (!pedido) pedido = requestAnimationFrame(pintar); };
    pintar();
    window.addEventListener('scroll', agendar, { passive: true });
    window.addEventListener('resize', agendar);

    return () => { io.disconnect(); window.removeEventListener('scroll', agendar); window.removeEventListener('resize', agendar); cancelAnimationFrame(pedido); };
  }, []);
  return null;
}
