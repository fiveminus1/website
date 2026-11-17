<script lang="ts">
    import type { Snippet } from "svelte";
    import SideNav, { type NavGroup, type NavItem } from "./SideNav.svelte";

    interface Props {
        intro?: Snippet;
        projects?: Snippet;
        writing?: Snippet;
        jobs?: Snippet;
        education?: Snippet;
        children?: Snippet;
    }

    const panes: Props = $props();

    const intro: NavItem = { id: "intro", label: "Intro" };
    const groups: NavGroup[] = [
        { header: "Work", items: [
            { id: "projects", label: "Projects" },
            { id: "writing", label: "Writing" },
        ]},
        { header: "Experience", items: [
            { id: "jobs", label: "Jobs" },
            { id: "education", label: "Education" },
        ]},
    ];

    let active = $state(intro.id);
    const Current = $derived(panes[active as keyof Props]);
</script>

<div class="home">
    <SideNav {groups} {intro} {active} onselect={(id) => (active = id)} />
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
