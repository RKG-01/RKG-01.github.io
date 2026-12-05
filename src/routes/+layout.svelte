<script lang="ts">
	import "../app.css"

	let bgColor = $state('(43, 47, 82)')

	import favicon from '#lib/assets/favicon.png';
	import TopBar from "../components/TopBar.svelte";
	import Lenis from 'lenis';
  	import { onMount } from "svelte";
	import { lenis } from "#lib/lenis.ts";
	// import 'lenis/dist/lenis.css'

	let {children} = $props();

	onMount(()=>{
		const instance = new Lenis({
			autoRaf: true
		});

		lenis.set(instance); //set the svelte store
		//When page is unmounted
		return () => {
			instance.destroy();
			lenis.set(null);
		}
	})

	// onMount(() =>{
	// 		const lenis = new Lenis({
	// 		autoRaf: true,
	// 		});
	// 	})


	// Listen for the scroll event and log the event data
	// lenis.on('scroll', (e) => {
	// console.log(e);
	// });
	export const prerender = true;
</script>

<svelte:head>
	<link rel="icon" type="image/png" href={favicon} />
</svelte:head>

<TopBar></TopBar>


{@render children()}
