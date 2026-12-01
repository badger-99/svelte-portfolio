<script lang="ts">
	import ProjectsData from '#lib/data/projects.ts';
	import BaseData from '#lib/data/base.ts';
	import { page } from '$app/state';

	import type { PageProps } from './$types';

	import Title from '#lib/components/ui/custom-components/title.svelte';
	import DetailPage from '#lib/components/ui/custom-components/detail-page.svelte';

	const { data }: PageProps = $props();

	const computedTitle = $derived(`${data.project.name} - ${ProjectsData.title}`);

	// Link previews need absolute URLs. The page renders on the server per request, so
	// `page.url.origin` is the real host (alfredm.me in production, the preview URL on previews).
	const previewImage = $derived(
		data.project.preview ? new URL(data.project.preview, page.url.origin).href : undefined
	);
</script>

<Title title={computedTitle} />

<!-- Link-preview tags (Open Graph, read by LinkedIn, Slack, WhatsApp; twitter:* for X). -->
<svelte:head>
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={BaseData.meta} />
	<meta property="og:url" content={page.url.href} />
	<meta property="og:title" content={data.project.name} />
	<meta property="og:description" content={data.project.shortDescription} />
	{#if previewImage}
		<meta property="og:image" content={previewImage} />
		<meta
			property="og:image:alt"
			content={`${data.project.name}: ${data.project.shortDescription}`}
		/>
		<meta name="twitter:card" content="summary_large_image" />
	{/if}
</svelte:head>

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
