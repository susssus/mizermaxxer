import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";

const site = process.env.SITE_URL ?? "https://mizermaxxer.org";

const cloudflare = process.env.CLOUDFLARE_BUILD === "1";

const correctionRoute = {
  name: "vercel-correction-route",
  hooks: {
    "astro:config:setup": ({ injectRoute }) => {
      injectRoute({
        pattern: "/api/correction",
        entrypoint: new URL("./src/server/correction.ts", import.meta.url),
      });
    },
  },
};

export default defineConfig({
  site,
  output: "static",
  adapter: cloudflare ? undefined : vercel(),
  integrations: cloudflare ? [sitemap()] : [sitemap(), correctionRoute],
  vite: {
    define: { "import.meta.env.PUBLIC_CLOUDFLARE_BUILD": JSON.stringify(cloudflare) },
  },
});
