import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // CI passes the Pages URL, which follows the custom domain.
  site: process.env.SITE_URL || "https://oils.habibium.com",
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
