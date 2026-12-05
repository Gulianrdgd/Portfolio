<script lang="ts">
    import type {TimelineItem} from "#lib/types/timeline.js";
    import type {Picture} from "@sveltejs/enhanced-img";
    import Item from "#lib/components/timeline/item.svelte";
    import gsap from 'gsap';
    import {ScrollTrigger} from 'gsap/ScrollTrigger';

    if (typeof window !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    // Photos are optimized at build time by @sveltejs/enhanced-img
    const pictures = import.meta.glob<{ default: Picture }>('/src/lib/assets/timeline/*.{jpg,jpeg,png}', {
        eager: true,
        query: {enhanced: true, w: '960;480'}
    });
    const img = (name: string) => pictures[`/src/lib/assets/timeline/${name}`].default;

    let items = $state<TimelineItem[]>([
        {
            date: 'August 2018',
            title: 'Studied Computer Science (BSc) and Cyber security (MSc) at the Radboud University',
            description: '',
            type: 'project',
            image: [img('university1.jpg'), img('university2.jpeg'), img('university3.jpg')],
            tags: ['Web Development', 'Portfolio', 'Design']
        },
        {
            date: 'October 2021',
            title: 'Started learning web development during covid lockdown',
            description: 'My study association was now fully online, so I created online "experiences" for my fellow students.',
            link: 'https://github.com/Gulianrdgd',
            type: 'education',
            image: [img('project1.png'), img('project2.png')],
            tags: ['DrinkingGames', 'Livestreams', 'Web Development']
        },
        {
            date: 'July 2024',
            title: 'Like to be active, I play rugby, snowboard and work out. I even walked the 4 day march in Nijmegen',
            description: 'I also created a website to see who of your favorite spotify artists were performing in Nijmegen during the march (invite only)',
            link: 'https://vierdaagse.vdhorst.dev/',
            type: 'project',
            image: [img('sport1.jpg'), img('sport2.jpg'), img('sport3.png')],
            tags: ['Rugby', 'Vierdaagse', 'Spotify']
        },
        {
            date: 'December 2024',
            title: 'Currently works at NOLAI at the Radboud University as a full stack developer',
            description: 'I am part of the tech team that helps with our AI projects and builds/maintains our services',
            link: 'https://www.ru.nl/over-ons/nieuws/whitepaper-veilig-experimenteren-met-taalmodellen',
            type: 'work',
            image: [img('nolai1.jpeg'), img('nolai2.png'), img('nolai3.png')],
            tags: ['NOLAI', 'Tech team', 'Nijmegen']
        },
        {
            date: 'January 2026',
            title: 'A maker, I like to fix and build things',
            description: 'I have repaired tvs, vacuums, bikes and more. I also like to build things from scratch like furniture or 3d prints',
            type: 'project',
            image: [img('personal1.jpeg'), img('personal2.jpeg'), img('personal3.jpeg'), img('personal4.jpeg')],
            tags: ['Maker', 'Repair', '3d-printing']
        }
    ]);

    let containerRef: HTMLElement;
    let timelineContainer: HTMLDivElement;
    let active = $state(0);

    $effect(() => {
        if (!containerRef || !timelineContainer) return;

        const itemElements = containerRef.querySelectorAll('.timeline-item');
        if (itemElements.length === 0) return;

        // Kill any existing ScrollTriggers first
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());

        // Set all items to hidden initially except first
        itemElements.forEach((item, index) => {
            if (index === 0) {
                gsap.set(item, {opacity: 1, y: 0, scale: 1, pointerEvents: 'auto', zIndex: 1});
            } else {
                gsap.set(item, {opacity: 0, y: 100, scale: 0.9, pointerEvents: 'none', zIndex: 0});
            }
        });

        // Create master timeline
        const tl = gsap.timeline({
            // Each item crossfades into the next around t = 2i - 0.5
            onUpdate: () => {
                active = Math.min(items.length - 1, Math.floor((tl.time() + 0.5) / 2));
            },
            scrollTrigger: {
                trigger: containerRef,
                start: 'top top',
                end: () => `+=${window.innerHeight * items.length * 2}`,
                scrub: 1,
                pin: true,
                anticipatePin: 1,
            }
        });

        // Build the timeline
        itemElements.forEach((item, index) => {
            if (index === 0) {
                // First item visible, then fades out
                tl.to(item, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    pointerEvents: 'auto',
                    zIndex: 1,
                    duration: 1
                });

                tl.to(item, {
                    opacity: 0,
                    y: -100,
                    scale: 0.9,
                    pointerEvents: 'none',
                    zIndex: 0,
                    duration: 1
                });
            } else {
                // Subsequent items fade in from bottom
                tl.to(item, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    pointerEvents: 'auto',
                    zIndex: 1,
                    duration: 1
                }, '<'); // Start at same time as previous fadeout

                // Hold visible for a moment
                tl.to({}, {duration: 1});

                // Fade out unless it's the last item
                if (index < items.length - 1) {
                    tl.to(item, {
                        opacity: 0,
                        y: -100,
                        scale: 0.9,
                        pointerEvents: 'none',
                        zIndex: 0,
                        duration: 1
                    });
                }
            }
        });

        // Cleanup function
        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    });
</script>

<section bind:this={containerRef} class="relative h-screen overflow-hidden" id="timeline">
    <!-- Width is capped by viewport height so the whole post (header, square photo, caption) fits on screen -->
    <div class="mx-auto flex h-full w-full max-w-[min(30rem,calc(100svh-23rem))] min-w-[18rem] flex-col px-2 py-6 sm:px-0">
        <ol class="grid gap-1.5" style:grid-template-columns="repeat({items.length}, minmax(0, 1fr))" aria-hidden="true">
            {#each items as item, i (item.date)}
                <li class="h-1 overflow-hidden rounded-full bg-foreground/15">
                    <div
                            class="h-full origin-left bg-foreground transition-transform duration-500 ease-out"
                            style:transform="scaleX({i <= active ? 1 : 0})"
                    ></div>
                </li>
            {/each}
        </ol>

        <div bind:this={timelineContainer} class="relative mt-4 flex-1">
            {#each items as item (item.date)}
                <div class="timeline-item absolute inset-0 flex items-center">
                    <Item {item} loading={false}/>
                </div>
            {/each}
        </div>
    </div>
</section>
