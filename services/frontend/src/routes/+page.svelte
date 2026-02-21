<script lang="ts">
  import { page } from "$app/state";
  import { UserCard } from "@/features/user";

  const { user } = page.data;
</script>

<UserCard {user} />
