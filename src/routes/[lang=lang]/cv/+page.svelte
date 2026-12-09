<script lang="ts">
	import { page } from '$app/stores';
	import type { Lang } from '$lib/posts';
	import { translations } from '../../../i18n/translations';
	import { cvData } from '../../../data/cv';
	import { prepareCv } from '$lib/cv';
	import CvPageContent from '../../../components/cv/CvPageContent.svelte';

	$: lang = $page.params.lang as Lang;
	$: t = translations[lang];
	$: cv = prepareCv(cvData[lang], lang);
</script>

<svelte:head>
	<title>{t.cv.pageTitle} — Christian Kårbø Engelsen</title>
</svelte:head>

<CvPageContent {cv} {t} activeProfile={null} {lang} />
