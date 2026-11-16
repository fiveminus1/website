<script lang="ts">
    import Tab from "./Tab.svelte";
    import house from "famfamfam-silk/dist/png/house.png";
    import user from "famfamfam-silk/dist/png/user.png";
    import email from "famfamfam-silk/dist/png/email.png";

    let current = $state("#home");

    function syncFromHash() {
        current = window.location.hash || "#home";
    }

    $effect(syncFromHash);
</script>

<svelte:window onhashchange={syncFromHash} />

<nav class="navbar">
    <div class="nav-items">
        <Tab href="#home" icon={house.src} active={current === "#home"}>Home</Tab>
        <Tab href="#about" icon={user.src} active={current === "#about"}>About</Tab>
        <Tab href="#contact" icon={email.src} active={current === "#contact"}>Contact</Tab>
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
        border-width: 0 0 1px; 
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
