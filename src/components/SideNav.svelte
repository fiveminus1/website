<script lang="ts">
    import soundOn from "famfamfam-silk/dist/png/sound.png";
    import soundOff from "famfamfam-silk/dist/png/sound_mute.png";
    import { sound } from "../util/sound.svelte";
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
        pages?: NavItem[];
        active: string[];
        // mobile
        open?: boolean;
        // eslint-disable-next-line no-unused-vars 
        onselect: (id: string) => void;
    }

    let { groups, intro, pages = [], active, open = false, onselect }: Props = $props();
</script>

<aside class="side-nav" class:open>
    <nav aria-label="Homepage sections">
        <Button width="100%" class="side-nav-button intro" icon={intro.icon} active={active.includes(intro.id)} onclick={() => onselect(intro.id)}>
            {intro.label}
        </Button>

        {#each pages as { id, label, icon } (id)}
            <Button width="100%" class="side-nav-button" {icon} active={active.includes(id)} onclick={() => onselect(id)}>
                {label}
            </Button>
        {/each}

        {#each groups as { header, items } (header)}
            <div class="group">
                <div class="header">{header}</div>
                {#each items as { id, label, icon } (id)}
                    <Button width="100%" class="side-nav-button" {icon} active={active.includes(id)} onclick={() => onselect(id)}>
                        {label}
                    </Button>
                {/each}
            </div>
        {/each}
        
        <div class="group last">
          <Button width="100%" class="side-nav-button sounds action" icon={sound.enabled ? soundOn.src : soundOff.src} onclick={() => (sound.enabled = !sound.enabled)}>
              Sounds {sound.enabled ? "On" : "Off"}
          </Button>
          <!-- <Button width="100%" class="side-nav-button theme action" icon={contrast.src} onclick={() => onselect(intro.id)}>
              Dark Mode  
          </Button> -->
        </div>

    </nav>
</aside>

<style lang="scss">
    @use "../styles/textures" as *;

    $radius-corner: 24px;
    $radius-action: 4px;

    .side-nav {
        @include panel;

        box-sizing: border-box;
        width: 200px;
        flex-shrink: 0;
        border-radius: $radius-pane;
        overflow: hidden; 
        align-self: flex-start;
        position: sticky;
        top: 16px;
    }

    nav {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 8px 6px;
    }

    .group {
        @include panel;

        display: flex;
        flex-direction: column;
        padding: 4px;
        gap: 2px;
        border-radius: $radius-nested;

        &.last {
            border-bottom-left-radius: $radius-corner;
        }
    }

    nav :global(.side-nav-button.action) {
        --button-radius: #{$radius-action};
    }

    nav :global(.side-nav-button.sounds) {
        border-bottom-left-radius: $radius-corner - 4px;
    }

    nav :global(.side-nav-button) {
        --button-radius: #{$radius-control};
        justify-content: flex-start;
        padding: 0 10px;
        margin-top: -1px;
        flex-shrink: 0;
    }

    nav > :global(.side-nav-button.intro) {
        margin-top: 0;
    }

    .header {
        @include sheen;
        @include button-header;

        display: flex;
        align-items: center;
        height: 34px;
        padding: 0 18px;
        margin-top: -1px;
        border-radius: $radius-control;
        justify-content: center;
        box-sizing: border-box;
        font-size: 0.8rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        cursor: default;
    }

    @media (max-width: 720px) {
        .side-nav {
            display: none;
            width: 100%;
            position: static;

            &.open {
                display: block;
            }
        }
    }
</style>
