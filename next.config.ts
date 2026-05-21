import type { NextConfig } from "next";

const githubRepository = process.env.GITHUB_REPOSITORY;
const githubPagesBasePath = (() => {
  if (!process.env.GITHUB_ACTIONS || !githubRepository) {
    return "";
  }

  const [owner, repository] = githubRepository.split("/");
  return repository === `${owner}.github.io` ? "" : `/${repository}`;
})();

const nextConfig: NextConfig = {
  output: "export",
  basePath: githubPagesBasePath,
  assetPrefix: githubPagesBasePath,
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  webpack(config) {
    config.module.rules.unshift({
      test: /animal-island-ui[\\/]+dist[\\/]+files[\\/]+.*\.(png|svg|webp)$/i,
      type: "asset/resource"
    });
    return config;
  }
};

export default nextConfig;
