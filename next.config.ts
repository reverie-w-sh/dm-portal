import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dm-game.com",
      },
    ],
  },
  // Серверная функция не должна упаковывать большие статические файлы из public:
  // хостинг раздаёт их отдельно. Без этого функция получается больше лимита
  // Netlify, потому что opengraph-image читает файлы из public по динамическому пути.
  // В функции остаются шрифты, иконки и images/about (нужны для карточек игроков).
  outputFileTracingExcludes: {
    "*": [
      "public/gallery/**",
      "public/gifts/**",
      "public/og/**",
      "public/kp-maps/**",
      "public/images/world/**",
      "public/images/hunter-guide/**",
      "public/images/vampire-tomb/**",
      "public/images/links/**",
      "public/images/players/characters/**",
    ],
  },
};

export default nextConfig;
