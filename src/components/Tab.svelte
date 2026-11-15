<script lang="ts">
    import type { Snippet } from "svelte";
    import Button from "./Button.svelte";

    interface Props {
        href?: string;
        width?: string;
        children: Snippet;
    }

    let { href, width, children }: Props = $props();
</script>

<Button {href} {width} class="tab">{@render children()}</Button>

<style>
    :global(.button.tab) {
        --button-radius: 999px 999px 0 0;
        --button-border-bottom: none;
    }
</style>
