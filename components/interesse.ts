// Liga os CTAs da página ao formulário do hero. "Agendar uma visita" marca o interesse como visita;
// os demais CTAs mantêm "informações". O formulário escuta o evento e foca o primeiro campo vazio.
export type Interesse = 'informacoes' | 'visita';
export const EVENTO_INTERESSE = 'solaris:interesse';

export function escolherInteresse(interesse: Interesse, origem?: string) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(EVENTO_INTERESSE, { detail: { interesse, origem } }));
}
