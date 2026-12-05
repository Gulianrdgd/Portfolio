<script lang="ts">
    import {ArrowUpRight, GraduationCap} from '@lucide/svelte';
    import Github from '#lib/components/icons/github.svelte';
    import Linkedin from '#lib/components/icons/linkedin.svelte';

    const links = [
        {
            label: 'LinkedIn',
            handle: 'julian-van-der-horst',
            href: 'https://www.linkedin.com/in/julian-van-der-horst-80498120/',
            icon: Linkedin
        },
        {label: 'GitHub', handle: 'Gulianrdgd', href: 'https://github.com/Gulianrdgd', icon: Github},
        {
            label: 'Radboud University Profile',
            handle: 'ru.nl',
            href: 'https://www.ru.nl/personen/horst-j-van-der',
            icon: GraduationCap
        }
    ];
</script>

<section class="relative overflow-hidden px-6 pt-24 pb-10 md:pt-32" id="contact">
    <div
            aria-hidden="true"
            class="pointer-events-none absolute -bottom-40 -left-40 size-[36rem] rounded-full bg-primary/10 blur-[140px]"
    ></div>

    <div class="relative mx-auto max-w-6xl">
        <div class="grid items-start gap-14 lg:grid-cols-2">
            <div>
                <h2 class="-mt-1.5 font-display text-5xl leading-[0.95] font-semibold tracking-tight md:text-7xl">
                    Let's connect.
                </h2>
                <p class="mt-6 max-w-md text-lg text-muted-foreground">
                    Feel free to reach out on any of these platforms.
                </p>
            </div>

            <ul class="divide-y border-y">
                {#each links as link (link.href)}
                    <li>
                        <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
                        <a href={link.href}
                                class="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-primary"
                                rel="noopener noreferrer"
                                target="_blank"
                        >
                            <span class="flex items-center gap-4">
                                <span
                                        class="grid size-10 place-items-center rounded-xl border bg-card transition-colors group-hover:border-primary/50"
                                >
                                    <link.icon class="size-[18px]"/>
                                </span>
                                <span class="text-lg font-medium">{link.label}</span>
                            </span>
                            <span class="flex items-center gap-3 text-muted-foreground">
                                <span class="hidden font-mono text-xs sm:inline">{link.handle}</span>
                                <ArrowUpRight
                                        class="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                                />
                            </span>
                        </a>
                    </li>
                {/each}
            </ul>
        </div>

        <footer
                class="mt-32 flex flex-wrap items-center justify-between gap-4 border-t pt-6 font-mono text-xs text-muted-foreground"
        >
            <span>© {new Date().getFullYear()} Julian van der Horst</span>
            <a class="transition-colors hover:text-foreground" href="#top">Back to top ↑</a>
        </footer>
    </div>
</section>
