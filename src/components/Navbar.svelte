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
        background: linear-gradient(to bottom, #fdfdfd 0%, #e9e9e9 45%, #cfcfcf 100%);
    }

    .nav-items {
        position: relative;
        display: flex;
        padding: 6px 10px 0;
    }
</style>
