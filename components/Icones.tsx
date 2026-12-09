import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement> & { tamanho?: number };
const base = (tamanho = 24, cor = 'currentColor', largura = 1.6) => ({
  width: tamanho, height: tamanho, viewBox: '0 0 24 24', fill: 'none', stroke: cor,
  strokeWidth: largura, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true,
});

export const Seta = ({ tamanho = 20, ...p }: P) => (<svg {...base(tamanho, 'currentColor', 2)} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const Chevron = ({ tamanho = 24, ...p }: P) => (<svg {...base(tamanho, 'currentColor', 2)} {...p}><path d="M6 9l6 6 6-6" /></svg>);
export const ChevronDir = ({ tamanho = 22, ...p }: P) => (<svg {...base(tamanho, 'currentColor', 1.8)} {...p}><path d="m9 18 6-6-6-6" /></svg>);
export const ChevronEsq = ({ tamanho = 22, ...p }: P) => (<svg {...base(tamanho, 'currentColor', 1.8)} {...p}><path d="m15 18-6-6 6-6" /></svg>);
export const Menu = ({ tamanho = 22, ...p }: P) => (<svg {...base(tamanho, 'currentColor', 1.8)} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>);
export const Fechar = ({ tamanho = 22, ...p }: P) => (<svg {...base(tamanho, 'currentColor', 1.8)} {...p}><path d="M18 6 6 18M6 6l12 12" /></svg>);
export const Lupa = ({ tamanho = 18, ...p }: P) => (<svg {...base(tamanho, 'currentColor', 1.8)} {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5M11 8v6M8 11h6" /></svg>);
export const Check = ({ tamanho = 26, ...p }: P) => (<svg {...base(tamanho, 'currentColor', 2)} {...p}><path d="M20 6 9 17l-5-5" /></svg>);
export const Alerta = ({ tamanho = 18, ...p }: P) => (<svg {...base(tamanho, 'currentColor', 1.8)} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16h.01" /></svg>);
export const Trem = ({ tamanho = 24, ...p }: P) => (<svg {...base(tamanho)} {...p}><path d="M8 3.1V7a4 4 0 0 0 8 0V3.1" /><path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z" /><path d="m8 19-2 3" /><path d="m16 19 2 3" /></svg>);
export const Conexao = ({ tamanho = 24, ...p }: P) => (<svg {...base(tamanho)} {...p}><path d="M16 3h5v5M21 3l-7 7M8 21H3v-5M3 21l7-7" /></svg>);
export const Pino = ({ tamanho = 24, ...p }: P) => (<svg {...base(tamanho)} {...p}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>);

const DIF: Record<string, string> = {
  sofa: '<path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2z"/><path d="M5 18v2M19 18v2"/>',
  caixa: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  raio: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  acesso: '<circle cx="12" cy="4" r="2"/><path d="M12 6v7h5l2 6M12 9H7M9 13a5 5 0 1 0 6 6"/>',
  bike: '<circle cx="6" cy="17" r="3.5"/><circle cx="18" cy="17" r="3.5"/><path d="M6 17l4-8h5l3 8M9 6h3M10 9l4 8"/>',
  gota: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
};
export const IconeDiferencial = ({ nome }: { nome: string }) => (
  <svg {...base(28, '#6B6C34')} dangerouslySetInnerHTML={{ __html: DIF[nome] ?? '' }} />
);
