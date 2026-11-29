<script lang="ts">
    import type { Snippet } from "svelte";

    interface Props {
        href?: string;
        class?: string;
        width?: string;
        icon?: string;
        active?: boolean;
        // eslint-disable-next-line no-unused-vars
        onclick?: (e: MouseEvent) => void;
        children: Snippet;
    }

    let { href, class: className = "", width = "150px", icon, active = false, onclick, children }: Props = $props();
</script>

{#snippet content()}
    {#if icon}<img class="icon" src={icon} alt="" width="16" height="16" />{/if}
    {@render children()}
{/snippet}

{#if href}
    <a {href} {onclick} class="button {className}" class:active aria-current={active ? "page" : undefined} style:width>{@render content()}</a>
{:else}
    <button type="button" {onclick} class="button {className}" class:active aria-pressed={active} style:width>{@render content()}</button>
{/if}

<style lang="scss">
    @use "../styles/glass" as *;

    .button {
        @include glass-sheen;
        @include glass-text;
        @include glass-button;

        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        height: 34px;
        padding: 0 18px;
        box-sizing: border-box;
        max-width: 100%;
        min-width: 0;
        flex: 0 1 auto;
        white-space: nowrap;
        text-overflow: ellipsis;

        font-weight: 600;
        text-decoration: none;
        cursor: pointer;

        border-bottom: var(--button-border-bottom, 1px solid #888);
        border-radius: var(--button-radius, 999px);

        transform-origin: var(--button-origin, center);
        transition: transform .15s ease;

        &:hover {
            @include glass-button-hover;
            transform: scale(1.02);
            text-decoration: underline;
            z-index: 1;
        }

        &.action {
            @include glass-button-action;

            &:hover {
                @include glass-button-action-hover;
            }
        }

        &.active {
            @include glass-button-active;

            &:hover {
                transform: none;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            transition: none; 
        }
    }
</style>
