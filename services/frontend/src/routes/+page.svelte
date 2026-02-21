<script lang="ts">
  import { Button } from "@/ui/button";
  import * as Avatar from "@/ui/avatar";
  import { Badge } from "@/ui/badge";
  import { page } from "$app/state";
  import Icon from "@iconify/svelte";

  const { user } = page.data;
</script>

<main class="flex w-sm flex-col items-center justify-center gap-8 p-4">
  <Avatar.Root class="size-32">
    <Avatar.Image src={user.avatar.src} alt={`Avatar of ${user.username}`} />
    <Avatar.Fallback>
      {user.avatar.fallback}
    </Avatar.Fallback>
  </Avatar.Root>

  <Badge variant="outline">@{user.username}</Badge>

  <ul class="flex w-full flex-col items-center justify-center gap-4">
    {#each user.links as link (link.title)}
      <li class="w-full">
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
      </li>
    {/each}
  </ul>
</main>
