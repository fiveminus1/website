<script lang="ts">
    import type { Snippet } from "svelte";
    import door_open from "famfamfam-silk/dist/png/door_open.png";
    import user from "famfamfam-silk/dist/png/user.png";
    import email from "famfamfam-silk/dist/png/email.png";
    import { playClick } from "../lib/sound.svelte";
    import Button from "./Button.svelte";
    import SideNav, { type NavGroup, type NavItem } from "./SideNav.svelte";

    const { groups, ...panes }: { groups: NavGroup[]; [slot: string]: unknown } = $props();

    const intro: NavItem = { id: "intro", label: "Introduction", icon: door_open.src };
    const pages: NavItem[] = [
        { id: "about", label: "About", icon: user.src },
        { id: "contact", label: "Contact", icon: email.src },
    ];

    let active = $state(intro.id);
    let expanded = $state<string | null>(null);
    let menuOpen = $state(false);
    const open = $derived(expanded ? [active, expanded] : [active]);

    function select(id: string) {
        active = id;
        expanded = null;
        menuOpen = false;
    }

    function toggle(id: string) {
        if (id === active) return;
        expanded = expanded === id ? null : id;
    }
</script>

<svelte:document onclick={(e) => {
    if ((e.target as HTMLElement).closest("button, .button")) playClick();
}} />

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div
    class="home"
    onclick={(e) => {
        const id = (e.target as HTMLElement).closest<HTMLElement>("[data-addpane]")?.dataset.addpane;
        if (id) toggle(id);
    }}
>
    <header class="mobile-bar">
        <span class="title">Jeremiah Soe</span>
        <Button width="auto" active={menuOpen} onclick={() => (menuOpen = !menuOpen)}>Menu</Button>
    </header>
    <SideNav {groups} {intro} {pages} active={open} open={menuOpen} onselect={select} />
    <div class="pane">
        {#each open as id (id)}
            {@const Pane = panes[id] as Snippet | undefined}
            {#if Pane}{@render Pane()}{/if}
        {/each}
    </div>
</div>

<style lang="scss">
    @use "../styles/textures" as *;

    .mobile-bar {
        display: none;
    }
    .home {
        display: flex;
        gap: 16px;
        align-items: flex-start;
        width: min(960px, calc(100% - 32px));
        margin: 32px auto;
    }
    .pane {
        display: flex;
        flex-direction: column;
        gap: 16px;
        flex: 1;
        min-width: 0;
    }
    @media (max-width: 720px) {
        .home {
            flex-direction: column;
            align-items: stretch;
            margin-top: 8px;
            gap: 8px;
        }
        .mobile-bar {
            @include text;
            @include panel;

            display: flex;
            align-items: center;
            justify-content: space-between;
            position: sticky;
            top: 8px;
            z-index: 10;
            box-sizing: border-box;
            height: 44px;
            padding: 0 6px 0 16px;
            border-radius: $radius-pane;

            .title {
                font-weight: 800;
            }
            :global(.button) {
                height: 30px;
                padding: 0 14px;
            }
        }
        .pane {
            margin-top: 8px;
        }
    }
</style>
