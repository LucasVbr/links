<script lang="ts">
  import { toggleMode } from "mode-watcher";
  import Icon from "@iconify/svelte";
</script>

<button
  type="button"
  onclick={toggleMode}
  aria-label="Changer de thème"
  class="relative flex size-10 cursor-pointer items-center justify-center rounded-pill text-ink transition-colors hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
>
  <Icon
    icon="lucide:sun"
    class="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all! dark:scale-0 dark:-rotate-90"
  />
  <Icon
    icon="lucide:moon"
    class="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all! dark:scale-100 dark:rotate-0"
  />
</button>
