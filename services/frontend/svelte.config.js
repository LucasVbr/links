import adapter from "@sveltejs/adapter-auto";

/** @type {import('@sveltejs/kit').Config} */
const config = {
  runes: true,
  kit: {
    adapter: adapter(),
    alias: {
      "@/*": "./src/lib/*",
      "@ui/*": "./src/lib/ui/*",
      "@features/*": "./src/lib/features/*",
    },
  },
};

export default config;
