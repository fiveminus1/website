<script lang="ts">
    import Tab from "./Tab.svelte";
    import house from "famfamfam-silk/dist/png/house.png";
    import user from "famfamfam-silk/dist/png/user.png";
    import email from "famfamfam-silk/dist/png/email.png";

    // fixme: gross 
    let { path = "/" }: { path?: string } = $props();

    const items = [
        { href: "/", label: "Home", icon: house.src },
        { href: "/#about", label: "About", icon: user.src },
        { href: "/contact", label: "Contact", icon: email.src },
    ];

    const current = $derived(path.replace(/\/$/, "") || "/");
</script>

<nav class="navbar">
    <div class="nav-items">
        {#each items as { href, label, icon } (href)}
            <Tab {href} {icon} active={href === current}>{label}</Tab>
        {/each}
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
