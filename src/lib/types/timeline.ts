import type { Picture } from '@sveltejs/enhanced-img';

interface TimelineItem {
	type: 'education' | 'project' | 'work';
	title: string;
	date: string;
	description: string;
	link?: string;
	image: Picture[];
	tags: string[];
}

export type { TimelineItem };
