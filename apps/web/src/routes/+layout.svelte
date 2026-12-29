<script lang="ts">
  import "@fontsource-variable/instrument-sans";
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
