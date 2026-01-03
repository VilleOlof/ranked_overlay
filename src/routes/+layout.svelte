<script lang="ts">
	import "./layout.css";
	import favicon from "$lib/assets/favicon.png";

	let { children } = $props();
</script>

<svelte:head>
	<title>Smol Ranked Overlay</title>
	<link rel="icon" href={favicon} />
</svelte:head>
<main
	class="bg-transparent w-screen h-screen flex flex-col font-minecraft text-neutral-300"
>
	{@render children()}
</main>

<style>
	:global(html, body) {
		background-color: transparent;
	}
</style>
