import adapter from "@sveltejs/adapter-node";

/** @type {import('@sveltejs/kit').Config} */
const config = {
  runes: true,
  kit: {
    adapter: adapter(),
    alias: {
      "@/*": "./src/lib/*",
      "@features/*": "./src/lib/features/*",
      "@components/*": "./src/lib/components/*",
      "@ui/*": "./src/lib/components/ui/*",
    },
  },
};

export default config;
