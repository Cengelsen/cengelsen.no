<script lang="ts">
	import Projects from '../cv/Projects.svelte';
	import type { ProjectCategoryGroup } from '$lib/projects';
	import type { Translations } from '../../types/i18n.types';

	export let t: Translations;
	export let categories: ProjectCategoryGroup[];
</script>

<div class="content-wrapper">
	<header class="page-header">
		<h1 class="page-title">{t.projects.title}</h1>
		<p class="page-intro">{t.projects.intro}</p>
	</header>

	<div class="categories">
		{#each categories as category (category.id)}
			<section class="category-section" aria-labelledby="category-{category.id}">
				<h2 id="category-{category.id}" class="category-title">{category.title}</h2>
				<Projects
					entries={category.projects}
					sourceLabel={t.cv.viewProject}
					codebergSourceLabel={t.projects.codebergSource}
					liveDemoLabel={t.cv.liveDemo}
				/>
			</section>
		{/each}
	</div>
</div>

<style>
	.content-wrapper {
		width: 100%;
		max-width: var(--content-max-width);
		margin: 0 auto;
		padding: var(--space-xl) var(--space-lg);
	}

	.page-header {
		text-align: center;
		margin-bottom: var(--space-xl);
	}

	.page-title {
		margin: 0 0 var(--space-md);
		color: var(--color-dark);
	}

	.page-intro {
		margin: 0 auto;
		max-width: 42rem;
		color: var(--color-mid);
		line-height: var(--line-height-base);
	}

	.categories {
		display: flex;
		flex-direction: column;
		gap: var(--space-2xl);
	}

	.category-section {
		width: 100%;
	}

	.category-title {
		margin: 0 0 var(--space-lg);
		font-size: var(--font-size-lg);
		font-weight: 600;
		color: var(--color-dark);
		padding-bottom: var(--space-sm);
		border-bottom: 1px solid var(--color-chrome-border);
	}

	@media (max-width: 700px) {
		.content-wrapper {
			padding: var(--space-md);
		}

		.categories {
			gap: var(--space-xl);
		}
	}
</style>