<script lang="ts">
	import Assets from '#lib/data/assets.ts';
	import type { Project } from '#lib/data/types.ts';
	import { ellipsify } from '@riadh-adrani/utils';
	import ButtonLink from '#lib/components/ui/custom-components/button-link.svelte';
	import SkillBadge from '#lib/components/ui/custom-components/skill-badge.svelte';
	import * as Avatar from '#lib/components/ui/avatar/index.js';
	import { CardContent, CardHeader, CardTitle } from '#lib/components/ui/card/index.ts';
	import FancyCard from '#lib/components/ui/custom-components/fancy-card.svelte';
	import Icon from 'svelte-awesome';
	import cubes from 'svelte-awesome/icons/cubes';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import Muted from '#lib/components/typography/muted.svelte';
	import { resolve } from '$app/paths';
	import { ArrowRight } from '@lucide/svelte';

	const { project }: { project: Project } = $props();

	// A project with a `description` has its own page at /projects/[slug].
	const href = $derived(
		project.description ? resolve('/projects/[slug]', { slug: project.slug }) : undefined
	);
</script>

<!--
	Stretched link (same as experience-card): when the project has a page, the title link's ::after
	layer covers the whole card, so a tap anywhere opens it. The link buttons and skill badges sit
	above that layer with `relative z-10`.
-->
<FancyCard color={project.color} class="relative flex h-full flex-col">
	<CardHeader class="flex w-full flex-col gap-4 space-y-1.5 p-6 pb-0">
		<Avatar.Root class="size-10">
			<Avatar.Fallback>
				<img src={Assets.Unknown} alt={project.name} />
			</Avatar.Fallback>
			<Avatar.Image src={project.logo} />
		</Avatar.Root>
		<div class="flex w-full flex-row items-center gap-1 overflow-x-hidden">
			<CardTitle class="h-auto min-w-0 flex-1 overflow-x-hidden">
				<Tooltip.Provider>
					<Tooltip.Root>
						{#if href}
							<Tooltip.Trigger>
								{#snippet child({ props })}
									<a
										{...props}
										{href}
										class="block w-full truncate text-left leading-normal after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring"
									>
										{project.name}
									</a>
								{/snippet}
							</Tooltip.Trigger>
						{:else}
							<Tooltip.Trigger class="w-full truncate text-left leading-normal">
								{project.name}
							</Tooltip.Trigger>
						{/if}
						<Tooltip.Content>{project.name}</Tooltip.Content>
					</Tooltip.Root>
				</Tooltip.Provider>
			</CardTitle>
			{#each project.links as link (link.to)}
				<div class="relative z-10"><ButtonLink {link} /></div>
			{/each}
		</div>
		<Separator />
	</CardHeader>
	<CardContent class="flex flex-1 flex-col gap-4 p-6">
		<Muted className="flex flex-row gap-2 items-center">
			<Icon data={cubes} />
			<Muted>{project.type}</Muted>
		</Muted>
		<Muted className="py-4 md:py-2 md:min-h-[100px] md:max-h-[100px]">
			{ellipsify(project.shortDescription, 100)}
		</Muted>
		<Separator />
		<Muted>Stack:</Muted>
		<div class="flex flex-row flex-wrap items-center gap-2">
			{#each project.skills as skill (skill.slug)}
				<div class="relative z-10"><SkillBadge {skill} /></div>
			{/each}
		</div>
		{#if href}
			<!-- Visual cue only: the stretched title link already makes the whole card open the page. -->
			<span
				aria-hidden="true"
				class="mt-auto flex flex-row items-center gap-1 pt-2 text-sm font-medium text-foreground"
			>
				Read more <ArrowRight class="size-4" />
			</span>
		{/if}
	</CardContent>
</FancyCard>
