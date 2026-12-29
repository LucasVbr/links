<script lang="ts">
  import { type User } from "#features/user";

  interface Props {
    user: User;
  }

  let { user }: Props = $props();
  let failed = $state(false);
</script>

<div
  class="flex size-32 items-center justify-center overflow-hidden rounded-pill border border-border bg-accent-soft text-3xl font-semibold text-ink"
>
  {#if failed}
    <span aria-label={`Avatar de ${user.username}`} role="img">
      {user.avatar.fallback}
    </span>
  {:else}
    <img
      class="size-full object-cover"
      src={user.avatar.src}
      alt={`Avatar de ${user.username}`}
      onerror={() => (failed = true)}
    />
  {/if}
</div>
