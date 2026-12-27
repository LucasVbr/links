<script lang="ts">
  import { Avatar, AvatarImage, AvatarFallback } from "@ui/avatar";
  import { type User } from "@features/user";

  interface Props {
    user: User;
  }

  let { user }: Props = $props();
</script>

<Avatar class="size-32">
  <AvatarImage src={user.avatar.src} alt={`Avatar of ${user.username}`} />
  <AvatarFallback>
    {user.avatar.fallback}
  </AvatarFallback>
</Avatar>
