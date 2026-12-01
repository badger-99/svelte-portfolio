<script lang="ts">
	import ProjectsData from '#lib/data/projects.ts';

	import type { PageProps } from './$types';

	import Title from '#lib/components/ui/custom-components/title.svelte';
	import DetailPage from '#lib/components/ui/custom-components/detail-page.svelte';

	const { data }: PageProps = $props();

	const computedTitle = $derived(`${data.project.name} - ${ProjectsData.title}`);
</script>

<Title title={computedTitle} />

<DetailPage
	logo={data.project.logo}
	name={data.project.name}
	links={data.project.links}
	skills={data.project.skills}
	description={data.project.description}
>
	{#snippet meta()}
		<p class="my-2 text-center font-light text-muted-foreground">
			{data.project.type}
		</p>
	{/snippet}
</DetailPage>
