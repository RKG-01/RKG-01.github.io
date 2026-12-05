<div class="topBar" id="topBar">
    <button onclick={(e)=>{onMenuClick(e.target as Element)}} class="material-symbols-outlined" style="padding:1em;">menu</button>
    <a class="logo" href="/">RHys_Ree</a>
    <div></div>
    <div class="nav">
    
        {#snippet topBarItem(text:string, link:string, newPage: boolean = false)}
            {#if newPage}
                <a class="navElement" onmouseenter={(e) => onTopBarItemHover(e.target as Element)} onmouseleave={(e) => onTopBarItemHoverLeave(e.target as Element)} href={link} target="_blank">{text}</a> 
            {:else}
                <a class="navElement" onmouseenter={(e) => onTopBarItemHover(e.target as Element)} onmouseleave={(e) => onTopBarItemHoverLeave(e.target as Element)} href={link}>{text}</a>
            {/if}
            
        {/snippet}
        {@render topBarItem("Contact", "mailto:rhys@rhys-ree.com", true)}
        {@render topBarItem("Projects", "/projects")}
        {@render topBarItem("Technologies", "/webtech")}
    </div>
</div>


{#if mobileNavOpen}
    <MobileNav onclose={(e: Element) => {onMenuClick(e)}}></MobileNav>
{/if}


<style>

    button{
        background-color: transparent;
        border-color: transparent;
        color: var(--primary-text-color);
    }

    .navElement{
        padding-right: 2em;
        padding-left: 2em;
        font-size: 1rem;
    }

    .nav{
        display: flex;
        flex-direction: row;
        width:inherit;
        justify-content: end;
        visibility: hidden;
    }
    
    .topBar{
        font-family: 'Inter Tight', Helvetica, sans-serif;
        display: flex;
        flex-direction: row;
        position: fixed;
        background-color: transparent;
        color: var(--primary-text-color);
        height: 5vh;
        width: 100vw;
        align-items: center;
    }

    .logo{
        font-size: 24px;
        padding-left: 1em;
        padding-right: 1em;

        font-family: 'Major Mono Display';
    }

    @media (width >= 40rem) {
        .nav{
            visibility: visible;
            padding-left: 2em;
            padding-right: 2em;
        }

        .topBar button{
            visibility: hidden;
        }
    }


</style>


<script lang="ts">
    import {animate, createTimeline, sync, Timeline} from 'animejs'
    import MobileNav from './MobileNav.svelte';
  import { quartOut } from 'svelte/easing';
  import { fade } from 'svelte/transition';

    function onTopBarItemHover(item: Element) {
        animate(item,{
      // Property keyframes
        y: [
            { to: '0.5rem', ease: 'outExpo', duration: 700 },
        ],
        ease: 'inOutCirc',
        loopDelay: 1000,
        // loop: true
        })
    }
    function onTopBarItemHoverLeave(item: Element) {
        animate(item,{
      // Property keyframes
        y: [
            { to: 0, ease: 'outBounce', duration: 700, delay: 70 }
        ],
        ease: 'inOutCirc',
        loopDelay: 1000,
        // loop: true
        })
    }



    // let clicked = $state(false);
    let mobileNavClicked = $state(false);
    let mobileNavOpen = $state(false)
    function onMenuClick(item: Element) {
        mobileNavClicked = !mobileNavClicked;
        console.log("clicked: " + mobileNavClicked);
        animate(item,{skew: mobileNavClicked ? -25 : 0, duration:30});
        animate('.logo', {y: mobileNavClicked ? '-2em' : '0', ease:quartOut, onComplete:()=>{mobileNavOpen = mobileNavOpen ?  false : true}, duration: 100})
        console.log("open: " + mobileNavOpen);

    }
</script>