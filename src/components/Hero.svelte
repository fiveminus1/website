<div class="hero">
  <h1>Hello, I'm <span class="name">Jeremiah Soe</span>.</h1>
</div>

<style lang="scss">
    @use "../styles/glass" as *;

    .hero {
        display: flex;
        flex: 1;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        padding: 48px 24px;
        border-radius: 16px;

        @include glass-text;
        @include glass-panel;

        h1{
            font-weight: 300;
        }
        .name {
            font-weight: 800;
        }
    }
</style>
