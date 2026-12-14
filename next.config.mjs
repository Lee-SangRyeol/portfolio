/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [],
  },
  compiler: {
    styledComponents: true,
  },
  eslint: {
    // Vercel/CI에서 interactive eslint 초기화 프롬프트로 빌드가 멈추지 않게 한다.
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/deck.html",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
