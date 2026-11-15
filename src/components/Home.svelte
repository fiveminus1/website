<script>
    import Hero from "./Hero.svelte";

</script>
<main>
  <div class="hero-pane">
    <Hero />
  </div>
</main>

<style>
    .hero-pane {
        display: flex;
        width: min(960px, calc(100% - 32px));
        min-height: 280px;
        margin: 32px auto;
    }
</style>
