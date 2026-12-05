<!-- Lucide "linkedin" icon (ISC license), removed from @lucide/svelte in v1. -->
<script lang="ts">
	import { Icon, type LucideIconData, type LucideProps } from '@lucide/svelte';

	let props: LucideProps = $props();

	const icon: LucideIconData = {
		name: 'linkedin',
		size: 24,
		node: [
			[
				'path',
				{ d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z' }
			],
			['rect', { width: '4', height: '12', x: '2', y: '9' }],
			['circle', { cx: '4', cy: '4', r: '2' }]
		]
	};
</script>

<Icon {...props} {icon} />
