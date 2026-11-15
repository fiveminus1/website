<script lang="ts">
    import Tab from "./Tab.svelte";
</script>

<nav class="navbar">
    <div class="nav-items">
        <Tab href="#home">Home</Tab>
        <Tab href="#about">About</Tab>
        <Tab href="#contact">Contact</Tab>
    </div>
</nav>

<style lang="scss">
    @use "../styles/glass" as *;

    .navbar {
        display: flex;
        justify-content: center;
        width: 100%;
        box-sizing: border-box;
        position: relative;
        overflow: hidden;

        @include glass-panel;
        border-width: 0 0 1px; // bottom edge only
    }

    .nav-items {
        position: relative;
        z-index: 1;
        display: flex;
        min-width: 0;
        max-width: 100%;
        padding: 6px 10px 0;
    }

    @media (max-width: 520px) {
        .nav-items {
            width: 100%;
            padding: 6px 6px 0;
        }
    }
</style>
