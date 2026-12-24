import type { NextConfig } from "next";

const config: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // Endereço da página de localização no site antigo (Wix)
  async redirects() {
    return [{ source: "/blank-2", destination: "/#localizacao", permanent: true }];
  },
};

export default config;
