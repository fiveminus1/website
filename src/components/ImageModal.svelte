<script lang="ts">
    import type { Slide } from "../util/slides";

    let {
        slides,
        index = $bindable(0),
        open = $bindable(false),
    }: { slides: Slide[]; index?: number; open?: boolean } = $props();

    let dialog = $state<HTMLDialogElement>();
    const slide = $derived(slides[index]);

    $effect(() => {
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        else if (!open && dialog.open) dialog.close();
    });

    function go(i: number) {
        index = ((i % slides.length) + slides.length) % slides.length;
    }
</script>

<dialog
    bind:this={dialog}
    aria-label={slide?.alt}
    onclose={() => (open = false)}
    onclick={(e) => {
        if (e.target === e.currentTarget) open = false;
    }}
    onkeydown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        else if (e.key === "ArrowRight") go(index + 1);
    }}
>
    {#if open && slide}
        <figure>
            <img src={slide.full} alt={slide.alt} />
            {#if slide.location}<figcaption>📍 {slide.location}</figcaption>{/if}
        </figure>
        <button type="button" class="arrow prev" aria-label="Previous image" onclick={() => go(index - 1)}>&#8249;</button>
        <button type="button" class="arrow next" aria-label="Next image" onclick={() => go(index + 1)}>&#8250;</button>
        <button type="button" class="close" aria-label="Close" onclick={() => (open = false)}>&times;</button>
    {/if}
</dialog>

<style lang="scss">
    @use "../styles/colors" as *;
    @use "../styles/textures" as *;

    dialog {
        box-sizing: border-box;
        width: 100vw;
        height: 100vh;
        max-width: none;
        max-height: none;
        margin: 0;
        padding: 56px 72px;
        border: none;
        background: rgba(0, 0, 0, 0.9);
        color: $text-on-dark;

        &::backdrop {
            background: transparent;
        }
        &[open] {
            display: flex;
            align-items: center;
            justify-content: center;
        }
    }
    figure {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        margin: 0;
        max-width: 100%;
        max-height: 100%;
    }
    img {
        min-height: 0;
        max-width: 100%;
        max-height: calc(100vh - 56px - 56px - 40px);
        object-fit: contain;
        border-radius: $radius-nested;
    }
    figcaption {
        font-size: 1rem;
    }
    .arrow,
    .close {
        all: unset;
        position: absolute;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        box-sizing: border-box;
        cursor: pointer;
        line-height: 1;
        color: #fff;

        &:focus-visible {
            outline: 2px solid #fff;
            outline-offset: 2px;
        }
    }
    .arrow {
        @include sheen;
        @include text;
        @include button;

        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        font-size: 28px;
        padding-bottom: 3px;

        &:hover {
            @include button-hover;
        }
        &.prev {
            left: 16px;
        }
        &.next {
            right: 16px;
        }
    }
    .close {
        top: 12px;
        right: 16px;
        font-size: 32px;

        &:hover {
            background: rgba(255, 255, 255, 0.2);
        }
    }
    @media (max-width: 720px) {
        dialog {
            padding: 56px 12px;
        }
    }
</style>
