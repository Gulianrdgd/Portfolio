<script lang="ts">
    import type {CarouselAPI} from "#lib/components/ui/carousel/context.js";
    import type {Picture} from "@sveltejs/enhanced-img";
    import {
        CarouselContent,
        CarouselItem,
        CarouselNext,
        CarouselPrevious,
        Root as CarouselRoot
    } from "#lib/components/ui/carousel/index.js";

    let {images}: { images: Picture[] } = $props();

    let api = $state<CarouselAPI>();

    const count = $derived(api ? api.scrollSnapList().length : 0);
    let current = $state(0);

    $effect(() => {
        if (api) {
            current = api.selectedScrollSnap() + 1;
            api.on("select", () => {
                current = api!.selectedScrollSnap() + 1;
            });
        }
    });
</script>

<div class="relative aspect-square w-full overflow-hidden bg-secondary">
    {#if images.length > 0}
        <CarouselRoot
                class="h-full w-full"
                opts={{loop: true}}
                setApi={(emblaApi) => (api = emblaApi)}
        >
            <CarouselContent class="ms-0">
                {#each images as src, i (src.img.src)}
                    <CarouselItem class="ps-0">
                        <enhanced:img
                                {src}
                                alt="Slide {i + 1}"
                                class="aspect-square w-full object-cover"
                                sizes="min(480px, 100vw)"
                                loading="lazy"
                                onerror={(e) => {
                                // Hide broken images
                                e.currentTarget.className = "hidden";
                            }}
                        />
                    </CarouselItem>
                {/each}
            </CarouselContent>
            {#if count > 1}
                <CarouselPrevious
                        class="start-3 size-9 border-white/10 bg-black/40 text-white backdrop-blur-md hover:bg-black/60 hover:text-white"
                />
                <CarouselNext
                        class="end-3 size-9 border-white/10 bg-black/40 text-white backdrop-blur-md hover:bg-black/60 hover:text-white"
                />
                <p
                        class="absolute top-3 right-3 rounded-full bg-black/40 px-2.5 py-1 font-mono text-[11px] text-white tabular-nums backdrop-blur-md"
                >
                    {current} / {count}
                </p>
            {/if}
        </CarouselRoot>
    {:else}
        <p class="flex h-full items-center justify-center text-sm text-muted-foreground">No images available</p>
    {/if}
</div>
