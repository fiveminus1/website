<script lang="ts">
    import EmblaCarousel, { type EmblaCarouselType } from "embla-carousel";
    import Autoplay, { type AutoplayType } from "embla-carousel-autoplay";
    import { untrack } from "svelte";
    import type { Slide } from "../util/slides";
    import ImageModal from "./ImageModal.svelte";

    const { slides }: { slides: Slide[] } = $props();

    let index = $state(0);
    let viewing = $state(false);
    let viewport = $state<HTMLElement>();
    let emblaInstance = $state.raw<EmblaCarouselType>();

    $effect(() => {
        if (!viewport) return;
        const embla = EmblaCarousel(viewport, { loop: true, align: "center", startIndex: untrack(() => index) }, [
            Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true, stopOnFocusIn: false }),
        ]);
        const sync = () => (index = embla.selectedScrollSnap());
        embla.on("select", sync);
        emblaInstance = embla;
        return () => {
            embla.destroy();
            emblaInstance = undefined;
        };
    });

    $effect(() => {
        if (emblaInstance && emblaInstance.selectedScrollSnap() !== index) emblaInstance.scrollTo(index);
    });

    // pause autoplay on fullscreen 
    $effect(() => {
        const autoplay = emblaInstance?.plugins().autoplay as AutoplayType | undefined;
        if (viewing) autoplay?.stop();
        else autoplay?.play();
    });

    let section = $state<HTMLElement>();

    function onkeydown(e: KeyboardEvent) {
        if (viewing || !section?.contains(document.activeElement)) return;
        if (e.key === "ArrowLeft") emblaInstance?.scrollPrev();
        else if (e.key === "ArrowRight") emblaInstance?.scrollNext();
        else return;
        e.preventDefault();
    }
</script>

<svelte:window {onkeydown} />

{#if slides.length}
    <section class="carousel" aria-roledescription="carousel" aria-label="Gallery" bind:this={section}>
        <button type="button" class="arrow prev" aria-label="Previous image" onclick={() => emblaInstance?.scrollPrev()}>&#8249;</button>
        <button type="button" class="arrow next" aria-label="Next image" onclick={() => emblaInstance?.scrollNext()}>&#8250;</button>
        <div class="viewport" bind:this={viewport}>
            <div class="container">
                {#each slides as slide, i (i)}
                    <div class="slide" class:center={i === index}>
                        <button
                            type="button"
                            tabindex={i === index ? 0 : -1}
                            aria-label={i === index ? "View full screen" : `Go to image ${i + 1}`}
                            onclick={() => (i === index ? (viewing = true) : emblaInstance?.scrollTo(i))}
                        >
                            <img src={slide.src} alt={i === index ? slide.alt : ""} draggable="false" />
                            {#if slide.location}<span class="bar">📍 {slide.location}</span>{/if}
                        </button>
                    </div>
                {/each}
            </div>
        </div>
        <div class="dots" role="tablist" aria-label="Choose image">
            {#each slides as slide, i (i)}
                <button
                    type="button"
                    role="tab"
                    class="dot"
                    class:active={i === index}
                    aria-selected={i === index}
                    aria-label={`Image ${i + 1}: ${slide.alt}`}
                    onclick={() => emblaInstance?.scrollTo(i)}
                ></button>
            {/each}
        </div>
    </section>

    <ImageModal {slides} bind:index bind:open={viewing} />
{/if}

<style lang="scss">
    @use "../styles/colors" as *;
    @use "../styles/textures" as *;

    .carousel {
        position: relative;
        box-sizing: border-box;
        margin-block: auto;
        padding: 0 48px;
        width: min(1240px, calc(100vw - 48px));
        margin-left: 50%;
        transform: translateX(-50%);
    }

    .arrow {
        @include sheen;
        @include text;
        @include button;

        position: absolute;
        top: calc((100% - 22px) / 2);
        transform: translateY(-50%);
        z-index: 2;
        width: 36px;
        height: 36px;
        border-radius: 20%;
        cursor: pointer;
        font-size: 28px;
        line-height: 1;
        padding-bottom: 3px;

        &:hover {
            @include button-hover;
        }

        &.prev {
            left: 0;
        }
        &.next {
            right: 0;
        }
    }
    .viewport {
        overflow: hidden;
        aspect-ratio: 4 / 1;
    }
    .container {
        display: flex;
        height: 100%;
    }
    .slide {
        flex: 0 0 34%;
        min-width: 0;
        box-sizing: border-box;
        padding: 0 1% 8px;
        opacity: 0.45;
        transition: opacity 0.35s ease;

        &.center {
            opacity: 1;
        }
        button {
            all: unset;
            position: relative;
            display: block;
            width: 100%;
            height: 100%;
            cursor: pointer;
        }
        button:focus-visible {
            outline: 2px solid $primary;
            outline-offset: 2px;
            border-radius: $radius-nested;
        }
        img {
            display: block;
            box-sizing: border-box;
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: $radius-nested;
            border: 1px solid $panel-border;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
        }
    }
    .bar {
        position: absolute;
        left: 1px;
        right: 1px;
        bottom: 1px;
        box-sizing: border-box;
        padding: 6px 10px;
        border-radius: 0 0 ($radius-nested - 1px) ($radius-nested - 1px);
        background: rgba(60, 60, 60, 0.75);
        color: $text-on-dark;
        font-size: 0.85rem;
        text-align: center;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .dots {
        display: flex;
        justify-content: center;
        gap: 8px;
        margin-top: 8px;
    }
    .dot {
        all: unset;
        box-sizing: border-box;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        cursor: pointer;
        background: rgba(255, 255, 255, 0.35);
        border: 1px solid $panel-border;
        transition: background 0.2s;

        &:hover {
            background: rgba(255, 255, 255, 0.6);
        }
        &.active {
            background: #fff;
        }
        &:focus-visible {
            outline: 2px solid $primary;
            outline-offset: 2px;
        }
    }
    @media (max-width: 720px) {
        .carousel {
            width: auto;
            margin-left: 0;
            transform: none;
            margin-top: 16px;
            padding: 12px 0;
        }
        .viewport {
            aspect-ratio: 3 / 2;
        }
        .slide {
            flex-basis: 94%;
            padding: 0 4px 8px;
        }
        .arrow {
            display: none;
        }
    }
</style>
