<script lang="ts">
  import { Badge } from "@lucasvbr/pastel-svelte";
  import { UserAvatar, type User } from "#features/user";
  import { LinkList } from "#features/link";

  interface Props {
    user: User;
  }

  let { user }: Props = $props();
</script>

<div class="flex w-sm flex-col items-center justify-center gap-8 p-4">
  <UserAvatar {user} />
  <Badge>@{user.username}</Badge>
  <LinkList list={user.links} />
</div>
