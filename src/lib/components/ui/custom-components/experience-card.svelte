<script lang="ts">
	import Assets from '#lib/data/assets.ts';
	import type { Experience } from '#lib/data/types.ts';
	import { computeExactDuration, getMonthAndYear } from '#lib/utils.ts';
	import { ellipsify } from '@riadh-adrani/utils';
	import SkillBadge from '#lib/components/ui/custom-components/skill-badge.svelte';
	import * as Avatar from '#lib/components/ui/avatar/index.js';
	import { Badge } from '#lib/components/ui/badge/index.ts';
	import { CardContent, CardTitle } from '#lib/components/ui/card/index.ts';
	import FancyCard from '#lib/components/ui/custom-components/fancy-card.svelte';
	import Icon from 'svelte-awesome';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import Muted from '#lib/components/typography/muted.svelte';
	import building from 'svelte-awesome/icons/building';
	import mapMarker from 'svelte-awesome/icons/mapMarker';
	import hourglass from 'svelte-awesome/icons/hourglass';
	import calendarO from 'svelte-awesome/icons/calendarO';
	import clockO from 'svelte-awesome/icons/clockO';
	import { resolve } from '$app/paths';
	import { ArrowRight } from '@lucide/svelte';

	const { experience }: { experience: Experience } = $props();

	const exactDuration = $derived(
		computeExactDuration(experience.period.from, experience.period.to)
	);

	let from = $derived(getMonthAndYear(experience.period.from));
	let to = $derived(getMonthAndYear(experience.period.to));

	let period = $derived(`${from} - ${to}`);

	let badges = $derived([
		{ label: experience.company, icon: building, tooltip: 'Company' },
		{ label: experience.location, icon: mapMarker, tooltip: 'Location' },
		{ label: experience.contract, icon: hourglass, tooltip: 'Contract Type' }
	] as const);
</script>

<!--
	Stretched link: the title link's ::after layer covers the whole card (positioned against
	FancyCard's `relative`), so a tap anywhere on the card opens the detail page. Buttons that
	must keep working (tooltip triggers, skill badges) sit above that layer with `relative z-10`.
-->
<FancyCard color={experience.color} class="relative">
	<CardContent class="flex flex-col gap-8 p-6 sm:flex-row">
		<Avatar.Root class="size-10">
			<Avatar.Fallback>
				<img src={Assets.Unknown} alt={experience.name} />
			</Avatar.Fallback>
			<Avatar.Image class="block aspect-square h-full w-full" src={experience.logo} />
		</Avatar.Root>
		<div class="flex flex-col gap-4">
			<CardTitle>
				<a
					href={resolve('/experience/[slug]', { slug: experience.slug })}
					class="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring"
				>
					{experience.name}
				</a>
			</CardTitle>
			<div class="flex flex-row flex-wrap gap-1">
				{#each badges as badge (badge.icon)}
					<Tooltip.Provider delayDuration={300}>
						<Tooltip.Root>
							<Tooltip.Trigger class="relative z-10">
								<Badge variant="secondary" class="flex flex-row items-center gap-1">
									<Icon class="shrink-0" data={badge.icon} />
									<!-- <i class={`shrink-0 ${badge.icon}`}></i> -->
									{badge.label}
								</Badge>
								<Tooltip.Content>{badge.tooltip}</Tooltip.Content>
							</Tooltip.Trigger>
						</Tooltip.Root>
					</Tooltip.Provider>
				{/each}
			</div>
			<Tooltip.Provider delayDuration={300}>
				<Tooltip.Root>
					<Tooltip.Trigger class="relative z-10">
						<Muted className="flex flex-row items-center gap-2">
							<Icon class="shrink-0" data={calendarO} />
							<div>{period}</div>
						</Muted>
					</Tooltip.Trigger>
					<Tooltip.Content>Date range</Tooltip.Content>
				</Tooltip.Root>
			</Tooltip.Provider>
			<Tooltip.Provider delayDuration={300}>
				<Tooltip.Root>
					<Tooltip.Trigger class="relative z-10">
						<Muted className="flex flex-row items-center gap-2">
							<Icon class="shrink-0" data={clockO} />
							<div>{exactDuration}</div>
						</Muted>
						<Tooltip.Content side="bottom">Exact duration</Tooltip.Content>
					</Tooltip.Trigger>
				</Tooltip.Root>
			</Tooltip.Provider>
			<div class="py-2 text-sm text-muted-foreground">
				{ellipsify(experience.shortDescription, 150)}
			</div>
			<div class="flex flex-row flex-wrap gap-2">
				{#each experience.skills as skill (skill.slug)}
					<div class="relative z-10"><SkillBadge {skill} /></div>
				{/each}
			</div>
			<!-- Visual cue only: the stretched title link already makes the whole card open the page. -->
			<span
				aria-hidden="true"
				class="flex flex-row items-center gap-1 text-sm font-medium text-foreground"
			>
				Read more <ArrowRight class="size-4" />
			</span>
		</div>
	</CardContent>
</FancyCard>
