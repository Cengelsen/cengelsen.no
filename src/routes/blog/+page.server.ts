import { loadPosts } from '$lib/posts';

export const prerender = true;

export const load = async () => ({
	posts: await loadPosts('no')
});
