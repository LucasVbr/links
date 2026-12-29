<script lang="ts">
  import { toggleMode } from "mode-watcher";
  import Icon from "@iconify/svelte";
  import { Button } from "@lucasvbr/pastel-svelte";
</script>

<Button
  icon
  aria-label="Changer de thème"
  onclick={toggleMode}
  class="relative text-ink"
>
  <Icon
    icon="lucide:sun"
    class="scale-100 rotate-0 transition-all! dark:scale-0 dark:-rotate-90"
  />
  <Icon
    icon="lucide:moon"
    class="absolute scale-0 rotate-90 transition-all! dark:scale-100 dark:rotate-0"
  />
</Button>
