'use client';
import type { ReactNode } from 'react';
import { escolherInteresse, type Interesse } from './interesse';

/** Link para o formulário do hero que marca o interesse (informações ou visita) e a origem do clique. */
export function BotaoInteresse({ interesse, origem, className, children }: { interesse: Interesse; origem: string; className?: string; children: ReactNode }) {
  return (
    <a href="#cadastro" className={className} onClick={() => escolherInteresse(interesse, origem)}>
      {children}
    </a>
  );
}
