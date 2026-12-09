'use client';
import { asset } from '@/lib/base';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { NAV } from '@/lib/conteudo';
import { LogoSolaris } from './LogoSolaris';
import { ChevronDir, Fechar, Menu } from './Icones';
import { escolherInteresse } from './interesse';

export function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const [rolado, setRolado] = useState(false);

  useEffect(() => {
    const onScroll = () => setRolado(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [aberto]);

  return (
    <header className={`header${rolado ? ' is-rolado' : ''}`}>
      <div className="container header__barra">
        <a href="#topo" className="header__marcas" aria-label="Solaris JD Guedala, Engelux">
          <Image src={asset("/brand/engelux.svg")} alt="Engelux" width={107} height={17} priority unoptimized className="header__logo-engelux" />
          <span className="header__divisor" aria-hidden />
          <LogoSolaris cor="#5B343B" altura={40} />
        </a>
        <nav className="header__nav" aria-label="Seções da página">
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </nav>
        <a href="#cadastro" className="botao botao--secundario header__acao" onClick={() => escolherInteresse('visita')}>Agendar uma visita</a>
        <button type="button" className="header__menu-botao" aria-expanded={aberto} aria-controls="menu-mobile" aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} onClick={() => setAberto((v) => !v)}>
          {aberto ? <Fechar /> : <Menu />}
        </button>
      </div>
      <div id="menu-mobile" className="header__menu" data-aberto={aberto}>
        {NAV.map((n) => (
          <a key={n.href} className="item" href={n.href} onClick={() => setAberto(false)}>{n.label}<ChevronDir tamanho={20} /></a>
        ))}
        <a href="#cadastro" className="botao botao--primario" onClick={() => { setAberto(false); escolherInteresse('visita'); }}>Agendar uma visita</a>
      </div>
    </header>
  );
}
