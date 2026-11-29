<script lang="ts">
    import type { Snippet } from "svelte";
    import door_open from "famfamfam-silk/dist/png/door_open.png";
    import user from "famfamfam-silk/dist/png/user.png";
    import email from "famfamfam-silk/dist/png/email.png";
    import SideNav, { type NavGroup, type NavItem } from "./SideNav.svelte";

    const { groups, ...panes }: { groups: NavGroup[]; [slot: string]: unknown } = $props();

    const intro: NavItem = { id: "intro", label: "Introduction", icon: door_open.src };
    const pages: NavItem[] = [
        { id: "about", label: "About", icon: user.src },
        { id: "contact", label: "Contact", icon: email.src },
    ];

    let active = $state(intro.id);
    const Current = $derived(panes[active] as Snippet | undefined);
</script>

<div class="home">
    <SideNav {groups} {intro} {pages}{active} onselect={(id) => (active = id)} />
    <div class="pane">
        {#if Current}{@render Current()}{/if}
    </div>
</div>

<style>
    .home {
        display: flex;
        gap: 16px;
        align-items: flex-start;
        width: min(960px, calc(100% - 32px));
        margin: 32px auto;
    }
    .pane {
        display: flex;
        flex: 1;
        min-width: 0;
    }
    @media (max-width: 720px) {
        .home {
            flex-direction: column;
            align-items: stretch;
        }
    }
</style>
