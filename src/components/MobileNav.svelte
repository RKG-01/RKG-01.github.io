<section transition:fade={{duration:300}} style="display: flex; flex-direction: column; z-index: 2;">
    <div style="display: grid; grid-template-rows: 1; grid-template-columns: 1; align-items: center; justify-content: center; height:10vh; font-size:10vw; font-family: Inter; padding-bottom: 10vw;">
        <h1>Contents</h1>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; font-size:2rem; font-family: Inter Tight; height:90vh">
        {#snippet topBarItem(text:string, link:string, newPage: boolean = false)}
            {#if newPage}
                <a class="navElement" href={link} target="_blank" onclick={onclose}>{text}</a> 
            {:else}
                <a class="navElement" href={link} onclick={onclose}>{text}</a>
            {/if}
            
        {/snippet}
        {@render topBarItem("Contact", "mailto:rhys@rhys-ree.com", true)}
        {@render topBarItem("Technologies", "/webtech")}
        {@render topBarItem("Projects", "/projects")}
        <button onclick={onclose}>Return.</button>
    </div>  
</section>

<style>

    section{
        height: 100vh;
        width: 100vw;
        background-color: rgb(188, 168, 115);
        position: fixed;
    }

    .navElement{
        margin-bottom: 1em;
    }

    button{
        background-color: transparent;
        border-color: transparent;
        color: var(--primary-text-color);
        font-size: 2rem;
    }

</style>


<script lang="ts">
  import { fade } from 'svelte/transition';

    // function onTopBarItemHover(element: Element) {
        
    // }

    let {onclose} = $props();
</script>