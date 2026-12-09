'use client';
import { useEffect, useState } from 'react';
import { escolherInteresse } from './interesse';

/** Mobile: aparece quando o formulário do hero sai da tela e some quando ele volta ou o teclado abre. */
export function BarraFixa() {
  const [visivel, setVisivel] = useState(false);
  useEffect(() => { document.documentElement.dataset.barra = String(visivel); }, [visivel]);

  useEffect(() => {
    const form = document.getElementById('cadastro');
    if (!form) return;
    let formVisivel = true;
    let teclado = false;
    const atualizar = () => setVisivel(!formVisivel && !teclado && window.scrollY > 300);
    const io = new IntersectionObserver(([e]) => { formVisivel = e.isIntersecting; atualizar(); }, { threshold: 0.05 });
    io.observe(form);
    const foco = (e: FocusEvent) => { teclado = (e.target as HTMLElement)?.matches?.('input, textarea, select') ?? false; atualizar(); };
    window.addEventListener('focusin', foco);
    window.addEventListener('focusout', () => { teclado = false; atualizar(); });
    return () => { io.disconnect(); window.removeEventListener('focusin', foco); };
  }, []);

  return (
    <div className="barra-fixa" data-visivel={visivel} aria-hidden={!visivel}>
      <div className="barra-fixa__texto">
        <b>Solaris JD Guedala</b>
        <span>1 e 2 dorms com varanda</span>
      </div>
      <a href="#cadastro" className="botao botao--primario" tabIndex={visivel ? 0 : -1} style={{ minHeight: 48, padding: '12px 20px' }} onClick={() => escolherInteresse('informacoes', 'barra-fixa')}>
        Quero conhecer
      </a>
    </div>
  );
}
