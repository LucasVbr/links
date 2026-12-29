<script lang="ts">
  import { Avatar } from "@lucasvbr/pastel-svelte";
  import { type User } from "#features/user";

  interface Props {
    user: User;
  }

  let { user }: Props = $props();
</script>

<Avatar
  src={user.avatar.src}
  alt={`Avatar de ${user.username}`}
  initials={user.avatar.fallback}
  class="[--pastel-avatar-size:8rem]"
/>
