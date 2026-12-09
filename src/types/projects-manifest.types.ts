import type { Lang } from '$lib/posts';

export type ProjectFetchSource =
	| 'rest_owner'
	| 'rest_member'
	| 'rest_org_commits'
	| 'rest_org_pulls'
	| 'rest_org_reviews'
	| 'manual'
	| 'codeberg_owner'
	| 'codeberg_collaborator'
	| 'codeberg_pull_search'
	| 'codeberg_org_list';

export type ProjectAffiliation = 'personal' | 'organization' | 'collaborator';

export interface ManifestCuratorFields {
	includeOnSite?: boolean;
	sortOrder?: number;
	notes?: string;
	description?: Partial<Record<Lang, string>>;
}

export type ProjectForge = 'github' | 'codeberg';

export interface ManifestProjectEntry {
	/** GitHub: `owner/repo`. Codeberg: `codeberg:owner/repo` */
	id: string;
	forge?: ProjectForge;
	/** Default display name when `names[lang]` is absent */
	name: string;
	names?: Partial<Record<Lang, string>>;
	description: Partial<Record<Lang, string>>;
	techStack: string[];
	/** Bytes per language from the forge languages API (same shape as GitHub). */
	languages?: Record<string, number>;
	githubUrl?: string;
	codebergUrl?: string;
	liveUrl?: string;
	skillTags?: string[];
	sources: ProjectFetchSource[];
	affiliation: ProjectAffiliation;
	ownerLogin: string;
	ownerType: 'User' | 'Organization' | 'unknown';
	isFork: boolean;
	isArchived: boolean;
	isPrivate: boolean;
	pushedAt?: string;
	includeOnSite: boolean;
	curator?: ManifestCuratorFields;
}

export interface GithubRestFetchSummary {
	ownedRepos: number;
	memberRepos: number;
	orgReposScanned: number;
	orgReposContributed: number;
	orgPrRepos: number;
	orgReviewRepos: number;
	manual: number;
	mergedUnique: number;
}

export interface ProjectsManifestFetchSummary {
	github: GithubRestFetchSummary;
	includedOnSite: number;
	codeberg?: CodebergManifestFetchSummary;
}

export interface CodebergManifestFetchSummary {
	owner: number;
	collaborator: number;
	pullSearch: number;
	orgList: number;
	mergedUnique: number;
}

export interface ProjectsManifest {
	version: 1;
	generatedAt: string;
	githubLogin: string;
	codebergLogin?: string | null;
	fetchSummary: ProjectsManifestFetchSummary;
	overrides: ProjectsManifestOverrides;
	entries: ManifestProjectEntry[];
}

export interface ProjectsManifestOverrides {
	/** Repositories to exclude from the public projects page (`owner/repo`). */
	hideRepos?: string[];
	/** Force these repos on the site even when default rules would hide them. */
	forceInclude?: string[];
	/** Try listing all repos under these orgs on GitHub (needs token org access). */
	extraOrgs?: string[];
	/** Codeberg organizations to list (public without token; private with CODEBERG_TOKEN). */
	extraCodebergOrgs?: string[];
	/** GitHub orgs to scan via REST (org repo list + your commits); uses per-org tokens from `.env` when set. */
	contributorOrgs?: string[];
	/** `owner/repo` or `codeberg:owner/repo` → live demo URL (used when the API has no homepage). */
	liveUrls?: Record<string, string>;
	/** Omit live demo link even when the API or heuristics would set one. */
	stripLiveUrls?: string[];
	/** Repositories the APIs cannot see; merged into the manifest on each run. */
	manualEntries?: Array<{
		id: string;
		name: string;
		description: Partial<Record<Lang, string>>;
		techStack?: string[];
		githubUrl?: string;
		liveUrl?: string;
		skillTags?: string[];
		includeOnSite?: boolean;
		curator?: ManifestCuratorFields;
	}>;
}