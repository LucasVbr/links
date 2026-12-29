<script lang="ts">
  import { type Link } from "#features/link";
  import Icon from "@iconify/svelte";
  import { Button } from "@lucasvbr/pastel-svelte";

  interface Props {
    link: Link;
  }

  let { link }: Props = $props();
</script>

<Button
  variant="outline"
  class="w-full gap-2"
  href={link.url}
  target="_blank"
  rel="external noopener noreferrer"
>
  {#if link.icon}
    <Icon icon={link.icon} />
  {/if}
  {link.title}
</Button>
