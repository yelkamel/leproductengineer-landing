import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Firebase Hosting sert des fichiers statiques : pas de serveur Node.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  transpilePackages: ["@lpe/curriculum", "@lpe/ui"],
  // L'heure du build, figée dans le bundle : le premier rendu client du tunnel masterclass
  // part du même état de lancement que le HTML statique (sinon erreur d'hydratation #418).
  env: { LPE_BUILD_TIME: new Date().toISOString() },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
