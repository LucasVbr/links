<script lang="ts">
  import "./layout.css";
  import favicon from "@/assets/favicon.svg";

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>
<section class="grid min-h-screen place-items-center">
  {@render children()}
</section>
