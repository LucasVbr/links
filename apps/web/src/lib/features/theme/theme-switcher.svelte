<script lang="ts">
  import { toggleMode } from "mode-watcher";
  import Moon from "~icons/lucide/moon";
  import Sun from "~icons/lucide/sun";
  import { Button } from "@lucasvbr/pastel-svelte";
</script>

<Button
  icon
  aria-label="Changer de thème"
  onclick={toggleMode}
  class="relative text-ink"
>
  <Sun
    aria-hidden="true"
    class="scale-100 rotate-0 transition-all! dark:scale-0 dark:-rotate-90"
  />
  <Moon
    aria-hidden="true"
    class="absolute scale-0 rotate-90 transition-all! dark:scale-100 dark:rotate-0"
  />
</Button>
