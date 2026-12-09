/** @type {import('next').NextConfig} */
// Publicação estática (GitHub Pages). BASE_PATH vazio = raiz do domínio.
const basePath = process.env.BASE_PATH ?? '';

const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
export default nextConfig;
