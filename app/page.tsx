import { Movimento } from '@/components/Movimento';
import { Cabecalho } from '@/components/Cabecalho';
import { Hero } from '@/components/Hero';
import { Viver, Localizacao, Diferenciais, AindaDaTempo, Duvidas, Fechamento, Rodape } from '@/components/Secoes';
import { Plantas } from '@/components/Plantas';
import { Lazer } from '@/components/Lazer';
import { BarraFixa } from '@/components/BarraFixa';

export default function Pagina() {
  return (
    <>
      <Cabecalho />
      <main>
        <Hero />
        <Viver />
        <Localizacao />
        <Plantas />
        <Lazer />
        <Diferenciais />
        <AindaDaTempo />
        <Duvidas />
        <Fechamento />
      </main>
      <Rodape />
      <BarraFixa />
      <Movimento />
    </>
  );
}
