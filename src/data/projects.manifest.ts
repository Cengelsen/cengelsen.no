/** Static projects manifest. Data sourced from GitHub and Codeberg. */
import type { ProjectsManifest } from '../types/projects-manifest.types';

export const projectsManifest: ProjectsManifest = {
	"version": 1,
	"generatedAt": "2026-12-09T16:15:30.925Z",
	"githubLogin": "Cengelsen",
	"codebergLogin": null,
	"fetchSummary": {
		"github": {
			"ownedRepos": 13,
			"memberRepos": 2,
			"orgReposScanned": 46,
			"orgReposContributed": 10,
			"orgPrRepos": 5,
			"orgReviewRepos": 3,
			"manual": 0,
			"mergedUnique": 33
		},
		"includedOnSite": 28,
		"codeberg": {
			"owner": 0,
			"collaborator": 0,
			"pullSearch": 0,
			"orgList": 3,
			"mergedUnique": 3
		}
	},
	"overrides": {
		"hideRepos": [
			"boskonf/.github",
			"codeberg:boskonf/.profile",
			"Cengelsen/info381",
			"Cengelsen/2022.cengelsen.no",
			"Cengelsen/mero",
			"Cengelsen/rockhardfoundation.org",
			"AndreasOpdahl/Demokratibasen-UiB-Ide",
			"codeberg:boskonf/boskonf.no",
			"codeberg:boskonf/frikode.no"
		],
		"extraOrgs": [
			"aisnorway",
			"boskonf",
			"fribyte-code",
			"kvarteret",
			"srib-dev"
		],
		"contributorOrgs": [
			"aisnorway",
			"boskonf",
			"fribyte-code",
			"kvarteret",
			"srib-dev"
		],
		"extraCodebergOrgs": [
			"boskonf"
		],
		"liveUrls": {
			"srib-dev/wiki": "https://wiki.srib.no",
			"fribyte-code/friByte.capture-the-flag": "https://ctf.fribyte.no"
		},
		"stripLiveUrls": [
			"kvarteret/kvarteret.no",
			"aisnorway/aisnorway.org",
			"fribyte-code/mrbs-docker"
		],
		"manualEntries": []
	},
	"entries": [
		{
			"id": "AndreasOpdahl/Demokratibasen-UiB-Ide",
			"forge": "github",
			"name": "Demokratibasen UiB Ide",
			"description": {
				"no": "",
				"en": ""
			},
			"techStack": [
				"Python",
				"Jupyter Notebook"
			],
			"languages": {
				"Python": 198974,
				"Jupyter Notebook": 6032
			},
			"githubUrl": "https://github.com/AndreasOpdahl/Demokratibasen-UiB-Ide",
			"sources": [
				"rest_member"
			],
			"affiliation": "collaborator",
			"ownerLogin": "AndreasOpdahl",
			"ownerType": "User",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-12-08T09:10:47Z",
			"includeOnSite": false
		},
		{
			"id": "Cengelsen/arkivari",
			"forge": "github",
			"name": "Arkivari",
			"names": {
				"no": "Arkivari",
				"en": "Arkivari"
			},
			"description": {
				"no": "Skript som arkiverer alle sider på et domenenavn til Internet Archive.",
				"en": "Script that programmatically archives all pages of a domain to the Internet Archive."
			},
			"techStack": [
				"Python"
			],
			"languages": {
				"Python": 156386
			},
			"githubUrl": "https://github.com/Cengelsen/arkivari",
			"sources": [
				"rest_owner"
			],
			"affiliation": "personal",
			"ownerLogin": "Cengelsen",
			"ownerType": "User",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-12-08T08:50:24Z",
			"includeOnSite": true
		},
		{
			"id": "codeberg:boskonf/.profile",
			"forge": "codeberg",
			"name": ".Profile",
			"description": {
				"no": "Default configuration stuff w/ more for @boskonf organization",
				"en": "Default configuration stuff w/ more for @boskonf organization"
			},
			"techStack": [],
			"codebergUrl": "https://codeberg.org/boskonf/.profile",
			"sources": [
				"codeberg_org_list"
			],
			"affiliation": "organization",
			"ownerLogin": "boskonf",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-11-27T12:29:37+01:00",
			"includeOnSite": false
		},
		{
			"id": "codeberg:boskonf/boskonf.no",
			"forge": "codeberg",
			"name": "boskonf.no",
			"description": {
				"no": "Website for Bergen Open Source Conference 🎤",
				"en": "Website for Bergen Open Source Conference 🎤"
			},
			"techStack": [
				"TypeScript",
				"Astro",
				"Dockerfile",
				"Shell",
				"JavaScript"
			],
			"languages": {
				"TypeScript": 86503,
				"Astro": 85981,
				"Dockerfile": 820,
				"Shell": 791,
				"JavaScript": 320
			},
			"codebergUrl": "https://codeberg.org/boskonf/boskonf.no",
			"liveUrl": "https://boskonf.no/",
			"sources": [
				"codeberg_org_list"
			],
			"affiliation": "organization",
			"ownerLogin": "boskonf",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-11-24T09:04:58+01:00",
			"includeOnSite": false
		},
		{
			"id": "srib-dev/2013.phonofestivalen.no",
			"forge": "github",
			"name": "2013.phonofestivalen.no",
			"description": {
				"no": "Recreation of the 2013 version of phonofestivalen.no using IA assets",
				"en": "Recreation of the 2013 version of phonofestivalen.no using IA assets"
			},
			"techStack": [
				"JavaScript",
				"CSS",
				"HTML",
				"PHP",
				"Python"
			],
			"languages": {
				"JavaScript": 391705,
				"CSS": 335149,
				"HTML": 264071,
				"PHP": 222613,
				"Python": 52482
			},
			"githubUrl": "https://github.com/srib-dev/2013.phonofestivalen.no",
			"liveUrl": "https://2013.phonofestivalen.no",
			"sources": [
				"rest_org_commits"
			],
			"affiliation": "organization",
			"ownerLogin": "srib-dev",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-11-13T11:15:15Z",
			"includeOnSite": true
		},
		{
			"id": "srib-dev/2005.phonofestivalen.no",
			"forge": "github",
			"name": "2005.phonofestivalen.no",
			"description": {
				"no": "Recreation of the 2005 version of phonofestivalen, using internet archive assets",
				"en": "Recreation of the 2005 version of phonofestivalen, using internet archive assets"
			},
			"techStack": [
				"HTML",
				"CSS"
			],
			"languages": {
				"HTML": 268702,
				"CSS": 4043
			},
			"githubUrl": "https://github.com/srib-dev/2005.phonofestivalen.no",
			"liveUrl": "https://2005.phonofestivalen.no",
			"sources": [
				"rest_org_commits"
			],
			"affiliation": "organization",
			"ownerLogin": "srib-dev",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-11-13T06:57:56Z",
			"includeOnSite": true
		},
		{
			"id": "srib-dev/2007.phonofestivalen.no",
			"forge": "github",
			"name": "2007.phonofestivalen.no",
			"description": {
				"no": "Recreation of 2007 version of phonofestivalen.no using Internet Archive assets",
				"en": "Recreation of 2007 version of phonofestivalen.no using Internet Archive assets"
			},
			"techStack": [
				"HTML",
				"Python",
				"CSS",
				"Hack",
				"Classic ASP"
			],
			"languages": {
				"HTML": 1031760,
				"Python": 8367,
				"CSS": 3591,
				"Hack": 608,
				"Classic ASP": 294
			},
			"githubUrl": "https://github.com/srib-dev/2007.phonofestivalen.no",
			"liveUrl": "https://2007.phonofestivalen.no",
			"sources": [
				"rest_org_commits"
			],
			"affiliation": "organization",
			"ownerLogin": "srib-dev",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-11-12T07:19:08Z",
			"includeOnSite": true
		},
		{
			"id": "srib-dev/2006.phonofestivalen.no",
			"forge": "github",
			"name": "2006.phonofestivalen.no",
			"description": {
				"no": "Recreation of 2006 version of Phonofestivalen using Internet Archive assets",
				"en": "Recreation of 2006 version of Phonofestivalen using Internet Archive assets"
			},
			"techStack": [
				"HTML"
			],
			"languages": {
				"HTML": 178130
			},
			"githubUrl": "https://github.com/srib-dev/2006.phonofestivalen.no",
			"liveUrl": "https://2006.phonofestivalen.no",
			"sources": [
				"rest_org_commits"
			],
			"affiliation": "organization",
			"ownerLogin": "srib-dev",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-11-12T06:29:49Z",
			"includeOnSite": true
		},
		{
			"id": "srib-dev/2014.phonofestivalen.no",
			"forge": "github",
			"name": "2014.phonofestivalen.no",
			"description": {
				"no": "Recreation of the 2014 Phonofestivalen page, using resources from Internet Archive",
				"en": "Recreation of the 2014 Phonofestivalen page, using resources from Internet Archive"
			},
			"techStack": [
				"HTML",
				"JavaScript",
				"CSS"
			],
			"languages": {
				"HTML": 328345,
				"JavaScript": 196203,
				"CSS": 127411
			},
			"githubUrl": "https://github.com/srib-dev/2014.phonofestivalen.no",
			"liveUrl": "https://2014.phonofestivalen.no",
			"sources": [
				"rest_org_commits"
			],
			"affiliation": "organization",
			"ownerLogin": "srib-dev",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-11-12T01:36:29Z",
			"includeOnSite": true
		},
		{
			"id": "srib-dev/2016.phonofestivalen.no",
			"forge": "github",
			"name": "2016.phonofestivalen.no",
			"description": {
				"no": "Gjenskapelse av Phonofestivalen sin nettside i 2016, basert på filer funnet i Internet Archive",
				"en": "Gjenskapelse av Phonofestivalen sin nettside i 2016, basert på filer funnet i Internet Archive"
			},
			"techStack": [
				"HTML",
				"Python",
				"CSS"
			],
			"languages": {
				"HTML": 2940616,
				"Python": 5636,
				"CSS": 1944
			},
			"githubUrl": "https://github.com/srib-dev/2016.phonofestivalen.no",
			"liveUrl": "https://2016.phonofestivalen.no",
			"sources": [
				"rest_org_commits"
			],
			"affiliation": "organization",
			"ownerLogin": "srib-dev",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-11-11T20:03:32Z",
			"includeOnSite": true
		},
		{
			"id": "Cengelsen/naeringsfordeling",
			"forge": "github",
			"name": "Næringsfordeling",
			"names": {
				"no": "Næringsfordeling",
				"en": "Næringsfordeling"
			},
			"description": {
				"no": "Visuell oversikt over alle næringer i Norge.",
				"en": "Visual overview of all industries in Norway."
			},
			"techStack": [
				"TypeScript",
				"Svelte",
				"Shell",
				"JavaScript",
				"CSS",
				"HTML"
			],
			"languages": {
				"TypeScript": 660089,
				"Svelte": 62997,
				"Shell": 3796,
				"JavaScript": 2363,
				"CSS": 1445,
				"HTML": 859
			},
			"githubUrl": "https://github.com/Cengelsen/naeringsfordeling",
			"liveUrl": "https://naeringsfordeling.cengelsen.no",
			"sources": [
				"rest_owner"
			],
			"affiliation": "personal",
			"ownerLogin": "Cengelsen",
			"ownerType": "User",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-11-10T03:00:26Z",
			"includeOnSite": true
		},
		{
			"id": "srib-dev/personaldatabase",
			"forge": "github",
			"name": "Personaldatabase",
			"description": {
				"no": "Personaldatabase for SRiB",
				"en": "Personaldatabase for SRiB"
			},
			"techStack": [
				"Python"
			],
			"languages": {
				"Python": 94271
			},
			"githubUrl": "https://github.com/srib-dev/personaldatabase",
			"sources": [
				"rest_org_commits"
			],
			"affiliation": "organization",
			"ownerLogin": "srib-dev",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-11-09T15:15:32Z",
			"includeOnSite": true
		},
		{
			"id": "fribyte-code/valgomat",
			"forge": "github",
			"name": "Valgomat",
			"description": {
				"no": "Enkel valgomat for Studentparlamentet på UiB laget av friByte.",
				"en": "Enkel valgomat for Studentparlamentet på UiB laget av friByte."
			},
			"techStack": [
				"Vue",
				"TypeScript",
				"CSS",
				"HTML",
				"JavaScript",
				"Dockerfile"
			],
			"languages": {
				"Vue": 23746,
				"TypeScript": 6925,
				"CSS": 3815,
				"HTML": 337,
				"JavaScript": 334,
				"Dockerfile": 191
			},
			"githubUrl": "https://github.com/fribyte-code/valgomat",
			"liveUrl": "https://valgomat.fribyte.no",
			"sources": [
				"rest_org_reviews"
			],
			"affiliation": "organization",
			"ownerLogin": "fribyte-code",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-11-05T10:37:44Z",
			"includeOnSite": true
		},
		{
			"id": "Cengelsen/rockhardfoundation.org",
			"forge": "github",
			"name": "rockhardfoundation.org",
			"description": {
				"no": "",
				"en": ""
			},
			"techStack": [
				"HTML",
				"CSS",
				"JavaScript"
			],
			"languages": {
				"HTML": 19228,
				"CSS": 1783,
				"JavaScript": 750
			},
			"githubUrl": "https://github.com/Cengelsen/rockhardfoundation.org",
			"liveUrl": "https://rockhardfoundation.org",
			"sources": [
				"rest_owner"
			],
			"affiliation": "personal",
			"ownerLogin": "Cengelsen",
			"ownerType": "User",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-11-02T23:47:27Z",
			"includeOnSite": false
		},
		{
			"id": "Cengelsen/wiki.cengelsen.no",
			"forge": "github",
			"name": "wiki.cengelsen.no",
			"description": {
				"no": "Personlig wiki-side",
				"en": "Personlig wiki-side"
			},
			"techStack": [
				"Python",
				"JavaScript",
				"HTML",
				"CSS"
			],
			"languages": {
				"Python": 707374,
				"JavaScript": 116473,
				"HTML": 36080,
				"CSS": 13135
			},
			"githubUrl": "https://github.com/Cengelsen/wiki.cengelsen.no",
			"liveUrl": "https://wiki.cengelsen.no",
			"sources": [
				"rest_owner"
			],
			"affiliation": "personal",
			"ownerLogin": "Cengelsen",
			"ownerType": "User",
			"isFork": true,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-10-19T18:42:00Z",
			"includeOnSite": true
		},
		{
			"id": "Cengelsen/cengelsen.no",
			"forge": "github",
			"name": "Personlig nettside",
			"names": {
				"no": "Personlig nettside",
				"en": "Personal Website"
			},
			"description": {
				"no": "Min personlige nettside og blogg, bygget med SvelteKit.",
				"en": "My personal website and blog, built with SvelteKit."
			},
			"techStack": [
				"TypeScript",
				"Svelte",
				"Typst",
				"CSS",
				"JavaScript",
				"HTML"
			],
			"languages": {
				"TypeScript": 127532,
				"Svelte": 119332,
				"Typst": 14443,
				"CSS": 2384,
				"JavaScript": 1217,
				"HTML": 635
			},
			"githubUrl": "https://github.com/Cengelsen/cengelsen.no",
			"liveUrl": "https://test.cengelsen.no/",
			"sources": [
				"rest_owner"
			],
			"affiliation": "personal",
			"ownerLogin": "Cengelsen",
			"ownerType": "User",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-10-17T15:43:56Z",
			"includeOnSite": true
		},
		{
			"id": "codeberg:boskonf/frikode.no",
			"forge": "codeberg",
			"name": "frikode.no",
			"description": {
				"no": "",
				"en": ""
			},
			"techStack": [
				"Astro",
				"CSS",
				"TypeScript",
				"JavaScript"
			],
			"languages": {
				"Astro": 10922,
				"CSS": 2120,
				"TypeScript": 1116,
				"JavaScript": 662
			},
			"codebergUrl": "https://codeberg.org/boskonf/frikode.no",
			"liveUrl": "https://frikode.no/",
			"sources": [
				"codeberg_org_list"
			],
			"affiliation": "organization",
			"ownerLogin": "boskonf",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-10-15T19:37:16+02:00",
			"includeOnSite": false
		},
		{
			"id": "fribyte-code/fribyte.no",
			"forge": "github",
			"name": "fribyte.no",
			"description": {
				"no": "Official website for friByte 🌐",
				"en": "Official website for friByte 🌐"
			},
			"techStack": [
				"HTML",
				"SCSS",
				"JavaScript",
				"Dockerfile",
				"lightweight",
				"website",
				"zola"
			],
			"languages": {
				"HTML": 21439,
				"SCSS": 11319,
				"JavaScript": 1617,
				"Dockerfile": 386
			},
			"githubUrl": "https://github.com/fribyte-code/fribyte.no",
			"liveUrl": "https://fribyte.no",
			"sources": [
				"rest_org_pulls",
				"rest_org_reviews"
			],
			"affiliation": "organization",
			"ownerLogin": "fribyte-code",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-10-13T17:28:38Z",
			"includeOnSite": true
		},
		{
			"id": "srib-dev/phonofestivalen.no",
			"forge": "github",
			"name": "phonofestivalen.no",
			"description": {
				"no": "",
				"en": ""
			},
			"techStack": [],
			"githubUrl": "https://github.com/srib-dev/phonofestivalen.no",
			"liveUrl": "https://phonofestivalen.no",
			"sources": [
				"rest_org_commits"
			],
			"affiliation": "organization",
			"ownerLogin": "srib-dev",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-09-11T11:43:33Z",
			"includeOnSite": true
		},
		{
			"id": "fribyte-code/wiki",
			"forge": "github",
			"name": "Wiki",
			"description": {
				"no": "Official wiki for friByte 🌱",
				"en": "Official wiki for friByte 🌱"
			},
			"techStack": [
				"SCSS",
				"JavaScript",
				"HTML"
			],
			"languages": {
				"SCSS": 262572,
				"JavaScript": 157878,
				"HTML": 50893
			},
			"githubUrl": "https://github.com/fribyte-code/wiki",
			"liveUrl": "https://wiki.fribyte.no",
			"sources": [
				"rest_org_pulls",
				"rest_org_reviews"
			],
			"affiliation": "organization",
			"ownerLogin": "fribyte-code",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-08-27T11:09:30Z",
			"includeOnSite": true
		},
		{
			"id": "Cengelsen/off-db-splitter",
			"forge": "github",
			"name": "Open Food Facts DB splitter",
			"names": {
				"no": "Open Food Facts DB splitter",
				"en": "Open Food Facts DB Splitter"
			},
			"description": {
				"no": "Skript og repo som oppretter og lagrer .db-filer for produkter per land.",
				"en": "Script and repository that creates and stores .db files for products per country."
			},
			"techStack": [
				"Python"
			],
			"languages": {
				"Python": 25163
			},
			"githubUrl": "https://github.com/Cengelsen/off-db-splitter",
			"sources": [
				"rest_owner"
			],
			"affiliation": "personal",
			"ownerLogin": "Cengelsen",
			"ownerType": "User",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-08-25T02:16:25Z",
			"includeOnSite": true
		},
		{
			"id": "Cengelsen/stroop",
			"forge": "github",
			"name": "Stroop-spill",
			"names": {
				"no": "Stroop-spill",
				"en": "Stroop Game"
			},
			"description": {
				"no": "Stroop-eksperimentet i form av et spill.",
				"en": "The Stroop experiment in the form of a game."
			},
			"techStack": [
				"JavaScript",
				"HTML"
			],
			"languages": {
				"JavaScript": 4734,
				"HTML": 2328
			},
			"githubUrl": "https://github.com/Cengelsen/stroop",
			"liveUrl": "https://stroop.cengelsen.no",
			"sources": [
				"rest_owner"
			],
			"affiliation": "personal",
			"ownerLogin": "Cengelsen",
			"ownerType": "User",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-07-14T18:00:40Z",
			"includeOnSite": true
		},
		{
			"id": "boskonf/.github",
			"forge": "github",
			"name": "GitHub organization meta",
			"description": {
				"no": "",
				"en": ""
			},
			"techStack": [],
			"githubUrl": "https://github.com/boskonf/.github",
			"sources": [
				"rest_member"
			],
			"affiliation": "organization",
			"ownerLogin": "boskonf",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-07-08T05:25:53Z",
			"includeOnSite": false
		},
		{
			"id": "boskonf/boskonf.no",
			"forge": "github",
			"name": "boskonf.no",
			"description": {
				"no": "Moved to https://codeberg.org/boskonf/boskonf.no - Website for Bergen Open Source Conference 🎤",
				"en": "Moved to https://codeberg.org/boskonf/boskonf.no - Website for Bergen Open Source Conference 🎤"
			},
			"techStack": [
				"TypeScript",
				"Astro",
				"Dockerfile",
				"Shell",
				"JavaScript"
			],
			"languages": {
				"TypeScript": 65322,
				"Astro": 63504,
				"Dockerfile": 820,
				"Shell": 791,
				"JavaScript": 320
			},
			"githubUrl": "https://github.com/boskonf/boskonf.no",
			"liveUrl": "https://boskonf.no/",
			"sources": [
				"rest_org_pulls",
				"rest_org_reviews"
			],
			"affiliation": "organization",
			"ownerLogin": "boskonf",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": true,
			"isPrivate": false,
			"pushedAt": "2026-06-04T13:44:04Z",
			"includeOnSite": true
		},
		{
			"id": "kvarteret/kvarteret.no",
			"forge": "github",
			"name": "kvarteret.no",
			"description": {
				"no": "",
				"en": ""
			},
			"techStack": [
				"JavaScript",
				"TypeScript",
				"CSS"
			],
			"languages": {
				"JavaScript": 119995,
				"TypeScript": 87571,
				"CSS": 9789
			},
			"githubUrl": "https://github.com/kvarteret/kvarteret.no",
			"sources": [
				"rest_org_pulls",
				"rest_org_reviews"
			],
			"affiliation": "organization",
			"ownerLogin": "kvarteret",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": true,
			"isPrivate": false,
			"pushedAt": "2026-12-09T20:09:41Z",
			"includeOnSite": true
		},
		{
			"id": "kvarteret/kvarteret-astro",
			"forge": "github",
			"name": "kvarteret-astro",
			"description": {
				"no": "",
				"en": ""
			},
			"techStack": [
				"TypeScript",
				"CSS",
				"Astro",
				"JavaScript"
			],
			"languages": {
				"TypeScript": 138219,
				"CSS": 46891,
				"Astro": 28105,
				"JavaScript": 6281,
				"Makefile": 133
			},
			"githubUrl": "https://github.com/kvarteret/kvarteret-astro",
			"sources": [
				"rest_org_commits"
			],
			"affiliation": "organization",
			"ownerLogin": "kvarteret",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": true,
			"isPrivate": false,
			"pushedAt": "2026-12-09T20:02:15Z",
			"includeOnSite": true
		},
		{
			"id": "kvarteret/Personaldatabase_Backend",
			"forge": "github",
			"name": "Personaldatabase_Backend",
			"description": {
				"no": "",
				"en": ""
			},
			"techStack": [
				"C#"
			],
			"languages": {
				"C#": 318365,
				"Dockerfile": 562,
				"HTML": 141
			},
			"githubUrl": "https://github.com/kvarteret/Personaldatabase_Backend",
			"sources": [
				"rest_org_commits"
			],
			"affiliation": "organization",
			"ownerLogin": "kvarteret",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": true,
			"isPrivate": false,
			"pushedAt": "2026-12-09T20:16:18Z",
			"includeOnSite": true
		},
		{
			"id": "kvarteret/Personaldatabase_Frontend",
			"forge": "github",
			"name": "Personaldatabase_Frontend",
			"description": {
				"no": "",
				"en": ""
			},
			"techStack": [
				"TypeScript",
				"HTML",
				"SCSS",
				"JavaScript"
			],
			"languages": {
				"TypeScript": 251222,
				"HTML": 86439,
				"SCSS": 67114,
				"JavaScript": 1996,
				"Dockerfile": 1994,
				"Shell": 634
			},
			"githubUrl": "https://github.com/kvarteret/Personaldatabase_Frontend",
			"sources": [
				"rest_org_commits"
			],
			"affiliation": "organization",
			"ownerLogin": "kvarteret",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": true,
			"isPrivate": false,
			"pushedAt": "2026-12-09T20:23:12Z",
			"includeOnSite": true
		},
		{
			"id": "kvarteret/kvarteret_internbevis",
			"forge": "github",
			"name": "kvarteret_internbevis",
			"description": {
				"no": "Flutter-app for internbevis på mobil",
				"en": "Flutter app for internbevis på mobil"
			},
			"techStack": [
				"Dart",
				"Flutter"
			],
			"languages": {
				"Dart": 82043,
				"CMake": 9325,
				"C++": 5717,
				"HTML": 1508,
				"Ruby": 1414,
				"C": 691,
				"Swift": 676,
				"Kotlin": 153,
				"Objective-C": 38
			},
			"githubUrl": "https://github.com/kvarteret/kvarteret_internbevis",
			"sources": [
				"rest_org_commits"
			],
			"affiliation": "organization",
			"ownerLogin": "kvarteret",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": true,
			"isPrivate": false,
			"pushedAt": "2026-12-09T20:04:10Z",
			"includeOnSite": true
		},
		{
			"id": "fribyte-code/friBot",
			"forge": "github",
			"name": "FriBot",
			"description": {
				"no": "Source code for the friBot on Mattermost 🤖",
				"en": "Source code for the friBot on Mattermost 🤖"
			},
			"techStack": [
				"TypeScript",
				"Dockerfile"
			],
			"languages": {
				"TypeScript": 10817,
				"Dockerfile": 259
			},
			"githubUrl": "https://github.com/fribyte-code/friBot",
			"sources": [
				"rest_org_reviews"
			],
			"affiliation": "organization",
			"ownerLogin": "fribyte-code",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2026-02-10T17:22:24Z",
			"includeOnSite": true
		},
		{
			"id": "aisnorway/aisnorway.org",
			"forge": "github",
			"name": "aisnorway.org",
			"description": {
				"no": "Website for AI Safety Norway",
				"en": "Website for AI Safety Norway"
			},
			"techStack": [
				"SCSS",
				"HTML",
				"JavaScript"
			],
			"languages": {
				"SCSS": 74489,
				"HTML": 14236,
				"JavaScript": 2451
			},
			"githubUrl": "https://github.com/aisnorway/aisnorway.org",
			"sources": [
				"rest_org_pulls"
			],
			"affiliation": "organization",
			"ownerLogin": "aisnorway",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2025-05-14T13:22:04Z",
			"includeOnSite": true
		},
		{
			"id": "Cengelsen/info381",
			"forge": "github",
			"name": "Info381",
			"description": {
				"no": "xAI prosjekt",
				"en": "xAI prosjekt"
			},
			"techStack": [
				"Jupyter Notebook",
				"Python"
			],
			"languages": {
				"Jupyter Notebook": 935543,
				"Python": 97524
			},
			"githubUrl": "https://github.com/Cengelsen/info381",
			"sources": [
				"rest_owner"
			],
			"affiliation": "personal",
			"ownerLogin": "Cengelsen",
			"ownerType": "User",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2025-05-07T14:09:14Z",
			"includeOnSite": false
		},
		{
			"id": "Cengelsen/2022.cengelsen.no",
			"forge": "github",
			"name": "2022.cengelsen.no",
			"description": {
				"no": "My homepage. It is a Hugo-instance that runs a readymade theme called \"mero\"",
				"en": "My homepage. It is a Hugo-instance that runs a readymade theme called \"mero\""
			},
			"techStack": [
				"homepage",
				"hugo"
			],
			"githubUrl": "https://github.com/Cengelsen/2022.cengelsen.no",
			"liveUrl": "https://cengelsen.no/",
			"sources": [
				"rest_owner"
			],
			"affiliation": "personal",
			"ownerLogin": "Cengelsen",
			"ownerType": "User",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2025-04-27T20:09:31Z",
			"includeOnSite": false
		},
		{
			"id": "Cengelsen/mero",
			"forge": "github",
			"name": "Mero",
			"description": {
				"no": "Hugo theme for personal blogs",
				"en": "Hugo theme for personal blogs"
			},
			"techStack": [
				"HTML",
				"CSS",
				"JavaScript"
			],
			"languages": {
				"HTML": 27055,
				"CSS": 15280,
				"JavaScript": 327
			},
			"githubUrl": "https://github.com/Cengelsen/mero",
			"liveUrl": "https://themes.gohugo.io/mero/",
			"sources": [
				"rest_owner"
			],
			"affiliation": "personal",
			"ownerLogin": "Cengelsen",
			"ownerType": "User",
			"isFork": true,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2024-05-26T14:57:07Z",
			"includeOnSite": false
		},
		{
			"id": "srib-dev/wiki",
			"forge": "github",
			"name": "Wiki",
			"description": {
				"no": "Studentradioen sin interne wiki",
				"en": "Studentradioen sin interne wiki"
			},
			"techStack": [
				"HTML",
				"Dockerfile",
				"SCSS"
			],
			"languages": {
				"HTML": 850,
				"Dockerfile": 99,
				"SCSS": 63
			},
			"githubUrl": "https://github.com/srib-dev/wiki",
			"liveUrl": "https://wiki.srib.no",
			"sources": [
				"rest_org_commits"
			],
			"affiliation": "organization",
			"ownerLogin": "srib-dev",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2024-05-05T12:44:42Z",
			"includeOnSite": true
		},
		{
			"id": "fribyte-code/friByte.capture-the-flag",
			"forge": "github",
			"name": "FriByte.Capture The Flag",
			"description": {
				"no": "friBytes own Capture The Flag platform 🚩",
				"en": "friBytes own Capture The Flag platform 🚩"
			},
			"techStack": [
				"TypeScript",
				"C#",
				"CSS",
				"Dockerfile",
				"Shell",
				"HTML",
				"JavaScript"
			],
			"languages": {
				"TypeScript": 99471,
				"C#": 95096,
				"CSS": 12085,
				"Dockerfile": 1579,
				"Shell": 880,
				"HTML": 492,
				"JavaScript": 245
			},
			"githubUrl": "https://github.com/fribyte-code/friByte.capture-the-flag",
			"liveUrl": "https://ctf.fribyte.no",
			"sources": [
				"rest_org_reviews"
			],
			"affiliation": "organization",
			"ownerLogin": "fribyte-code",
			"ownerType": "Organization",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2024-03-12T19:55:18Z",
			"includeOnSite": true
		},
		{
			"id": "Cengelsen/sentiment-plotter",
			"forge": "github",
			"name": "Sentiment-plotter",
			"names": {
				"no": "Sentiment-plotter",
				"en": "Sentiment Plotter"
			},
			"description": {
				"no": "Skript som henter diskusjon fra TC39s møtereferater og plotter sentimentet i en graf.",
				"en": "Script that extracts discussion from the TC39 meeting notes and plots the sentiment of the discussion in a graph."
			},
			"techStack": [
				"Python"
			],
			"languages": {
				"Python": 12514
			},
			"githubUrl": "https://github.com/Cengelsen/sentiment-plotter",
			"skillTags": [
				"NLP"
			],
			"sources": [
				"rest_owner"
			],
			"affiliation": "personal",
			"ownerLogin": "Cengelsen",
			"ownerType": "User",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2023-12-19T14:39:28Z",
			"includeOnSite": true
		},
		{
			"id": "Cengelsen/postreceiver",
			"forge": "github",
			"name": "Postreceiver",
			"names": {
				"no": "Postreceiver",
				"en": "Postreceiver"
			},
			"description": {
				"no": "Liten Flask-app som lytter på POST-forespørsler og kjører shell-kommandoer lokalt.",
				"en": "A small Flask application that listens for POST requests and executes shell commands locally."
			},
			"techStack": [
				"Python",
				"JavaScript",
				"PowerShell",
				"C",
				"CSS",
				"Shell",
				"flask",
				"webhook"
			],
			"languages": {
				"Python": 4039094,
				"JavaScript": 10521,
				"PowerShell": 8834,
				"C": 7083,
				"CSS": 6078,
				"Shell": 3616
			},
			"githubUrl": "https://github.com/Cengelsen/postreceiver",
			"sources": [
				"rest_owner"
			],
			"affiliation": "personal",
			"ownerLogin": "Cengelsen",
			"ownerType": "User",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2022-12-29T05:47:09Z",
			"includeOnSite": true
		},
		{
			"id": "fribyte-code/mrbs-docker",
			"forge": "github",
			"name": "Mrbs Docker",
			"description": {
				"no": "Docker image for the meeting-room-booking-system including @dorianim 's modern-mrbs-theme",
				"en": "Docker image for the meeting-room-booking-system including @dorianim 's modern-mrbs-theme"
			},
			"techStack": [
				"Dockerfile",
				"PHP"
			],
			"languages": {
				"Dockerfile": 2792,
				"PHP": 1786
			},
			"githubUrl": "https://github.com/fribyte-code/mrbs-docker",
			"sources": [
				"rest_org_commits"
			],
			"affiliation": "organization",
			"ownerLogin": "fribyte-code",
			"ownerType": "Organization",
			"isFork": true,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2022-11-22T17:43:41Z",
			"includeOnSite": true
		},
		{
			"id": "Cengelsen/gitrell",
			"forge": "github",
			"name": "Gitrell",
			"names": {
				"no": "Gitrell",
				"en": "Gitrell"
			},
			"description": {
				"no": "Enkelt skript som synkroniserer alle lokale git-repositorier med tilhørende remote.",
				"en": "Simple script that synchronizes all your local git repositories with their respective remotes."
			},
			"techStack": [
				"Shell"
			],
			"languages": {
				"Shell": 5751
			},
			"githubUrl": "https://github.com/Cengelsen/gitrell",
			"sources": [
				"rest_owner"
			],
			"affiliation": "personal",
			"ownerLogin": "Cengelsen",
			"ownerType": "User",
			"isFork": false,
			"isArchived": false,
			"isPrivate": false,
			"pushedAt": "2022-07-19T18:16:13Z",
			"includeOnSite": true
		}
	]
};
