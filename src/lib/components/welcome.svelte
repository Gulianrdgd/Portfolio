<script lang="ts">
	import logo from '#lib/assets/logo.png';
	import { ArrowRight } from '@lucide/svelte';
</script>

<header class="absolute inset-x-0 top-0 z-20">
	<nav class="mx-auto flex max-w-6xl items-center justify-center gap-10 px-6 py-6 text-sm">
		<a
			href="#timeline"
			class="w-20 text-right text-muted-foreground transition-colors hover:text-foreground"
		>
			Timeline
		</a>
		<a href="#top" class="group rounded-full" aria-label="Back to top">
			<img
				src={logo}
				alt=""
				class="size-16 transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-[360deg] group-active:scale-95"
			/>
		</a>
		<a href="#contact" class="w-20 text-muted-foreground transition-colors hover:text-foreground">
			Contact
		</a>
	</nav>
</header>

<section id="top" class="relative flex min-h-dvh items-center overflow-hidden px-6 pt-36 pb-0 lg:pt-28 lg:pb-32">
	<!-- Ambient background: faint grid + brand-blue glow -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)] mask-[radial-gradient(ellipse_70%_60%_at_60%_40%,black,transparent)] bg-size-[64px_64px]"
	></div>
	<div
		aria-hidden="true"
		class="pointer-events-none absolute top-1/4 right-[-10%] size-[42rem] rounded-full bg-primary/15 blur-[140px]"
	></div>

	<div
		class="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16"
	>
		<div>
			<h1
				class="font-display text-5xl leading-[0.95] font-semibold tracking-tight text-balance md:text-7xl"
			>
				Hey, I am <span class="text-primary">Julian</span><br />van der Horst
			</h1>

			<p class="mt-8 max-w-[34rem] text-lg leading-relaxed text-pretty text-muted-foreground">
				Enthusiastic about anything computing science. I am a full-stack developer who loves to
				create web applications and explore new technologies.
			</p>

			<div class="mt-10 flex flex-wrap items-center gap-6">
				<a
					href="#timeline"
					class="group inline-flex items-center gap-2 rounded-full bg-primary py-3 pr-5 pl-6 font-medium text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98]"
				>
					View timeline
					<ArrowRight class="size-4 transition-transform group-hover:translate-x-0.5" />
				</a>
				<a
					href="#contact"
					class="font-medium underline decoration-border underline-offset-[6px] transition-colors hover:decoration-primary"
				>
					Get in touch
				</a>
			</div>
		</div>

		<div class="relative mx-auto w-full max-w-[15rem] sm:max-w-sm lg:max-w-md">
			<enhanced:img
				alt="Portrait of Julian van der Horst"
				class="h-auto w-full [mask-image:linear-gradient(to_bottom,black_72%,transparent)]"
				src="#lib/assets/JulianWithBG.png?w=900;768;480"
				sizes="(min-width: 1024px) 448px, (min-width: 640px) 384px, 240px"
				fetchpriority="high"
			/>
		</div>
	</div>

	<!-- Scroll cue -->
	<div
		aria-hidden="true"
		class="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex"
	>
		<span class="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">Scroll</span>
		<span class="relative h-10 w-px overflow-hidden bg-border">
			<span class="animate-scroll-cue absolute inset-x-0 top-0 h-4 bg-primary"></span>
		</span>
	</div>
</section>
