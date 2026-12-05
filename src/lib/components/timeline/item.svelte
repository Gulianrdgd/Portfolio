<script lang="ts">
    import {Skeleton} from '#lib/components/ui/skeleton/index.js';
    import {Heart, MessageCircle, Share2} from '@lucide/svelte';
    import {CardContent, CardHeader, Root as CardRoot} from "#lib/components/ui/card/index.js";
    import type {TimelineItem} from "#lib/types/timeline.js";
    import ImageCarrousel from "#lib/components/timeline/imageCarrousel.svelte";
    import logo from '#lib/assets/logo.png';

    let {item, loading}: { item: TimelineItem; loading: boolean } = $props();
</script>

<article class="w-full overflow-hidden rounded-3xl border bg-card">
    <header class="flex items-center gap-3 px-4 py-3">
        <img alt="" class="size-9" src={logo}/>
        <div class="leading-tight">
            <p class="text-sm font-semibold">Julian van der Horst</p>
            <p class="text-xs text-muted-foreground">{item.date}</p>
        </div>
    </header>

    <ImageCarrousel image_filenames={item.image}/>

    <div class="space-y-2 px-4 pt-3 pb-5">
        <div class="flex gap-4 pb-1">
            <Heart class="size-6 transition-transform duration-200 hover:scale-150 hover:text-red-500"/>
            <MessageCircle class="size-6"/>
            <Share2 class="size-6"/>
        </div>

        <h3 class="font-display text-lg leading-snug font-semibold text-pretty md:text-xl">{item.title}</h3>

        {#if item.description}
            <p class="text-sm leading-relaxed text-pretty text-muted-foreground">{item.description}</p>
        {/if}

        {#if item.link}
            <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
            <a href={item.link} class="block truncate text-sm text-primary hover:underline">{item.link}</a>
        {/if}

        <div class="flex flex-wrap gap-x-2 gap-y-1">
            {#each item.tags as tag (tag)}
                <span class="cursor-pointer text-sm text-primary hover:underline">#{tag.replace(/\s+/g, '')}</span>
            {/each}
        </div>
    </div>
</article>

{#if loading}
    <CardRoot class="overflow-hidden bg-card">
        <CardHeader class="pb-3">
            <div class="flex items-center gap-3">
                <Skeleton class="h-10 w-10 rounded-full"/>
                <div class="flex-1 space-y-2">
                    <Skeleton class="h-3 w-32"/>
                    <Skeleton class="h-2 w-20"/>
                </div>
            </div>
        </CardHeader>
        <Skeleton class="w-full aspect-square"/>
        <CardContent class="pt-4 space-y-3">
            <Skeleton class="h-4 w-full"/>
            <Skeleton class="h-4 w-3/4"/>
        </CardContent>
    </CardRoot>
{/if}
