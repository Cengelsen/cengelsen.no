<script lang="ts">
	import { page } from '$app/stores';
	import type { Lang } from '$lib/posts';
	import { translations } from '../../../i18n/translations';
	import { getManifestProjectsByCategory } from '$lib/projects';
	import ProjectsPageContent from '../../../components/projects/ProjectsPageContent.svelte';

	$: lang = $page.params.lang as Lang;
	$: t = translations[lang];
	$: categories = getManifestProjectsByCategory(lang, t.projects.personalCategory);
</script>

<svelte:head>
	<title>{t.projects.title} — Christian Kårbø Engelsen</title>
	<meta name="description" content={t.projects.intro} />
</svelte:head>

<ProjectsPageContent {t} {categories} />