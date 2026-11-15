<script lang="ts">
    import type { Snippet } from "svelte";

    interface Props {
        href?: string;
        class?: string;
        width?: string;
        children: Snippet;
    }

    let { href, class: className = "", width = "150px", children }: Props = $props();
</script>

{#if href}
    <a {href} class="button {className}" style:width>{@render children()}</a>
{:else}
    <button type="button" class="button {className}" style:width>{@render children()}</button>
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

        &:hover {
            @include glass-button-hover;
        }
    }
</style>
