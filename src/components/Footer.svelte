<script>
  import svelte from "../assets/icons/svelte.webp";
  import astro from "../assets/icons/astro.svg";
  const year = new Date().getFullYear();
</script>

<div class="footer">
  Copyright (c) {year} Jeremiah Soe. Built with 
  <a href="https://svelte.dev/" target="_blank" rel="noopener noreferrer"><img class="logo" src={svelte.src} alt="" />Svelte</a> and 
  <a href="https://astro.build/" target="_blank" rel="noopener noreferrer"><img class="logo" src={astro.src} alt="" />Astro</a>. 
</div>

<style lang="scss">
  @use "../styles/textures" as *;

  .footer {
    @include text;
    @include panel;
    box-sizing: border-box;
    width: min(720px, calc(100% - 32px));
    margin: auto auto 0; 
    padding: 6px 24px;
    text-align: center;
    border-width: 1px 1px 0; 
    border-radius: 999px 999px 0 0; 
  }

  .logo {
    height: 1.2em;
    width: auto;
    margin-right: 2px;
    vertical-align: -0.25em;
  }
</style>
