<script lang="ts">
	import type { Article } from '../articles';

	// The cover picture of a post, light and dark. Both are in the HTML; the post page's CSS shows one per theme
	// (the light one is the stellar.team picture, the dark one the same picture on a transparent background).
	let { post }: { post: Article } = $props();
</script>

<div class="poimg">
	<img class="polt" src="/images/{post.slug}.png" alt="" width={post.cover.width} height={post.cover.height} loading="eager" decoding="async" />
	<img class="podk" src="/images/{post.slug}-dark.png" alt="" width={post.cover.width} height={post.cover.height} loading="eager" decoding="async" />
</div>
