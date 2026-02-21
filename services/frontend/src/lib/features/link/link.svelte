<script lang="ts">
  import { type Link } from "@features/link";
  import Button from "@ui/button/button.svelte";
  import Icon from "@iconify/svelte";

  interface Props {
    link: Link;
  }

  let { link }: Props = $props();
</script>

<Button
  variant="outline"
  class="w-full"
  href={link.url}
  rel="external"
  target="_blank"
>
  {#if link.icon}
    <Icon icon={link.icon} />
  {/if}
  {link.title}
</Button>
