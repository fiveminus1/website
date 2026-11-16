<div class="contact">

</div>

<style lang="scss">
  @use "../styles/glass" as *;

  .contact {
        display: flex;
        flex-direction: column;
        flex: 1;
        padding: 24px 24px;
        border-radius: 16px;

        @include glass-text;
        @include glass-panel;

        h1{
            font-weight: 300;
            margin-block: 0;
        }
        .name {
            font-weight: 800;
        }
    }
</style>