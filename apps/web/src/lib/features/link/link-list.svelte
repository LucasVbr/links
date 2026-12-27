<script lang="ts">
  import { type Link, LinkItem } from "#features/link";

  interface Props {
    list: Link[];
  }

  let { list }: Props = $props();
</script>

<ul class="flex w-full flex-col items-center justify-center gap-4">
  {#each list as link (link.title)}
    <li class="w-full">
      <LinkItem {link} />
    </li>
  {/each}
</ul>
