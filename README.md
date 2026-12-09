# Solaris JD Guedala · página de vendas (Next.js)

Implementação da página desenhada no Figma **"Renovação de campanha" › "Solaris · Página de vendas (KV)"**
(desktop `2030:541`, mobile `2033:662`), com o módulo interativo da Linha 4.

## Rodar

```bash
npm install
FIGMA_TOKEN=seu_token npm run imagens   # baixa as imagens oficiais do Figma para public/images
npm run dev                              # http://localhost:3000
npm run build && npm start               # produção
```

As imagens em `public/images` vêm como **placeholders** (fundo de cor com a palavra PLACEHOLDER).
`npm run imagens` troca todas pelas originais do Figma, já convertidas para WebP. O token é pessoal:
Figma › Settings › Security › Personal access tokens (escopo *File content: read*).

## Variáveis de ambiente (`.env.local`)

| Variável | Para quê |
|---|---|
| `LEAD_ENDPOINT` | URL que recebe o lead (CRM, webhook). Sem ela, `/api/lead` só valida e responde 200. |
| `LEAD_TOKEN` | Opcional. Enviado como `Authorization: Bearer` para o `LEAD_ENDPOINT`. |
| `NEXT_PUBLIC_GTM_ID` | Opcional. Carrega o Google Tag Manager. |

Payload enviado: `nome, telefone (só dígitos), email, interesse (informacoes | visita), origem, consentimento, empreendimento, utm{}`.

Eventos no `dataLayer`: `form_start`, `submit_error {campo}`, `submit_success {interesse, origem}`.

## Estrutura

```
app/            layout (metadados, GTM), página, globals.css (tokens do Figma), api/lead
components/     Cabecalho, Hero + FormularioLead, Secoes (Viver, Localização, Diferenciais,
                Ainda dá tempo, Dúvidas, Fechamento, Rodapé), Plantas, Lazer, Linha4, BarraFixa
lib/conteudo.ts textos de listas, FAQ, contatos e mapa das imagens
scripts/        baixar-imagens.mjs
```

## Comportamento

- **Formulário no hero** (`#cadastro`): nome, telefone/WhatsApp (máscara), e-mail e aceite obrigatório.
  Valida ao sair do campo e ao enviar, foca o primeiro erro, estados de envio, falha e sucesso.
- **"Agendar uma visita"** (cabeçalho, fechamento) leva ao formulário já marcado como visita:
  aparece uma linha avisando e o botão vira "Pedir agendamento". Os outros CTAs marcam "informações".
  Cada CTA registra a origem do clique.
- **Linha 4**: destinos, toque/clique nas estações, trem arrastável, setas do teclado. A viagem inicial
  começa quando o módulo entra na tela. No celular, o painel de leitura fica fixo no topo enquanto o mapa rola.
- **Plantas**: abas 1/2 dorms (setas do teclado), planta ampliada em `<dialog>` com zoom por pinça.
- **Lazer**: mosaico no desktop, carrossel por arrasto com setas e contador no celular (sem rotação automática).
- **Barra fixa (mobile)**: aparece quando o formulário sai da tela; some quando ele volta ou o teclado abre.
- Fonte Montserrat servida pelo próprio site (`@fontsource-variable/montserrat`), sem Google Fonts.
- `prefers-reduced-motion` desliga animações. `robots: noindex` até a publicação no domínio final.

## Diferenças em relação ao Figma

- **Módulo Linha 4**: usa a versão interativa aprovada (traçado curvo, trem arrastável), não o desenho reto do Figma.
- **Campos**: 44 px no desktop e 48 px no celular (o componente Flexible do DS tem 40 px).
- **Texto do aceite**: "pelo canal escolhido" virou "pelos contatos informados", porque o seletor de canal saiu do formulário.
  Pelo mesmo motivo, o passo 01 de "Ainda dá tempo" virou "Você deixa seus dados no formulário."

## Validar antes de publicar

1. **Totem "A 5 MIN A PÉ"** (imagem do hero): o site oficial diz "ao lado da Estação"; o tempo a pé não tem fonte.
2. Disponibilidade de unidades (sustenta "Ainda dá tempo"); status lançamento × pré-lançamento.
3. Número do endereço (360 no site oficial; um portal cita 332).
4. Texto de consentimento e link da política com o jurídico/DPO.
5. Plantas de 2 dormitórios (ponta e meio) para a aba 2.
6. Abrangência do gerador de energia.
7. Destino do lead (CRM) e fila de atendimento.
