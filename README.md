# Solaris JD Guedala · página de vendas (Next.js)

Página de vendas do Solaris JD Guedala (Engelux), implementada a partir do Figma
**"Renovação de campanha" › "Solaris · Página de vendas (KV)"** (desktop `2030:541`, mobile `2033:662`),
com o módulo interativo da Linha 4.

- **Repositório:** https://github.com/KelvinRogeres/solaris-jdguedala
- **Prévia publicada:** https://kelvinrogeres.github.io/solaris-jdguedala/ (GitHub Pages, `noindex`)

## Stack

Next.js 15 (App Router, TypeScript), React 19, CSS puro com tokens (`app/globals.css`), sem biblioteca de UI
ou de animação. Fonte Montserrat servida pelo próprio site (`@fontsource-variable/montserrat`).
Node 22.

## Rodar

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # gera o site estático em out/
```

As imagens oficiais já estão em `public/images` (WebP). Só rode `npm run imagens` se alguma imagem mudar
no Figma: precisa de `FIGMA_TOKEN` com escopo *File content: read*.

## Publicação: site estático

O projeto sai como **site estático** (`output: 'export'` em `next.config.mjs`). O `npm run build` gera a pasta
`out/`, que pode ir para qualquer hospedagem de arquivos: S3/CloudFront, Netlify, Vercel, servidor da Engelux.

| Variável (no build) | Para quê |
|---|---|
| `BASE_PATH` | Subpasta onde o site fica. Vazio = raiz do domínio. No GitHub Pages é `/solaris-jdguedala`. Ex.: `BASE_PATH=/solaris-jdguedala npm run build` |
| `NEXT_PUBLIC_LEAD_ENDPOINT` | URL que recebe o lead (CRM ou webhook). **Sem ela o formulário fica em modo demonstração:** valida, mostra sucesso e não envia nada. |
| `NEXT_PUBLIC_GTM_ID` | Opcional. Carrega o Google Tag Manager. |
| `NEXT_PUBLIC_WHATSAPP` | Número do WhatsApp do botão flutuante, só dígitos com DDI e DDD (ex.: `5511999999999`). **Sem ele, o botão leva ao formulário do topo.** |

No GitHub Pages, essas variáveis vêm de *Settings › Secrets and variables › Actions › Variables*
(`LEAD_ENDPOINT`, `GTM_ID`, `WHATSAPP`). O workflow está em `.github/workflows/deploy.yml`.

### Envio do lead: decisão do dev

O formulário faz `POST` JSON **direto do navegador** para `NEXT_PUBLIC_LEAD_ENDPOINT`
(`components/FormularioLead.tsx`, função de envio). Isso exige:

- o endpoint aceitar CORS do domínio da página;
- **nenhum segredo no front**: o que tiver `NEXT_PUBLIC_` vai para o navegador.

Se o CRM exigir token, o caminho é um intermediário no servidor. Duas opções:

1. Uma função serverless (Vercel/Netlify/Lambda) que recebe o POST e repassa com o token.
2. Tirar `output: 'export'` do `next.config.mjs`, hospedar o Next em modo servidor e recriar
   `app/api/lead/route.ts`. Ele existiu no histórico do Git, no commit inicial: valida e repassa para
   `LEAD_ENDPOINT` com `LEAD_TOKEN` opcional.

Payload: `nome, telefone (só dígitos), email, interesse (informacoes | visita), origem, consentimento, empreendimento, utm{}`.

Eventos no `dataLayer`: `form_start`, `submit_error {campo}`, `submit_success {interesse, origem}`, `whatsapp_click {destino}`, `video_play {video}`.

## Estrutura

```
app/              layout (metadados, GTM), page.tsx, globals.css (tokens e todas as seções)
components/       Cabecalho, Hero + FormularioLead, Secoes (Viver, Localização, Diferenciais,
                  Ainda dá tempo, Dúvidas, Fechamento, Rodapé), Plantas, Lazer, Linha4,
                  BarraFixa, Movimento (animações de rolagem e parallax)
lib/conteudo.ts   listas, FAQ, contatos e mapa das imagens
lib/base.ts       prefixo de BASE_PATH para arquivos de /public
public/images     fotos (WebP); kv-pessoa-mobile.webp é o recorte vertical do hero para celular
public/brand      logos Engelux (SVG)
scripts/          baixar-imagens.mjs (Figma → WebP)
```

Ao adicionar imagem nova em `/public`, use `asset('/images/x.webp')` (de `lib/base.ts`). Senão o caminho
quebra quando houver `BASE_PATH`.

## Comportamento

- **Formulário no hero** (`#cadastro`): nome, telefone/WhatsApp com máscara, e-mail e aceite obrigatório.
  Valida ao sair do campo e ao enviar, leva o foco ao primeiro erro e tem os estados enviando, falha e sucesso.
- **"Agendar uma visita"** (cabeçalho, fechamento): leva ao formulário já marcado como visita. Os outros CTAs
  marcam "informações", e cada um registra a origem do clique.
- **Linha 4**: destinos, toque nas estações, trem arrastável, setas do teclado. A viagem inicial começa quando
  o módulo entra na tela. No celular, o painel de leitura fica fixo enquanto o mapa rola.
- **Plantas**: abas 1/2 dorms e planta ampliada em `<dialog>`.
- **Lazer**: mosaico no desktop; carrossel por arrasto com setas e contador no celular.
- **Barra fixa (mobile)**: aparece quando o formulário sai da tela e some quando o teclado abre.
- **WhatsApp flutuante** (`components/WhatsAppFlutuante.tsx`): acompanha a navegação, com anel pulsante e balão de convite uma vez por visita. No celular aparece junto com a barra fixa, acima dela.
- **Depoimento** (`components/Depoimento.tsx`): vídeo do YouTube `rWWDL3mvnME`. Carrega só a capa; o player (youtube-nocookie) entra ao tocar.
- **Totem do hero**: só aparece a partir de 1280 px, na emenda entre foto e texto. Abaixo disso, fica escondido.

## Animações

Tudo em CSS mais `components/Movimento.tsx`, sem bibliotecas:

- **Entrada do hero**: keyframes CSS. Zoom da foto, depois selo, título, texto e formulário em sequência.
- **Revelar ao rolar**: o `Movimento` aplica as classes `.r`/`.r-img` aos seletores da lista `REVELAR` e marca `.on`
  via IntersectionObserver, com atraso escalonado entre irmãos (`--d`). Para incluir um bloco, acrescente o
  seletor na lista; o markup não muda.
- **Parallax**: fotos do hero, "Ainda dá tempo" e fechamento. O deslocamento é limitado para nunca expor a borda.
- **Microinterações**: botões, menu mobile em cortina, cabeçalho translúcido ao rolar, FAQ com
  abertura suave (onde o navegador suporta `::details-content`), carrossel com o cartão fora de foco recuado.
- **Acessibilidade**: com `prefers-reduced-motion: reduce`, nada se move e nada fica oculto. Sem JS, todo o
  conteúdo aparece; as classes de ocultação só entram depois que o script roda.

## Diferenças em relação ao Figma

- **Módulo Linha 4**: usa a versão interativa aprovada (traçado curvo, trem arrastável), não o desenho reto do Figma.
- **Campos**: 44 px no desktop e 50 px no celular (o componente Flexible do DS tem 40 px).
- **Hero mobile**: foto em tela cheia com o título sobre ela, em vez da diagonal. Totem oculto no celular e no tablet.
- **Texto do aceite**: "pelo canal escolhido" virou "pelos contatos informados", porque o seletor de canal saiu do formulário.

## Validar antes de publicar no domínio final

1. **Totem "A 5 MIN A PÉ"** (imagem do hero no desktop): o site oficial diz "ao lado da Estação"; o tempo a pé não tem fonte.
2. Disponibilidade de unidades (sustenta "Ainda dá tempo"); status lançamento × pré-lançamento.
3. Número do endereço (360 no site oficial; um portal cita 332).
4. Texto de consentimento e link da política com o jurídico/DPO.
5. Plantas de 2 dormitórios para a aba 2.
6. Abrangência do gerador de energia.
7. Destino do lead (CRM), CORS e fila de atendimento.
   Número de WhatsApp do botão flutuante (variável `NEXT_PUBLIC_WHATSAPP`) e se o atendimento por ali é direto ou passa por cadastro, como na página oficial.
8. Retirar o `robots: noindex` de `app/layout.tsx` ao publicar no domínio oficial.
