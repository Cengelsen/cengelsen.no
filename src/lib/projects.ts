import type { Lang } from '$lib/posts';
import type { Project } from '../types/cv.types';
import type { ManifestProjectEntry, ProjectsManifest } from '../types/projects-manifest.types';
import { projectsManifest } from '../data/projects.manifest';

const manifest: ProjectsManifest = projectsManifest;

/** GitHub owner login → display label on the projects page */
const ORGANIZATION_LABELS: Record<string, string> = {
	aisnorway: 'AI Safety Norway',
	boskonf: 'Bergen Open Source',
	kvarteret: 'Det Akademiske Kvarter',
	'srib-dev': 'Studentradioen i Bergen',
	'fribyte-code': 'friByte'
};

export interface ProjectCategoryGroup {
	/** GitHub owner login */
	id: string;
	title: string;
	projects: Project[];
}

function descriptionFor(entry: ManifestProjectEntry, lang: Lang): string {
	const curated = entry.curator?.description?.[lang];
	if (curated?.trim()) return curated.trim();
	const fromManifest = entry.description[lang];
	if (fromManifest?.trim()) return fromManifest.trim();
	const fallback = entry.description[lang === 'no' ? 'en' : 'no'];
	return fallback?.trim() ?? '';
}

function sortEntries(entries: ManifestProjectEntry[]): ManifestProjectEntry[] {
	return [...entries].sort((a, b) => {
		const orderA = a.curator?.sortOrder ?? Number.POSITIVE_INFINITY;
		const orderB = b.curator?.sortOrder ?? Number.POSITIVE_INFINITY;
		if (orderA !== orderB) return orderA - orderB;
		const pushA = a.pushedAt ? Date.parse(a.pushedAt) : 0;
		const pushB = b.pushedAt ? Date.parse(b.pushedAt) : 0;
		return pushB - pushA;
	});
}

function manifestEntryToProject(entry: ManifestProjectEntry, lang: Lang): Project {
	const forge = entry.forge ?? 'github';
	return {
		name: entry.names?.[lang]?.trim() || entry.name,
		description: descriptionFor(entry, lang),
		techStack: entry.techStack,
		githubUrl: forge === 'github' ? entry.githubUrl : undefined,
		codebergUrl: forge === 'codeberg' ? entry.codebergUrl : undefined,
		liveUrl: entry.liveUrl,
		skillTags: entry.skillTags
	};
}

function personalOwnerLogins(): string[] {
	const logins = [manifest.githubLogin, manifest.codebergLogin ?? ''].filter(Boolean);
	return logins.map((l) => l.toLowerCase());
}

function categoryTitle(ownerLogin: string, personalLabel: string): string {
	if (personalOwnerLogins().includes(ownerLogin.toLowerCase())) {
		return personalLabel;
	}
	return ORGANIZATION_LABELS[ownerLogin] ?? ownerLogin;
}

function compareCategories(a: ProjectCategoryGroup, b: ProjectCategoryGroup): number {
	const personal = personalOwnerLogins();
	const aPersonal = personal.includes(a.id.toLowerCase());
	const bPersonal = personal.includes(b.id.toLowerCase());
	if (aPersonal && !bPersonal) return -1;
	if (!aPersonal && bPersonal) return 1;
	return a.title.localeCompare(b.title, 'nb', { sensitivity: 'base' });
}

export function getManifestProjectsByCategory(
	lang: Lang,
	personalCategoryLabel: string
): ProjectCategoryGroup[] {
	const visible = manifest.entries.filter((e) => e.includeOnSite);
	const byOwner = new Map<string, ManifestProjectEntry[]>();

	for (const entry of visible) {
		const key = entry.ownerLogin;
		const list = byOwner.get(key) ?? [];
		list.push(entry);
		byOwner.set(key, list);
	}

	const groups: ProjectCategoryGroup[] = [...byOwner.entries()].map(([ownerLogin, entries]) => ({
		id: ownerLogin,
		title: categoryTitle(ownerLogin, personalCategoryLabel),
		projects: sortEntries(entries).map((entry) => manifestEntryToProject(entry, lang))
	}));

	groups.sort((a, b) => compareCategories(a, b));
	return groups;
}
