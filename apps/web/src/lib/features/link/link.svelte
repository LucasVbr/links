<script lang="ts">
  import { type Link } from "#features/link";
  import { Button } from "@lucasvbr/pastel-svelte";
  import { icons } from "./icons";

  interface Props {
    link: Link;
  }

  let { link }: Props = $props();

  const Icon = $derived(link.icon ? icons[link.icon] : undefined);
</script>

<Button
  variant="outline"
  class="w-full gap-2"
  href={link.url}
  target="_blank"
  rel="external noopener noreferrer"
>
  {#if Icon}
    <Icon aria-hidden="true" />
  {/if}
  {link.title}
</Button>
