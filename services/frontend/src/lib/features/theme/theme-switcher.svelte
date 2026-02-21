<script lang="ts">
  import { toggleMode } from "mode-watcher";
  import Icon from "@iconify/svelte";
  import { Button } from "@ui/button";
</script>

<Button onclick={toggleMode} variant="ghost" size="icon">
  <Icon
    icon="lucide:sun"
    class="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 !transition-all dark:scale-0 dark:-rotate-90"
  />
  <Icon
    icon="lucide:moon"
    class="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 !transition-all dark:scale-100 dark:rotate-0"
  />
  <span class="sr-only">Toggle theme</span>
</Button>
