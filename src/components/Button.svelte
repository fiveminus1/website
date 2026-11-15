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

<style>
    .button {
        position: relative;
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

        color: #333;
        font-weight: 600;
        text-decoration: none;
        text-shadow: 0 1px 0 rgba(255, 255, 255, .8);
        cursor: pointer;

        border: 1px solid #888;
        border-bottom: var(--button-border-bottom, 1px solid #888);
        border-radius: var(--button-radius, 999px);

        background: linear-gradient(to bottom, #e6e6e6 0%, #c2c2c2 45%, #9a9a9a 100%);
        box-shadow:
            inset 0 1px 0 #fff,
            0 2px 4px rgba(0, 0, 0, .35);
        overflow: hidden;
    }

    .button::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 55%;
        border-radius: inherit;
        background: linear-gradient(to bottom, rgba(255, 255, 255, .85), rgba(255, 255, 255, 0));
        pointer-events: none;
    }

    .button:hover {
        background: linear-gradient(to bottom, #f0f0f0 0%, #cfcfcf 45%, #a8a8a8 100%);
    }
</style>
