<script lang="ts">
	import ExperienceData from '#lib/data/experience.ts';
	import { computeExactDuration } from '#lib/utils.ts';

	import type { PageProps } from './$types';

	import Title from '#lib/components/ui/custom-components/title.svelte';
	import DetailPage from '#lib/components/ui/custom-components/detail-page.svelte';

	const { data }: PageProps = $props();

	const computedTitle = $derived(`${data.experience.name} - ${ExperienceData.title}`);
</script>

<Title title={computedTitle} />

<DetailPage
	logo={data.experience.logo}
	name={data.experience.name}
	links={data.experience.links}
	skills={data.experience.skills}
	description={data.experience.description}
>
	{#snippet meta()}
		<p class="my-2 text-center font-light text-muted-foreground">
			{data.experience.company} · {data.experience.location} · {data.experience.type}
		</p>
		<p class="my-2 text-center text-[0.9em] font-light text-muted-foreground">
			{computeExactDuration(data.experience.period.from, data.experience.period.to)}
		</p>
	{/snippet}
</DetailPage>
