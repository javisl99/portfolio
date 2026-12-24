import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  redirects() {
    return [
      {
        source: "/cv/Javier-Sanchez-Lancha-CV-ES.pdf",
        destination: "/cv/Javier_Sanchez_Lancha_Master_CV_ES.pdf",
        permanent: true,
      },
      {
        source: "/cv/Javier-Sanchez-Lancha-CV-EN.pdf",
        destination: "/cv/Javier_Sanchez_Lancha_Master_CV_EN.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

