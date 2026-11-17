<script lang="ts">
    import Button from "./Button.svelte";

    export interface NavItem {
        id: string;
        label: string;
        icon?: string;
    }

    export interface NavGroup {
        header: string;
        items: NavItem[];
    }

    interface Props {
        groups: NavGroup[];
        intro: NavItem;
        active: string;
        onselect: () => void;
    }

    let { groups, intro, active, onselect }: Props = $props();
</script>

<aside class="side-nav">
    <nav aria-label="Homepage sections">
        <Button width="100%" class="side-nav-button" icon={intro.icon} active={active === intro.id} onclick={() => onselect(intro.id)}>
            {intro.label}
        </Button>

        {#each groups as { header, items } (header)}
            <div class="header">{header}</div>
            {#each items as { id, label, icon } (id)}
                <Button width="100%" class="side-nav-button" {icon} active={id === active} onclick={() => onselect(id)}>
                    {label}
                </Button>
            {/each}
        {/each}
    </nav>
</aside>

<style lang="scss">
    @use "../styles/glass" as *;

    .side-nav {
        @include glass-panel;

        box-sizing: border-box;
        width: 200px;
        flex-shrink: 0;
        border-radius: 16px;
        overflow: hidden; 
        align-self: flex-start;
        position: sticky;
        top: 16px;
    }

    nav {
        display: flex;
        flex-direction: column;
    }

    nav :global(.side-nav-button) {
        --button-radius: 0;
        justify-content: flex-start;
        margin-top: -1px;
        flex-shrink: 0;
    }

    .header {
        @include glass-sheen;
        @include glass-button-header;

        display: flex;
        align-items: center;
        height: 34px;
        padding: 0 18px;
        margin-top: -1px;
        box-sizing: border-box;
        font-size: 0.8rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        user-select: none;
        cursor: default;
    }

    @media (max-width: 720px) {
        .side-nav {
            width: 100%;
            position: static;
        }
    }
</style>
