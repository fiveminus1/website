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

<style>
    .navbar {
        display: flex;
        justify-content: center;
        width: 100%;
        box-sizing: border-box;
        position: relative;
        overflow: hidden;

        background:
            radial-gradient(ellipse 55% 130% at 50% 120%, rgba(255, 255, 255, .6), rgba(255, 255, 255, 0) 70%),
            linear-gradient(to bottom, #f0f0f0 0%, #d6d6d6 48%, #b4b4b4 52%, #c6c6c6 100%);
        border-bottom: 1px solid #666;
        box-shadow:
            inset 0 1px 0 #fff,
            inset 0 -1px 0 rgba(255, 255, 255, .6),
            0 1px 3px rgba(0, 0, 0, .25);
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
