import tailwindcss from "@tailwindcss/vite";
import adapter from "@sveltejs/adapter-node";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      adapter: adapter(),
      alias: {
        "@/*": "./src/lib/*",
        "@features/*": "./src/lib/features/*",
        "@components/*": "./src/lib/components/*",
        "@ui/*": "./src/lib/components/ui/*",
      },
    }),
  ],
});
