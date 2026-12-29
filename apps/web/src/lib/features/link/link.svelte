<script lang="ts">
  import { type Link } from "#features/link";
  import Icon from "@iconify/svelte";

  interface Props {
    link: Link;
  }

  let { link }: Props = $props();
</script>

<a
  class="pastel-button pastel-button--outline w-full gap-2"
  href={link.url}
  target="_blank"
  rel="external noopener noreferrer"
>
  {#if link.icon}
    <Icon icon={link.icon} />
  {/if}
  {link.title}
</a>
