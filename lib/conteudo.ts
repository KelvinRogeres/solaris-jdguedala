import { asset } from './base';
// Conteúdo da página. Fonte: Figma "Renovação de campanha" › "Solaris · Página de vendas (KV)"
// e página oficial engelux.com.br/solaris-jdguedala (08/12/2026). Itens marcados "VALIDAR" no README.

export const IMAGENS = {
  kvPessoa: { src: asset('/images/kv-pessoa.webp'), alt: 'Mulher em salto sobre a piscina do Solaris, imagem conceitual da campanha' },
  totem: { src: asset('/images/totem-metro.webp'), alt: 'Totem de orientação do metrô apontando para a estação' },
  kvMetro: { src: asset('/images/kv-metro.webp'), alt: 'Homem correndo na plataforma do metrô, imagem conceitual da campanha' },
  mapa: { src: asset('/images/mapa-ilustrado.webp'), alt: 'Mapa ilustrado do entorno do Solaris JD Guedala' },
  planta1: { src: asset('/images/planta-1-dorm.webp'), alt: 'Planta ilustrativa do apartamento de 1 dormitório com varanda' },
  decorado: { src: asset('/images/living-decorado.webp'), alt: 'Perspectiva ilustrada do living do apartamento decorado' },
  piscina: { src: asset('/images/piscina.webp'), alt: 'Perspectiva ilustrada da piscina' },
  coworking: { src: asset('/images/coworking.webp'), alt: 'Perspectiva ilustrada do coworking' },
  fitness: { src: asset('/images/fitness.webp'), alt: 'Perspectiva ilustrada do fitness' },
  redario: { src: asset('/images/redario.webp'), alt: 'Perspectiva ilustrada do redário' },
  gourmet: { src: asset('/images/gourmet.webp'), alt: 'Perspectiva ilustrada do espaço gourmet' },
} as const;

export const NAV = [
  { href: '#o-solaris', label: 'O Solaris' },
  { href: '#localizacao', label: 'Localização' },
  { href: '#plantas', label: 'Plantas' },
  { href: '#lazer', label: 'Lazer' },
  { href: '#duvidas', label: 'Dúvidas' },
];

export const LAZER_DESTAQUES = [
  { img: IMAGENS.piscina, legenda: 'Piscina · para desacelerar' },
  { img: IMAGENS.coworking, legenda: 'Coworking · para render' },
  { img: IMAGENS.fitness, legenda: 'Fitness · para cuidar de si' },
  { img: IMAGENS.redario, legenda: 'Redário · para pausar' },
  { img: IMAGENS.gourmet, legenda: 'Espaço gourmet · para receber' },
];

export const LAZER_ITENS = [
  'Lounge no rooftop', 'Quadra', 'Lounge da quadra', 'Playground', 'Brinquedoteca', 'Sala de jogos', 'Pet place',
  'Yoga', 'Churrasqueira', 'Salão de festas', 'Praça de apoio às festas', 'Lavanderia', 'Bicicletário',
];

export const DIFERENCIAIS = [
  { icone: 'sofa', titulo: 'Áreas comuns equipadas e decoradas', texto: 'O lazer já chega pronto para usar.' },
  { icone: 'caixa', titulo: 'Espaço delivery', texto: 'Um lugar próprio para receber entregas.' },
  { icone: 'raio', titulo: 'Gerador de energia', texto: 'Mais tranquilidade quando falta luz.' },
  { icone: 'acesso', titulo: 'Acessibilidade', texto: 'Rampas nos acessos sociais quando necessário, lavabos acessíveis e comunicação visual também em braile.' },
  { icone: 'bike', titulo: 'Bicicletário e mini mercado', texto: 'Bicicletário e espaço preparado para instalação de mini mercado.' },
  { icone: 'gota', titulo: 'Uso consciente da água', texto: 'Reuso de água da chuva nos jardins e na limpeza das áreas comuns, e vasos sanitários com economia de água.' },
] as const;

export const FAQ = [
  { p: 'Quais são as plantas do Solaris?', r: 'Apartamentos de 1 e 2 dormitórios, todos com varanda.' },
  { p: 'Onde fica o Solaris JD Guedala?', r: 'Na R. Comendador Elias Assi, 360, no Caxingui, Zona Oeste de São Paulo, ao lado da Estação São Paulo-Morumbi da Linha 4-Amarela.' },
  { p: 'O que tem de lazer?', r: 'Piscina, lounge no rooftop, quadra, playground, brinquedoteca, sala de jogos, pet place, coworking, fitness, yoga, redário, salão de festas, espaço gourmet e churrasqueira, entre outros. As áreas comuns são entregues equipadas e decoradas.' },
  { p: 'Como agendo uma visita?', r: 'Use o botão "Agendar uma visita" e deixe seus dados. Um consultor entra em contato para combinar dia, horário e local.' },
  { p: 'Posso simular o financiamento?', r: 'Sim. Use o simulador da Engelux em engelux.com.br/simulador. O consultor também apresenta as formas de pagamento disponíveis.' },
  { p: 'O cadastro reserva uma unidade?', r: 'Não. O cadastro só registra o seu interesse para que um consultor entre em contato.' },
];

export const CONTATO = {
  atendimento: '(11) 3897-3337',
  engelux: '(11) 3897-3333',
  privacidade: 'https://www.engelux.com.br/politica-de-privacidade',
  simulador: 'https://www.engelux.com.br/simulador',
};
