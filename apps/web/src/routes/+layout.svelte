<script lang="ts">
  import "@fontsource/instrument-sans/400.css";
  import "@fontsource/instrument-sans/500.css";
  import "@fontsource/instrument-sans/600.css";
  import "@fontsource/instrument-sans/700.css";
  import "./layout.css";
  import favicon from "#lib/assets/favicon.svg";

  import { ModeWatcher } from "mode-watcher";
  import { Header } from "#features/navigation";

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <title>LucasVbr • Links</title>
</svelte:head>

<ModeWatcher lightClassNames={["light"]} />

<main class="flex min-h-dvh flex-col items-center justify-center">
  <Header />

  <section class="flex flex-1 items-center justify-center">
    {@render children()}
  </section>
</main>
