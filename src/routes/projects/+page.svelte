<script lang="ts">
	import { translations } from '../../i18n/translations';
	import { getManifestProjectsByCategory } from '$lib/projects';
	import ProjectsPageContent from '../../components/projects/ProjectsPageContent.svelte';

	const t = translations['no'];
	const categories = getManifestProjectsByCategory('no', t.projects.personalCategory);
</script>

<svelte:head>
	<title>{t.projects.title} — Christian Kårbø Engelsen</title>
	<meta name="description" content={t.projects.intro} />
</svelte:head>

<ProjectsPageContent {t} {categories} />