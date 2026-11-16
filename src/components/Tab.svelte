<script lang="ts">
    import type { Snippet } from "svelte";
    import Button from "./Button.svelte";

    interface Props {
        href?: string;
        width?: string;
        icon?: string;
        active?: boolean;
        children: Snippet;
    }

    let { href, width, icon, active, children }: Props = $props();
</script>

<Button {href} {width} {icon} {active} class="tab">{@render children()}</Button>

<style>
    :global(.button.tab) {
        --button-radius: 999px 999px 0 0;
        --button-border-bottom: none;
        --button-origin: bottom; 
    }
</style>
