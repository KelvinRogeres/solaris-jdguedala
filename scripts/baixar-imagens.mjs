// Baixa as imagens oficiais direto do Figma e grava em public/images (webp).
// Uso: FIGMA_TOKEN=seu_token npm run imagens
// Token pessoal: Figma › Settings › Security › Personal access tokens (escopo "File content: read").
import { writeFile, mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const ARQUIVO = 'j0FGxNQtY8KsWjEtnVnhpg'; // Figma "Renovação de campanha"
// nome do arquivo → hash do preenchimento de imagem no Figma (página "Solaris · Página de vendas (KV)")
const IMAGENS = {
  'kv-pessoa': { hash: 'b6626e6e23e99af1154d3f15a143a76aeb63a15e', largura: 2400 },
  'totem-metro': { hash: 'e9ca3d85b6711b93a3d7999f404e31d69d3a9d23', largura: 900 },
  'kv-metro': { hash: '08d0e983b932f95472088bcca85e46e6d4d87ff0', largura: 2000 },
  'mapa-ilustrado': { hash: 'b427df3790e37af312a7ff9bed222f1c8174359e', largura: 1600 },
  'planta-1-dorm': { hash: 'a9d5282395438c36a75329436df80bfd22b55f00', largura: 1800 },
  'living-decorado': { hash: '0eb5be1df5c1829004b6608bc0f99794c5a09503', largura: 1600 },
  'piscina': { hash: '4ef2fa9f52e62aaf60f711e1c0a6672b7f927760', largura: 2400 },
  'coworking': { hash: '738a78c8874e6e668286addda417ae36511aab2b', largura: 1400 },
  'fitness': { hash: '75396f2e38065abc4fe4c2de08ab056c409b50cd', largura: 1400 },
  'redario': { hash: '6fc17d89d718161892fb6df235abad01d1f0c780', largura: 1400 },
  'gourmet': { hash: '0e12e71b2706cf8c2e2556f38ed14c0e25443502', largura: 1400 },
};

const token = (process.env.FIGMA_TOKEN ?? '').trim();
if (!token) { console.error('Defina FIGMA_TOKEN (token pessoal do Figma).'); process.exit(1); }

const r = await fetch(`https://api.figma.com/v1/files/${ARQUIVO}/images`, { headers: { 'X-Figma-Token': token } });
if (!r.ok) { console.error('Figma respondeu', r.status, await r.text(), '| token: começa com figd_?', token.startsWith('figd_'), '| tamanho', token.length); process.exit(1); }
const urls = (await r.json()).meta?.images ?? {};

await mkdir('public/images', { recursive: true });
for (const [nome, { hash, largura }] of Object.entries(IMAGENS)) {
  const url = urls[hash];
  if (!url) { console.warn(`× ${nome}: hash não encontrado no arquivo`); continue; }
  const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
  const saida = await sharp(buf).resize({ width: largura, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
  await writeFile(`public/images/${nome}.webp`, saida);
  console.log(`✓ ${nome}.webp (${Math.round(saida.length / 1024)} KB)`);
  if (nome === 'kv-pessoa') {
    // Recorte em retrato da área da personagem: mais leve e mais nítido no celular
    const meta = await sharp(saida).metadata();
    const w = Math.round(meta.height * 0.78), left = Math.round((meta.width - w) * 0.58);
    const leve = await sharp(saida).extract({ left, top: 0, width: w, height: meta.height }).webp({ quality: 78 }).toBuffer();
    await writeFile('public/images/kv-pessoa-mobile.webp', leve);
    console.log(`✓ kv-pessoa-mobile.webp (${Math.round(leve.length / 1024)} KB)`);
  }
}
