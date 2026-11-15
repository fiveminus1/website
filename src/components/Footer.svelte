<script>
  const year = new Date().getFullYear();
</script>

<div class="footer">
  Copyright (c) {year} Jeremiah Soe. Built with 
  <a href="https://svelte.dev/">Svelte</a> and 
  <a href="https://astro.build/">Astro</a>. 
</div>

<style lang="scss">
  @use "../styles/glass" as *;

  .footer {
    @include glass-text;
    @include glass-panel;
    box-sizing: border-box;
    width: min(720px, calc(100% - 32px));
    margin: auto auto 0; 
    padding: 6px 24px;
    text-align: center;
    border-width: 1px 1px 0; 
    border-radius: 999px 999px 0 0; 
  }
</style>
