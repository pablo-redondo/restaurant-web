/** @type {import('next').NextConfig} */
const nextConfig = {
  // Las fotos se sirven tal cual desde /public. En Cloudflare, el optimizador de
  // Next gasta el cupo mensual de transformaciones de toda la cuenta y, al
  // agotarse, cada foto devuelve un 500 (error 9422). Los originales ya son
  // WebP de unos 100 KB, así que optimizarlos apenas ahorraba nada.
  images: { unoptimized: true },
};

export default nextConfig;
