<script lang="ts">
  import { page } from "$app/state";
  import { UserCard } from "#features/user";

  const { user } = page.data;

  const url = "https://links.lucasvbr.dev/";
  const title = `${user.username} • Links`;
  const description = `Tous les liens de ${user.username} : GitHub, LinkedIn et e-mail.`;
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />
  <meta property="og:type" content="profile" />
  <meta property="og:url" content={url} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={user.avatar.src} />
  <meta property="og:locale" content="fr_FR" />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<UserCard {user} />
