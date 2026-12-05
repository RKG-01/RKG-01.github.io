<script>
    import { onMount } from "svelte";
    import Footer from "../components/Footer.svelte";
    import {animate, svg, stagger} from "animejs";
  import MobileNav from "../components/MobileNav.svelte";
    // import {lenis} from '#lib/index.ts'

    onMount(() => { //As the svelte page mounts do function. onMount() only runs once, unlike $effect().
        const drawable = svg.createDrawable('.squiggly')
        animate(drawable,{
            draw: ['0 0', '0.5 1', '1 2', '0 0'],
            ease: 'linear',
            duration: 120e3,
            // delay: stagger(1000),
            loop: true
        });
    });  
</script>

<title>Rhys.</title>
<!-- <TopBar /> Now included from +layout.svelte https://svelte.dev/tutorial/kit/layouts-->
<section id="landing" class="landing">
    <div class="landingDiv">
        <h1>Hello there, <br>I'm Rhys.</h1>
    </div>
    <div class="squigglyDiv">
        <svg width="100%" height="100%" viewBox="0 0 8000 4500" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xml:space="preserve"><path class="squiggly" d="M5763.625,1371.195c0,0 -71.814,90.902 -68.942,150.216c8.669,179.02 -288.801,1166.899 -727.474,1357.464c-490.038,212.878 -2095.392,-64.281 -2143.811,-230.41c-48.419,-166.129 1728.072,-513.413 1853.295,-766.362c125.223,-252.95 -803.094,-796.416 -1101.959,-751.336c-298.865,45.08 -366.485,854.018 -691.229,1021.816c-324.744,167.798 -1073.393,51.589 -1169.078,-39.069c-271.533,-257.266 858.526,-497.718 1194.123,-536.955c265.028,-30.986 671.193,270.481 731.3,325.579c60.107,55.098 527.605,476.681 771.371,726.291c241.224,247.007 347.292,741.228 691.229,771.371c371.494,32.558 1692.175,-153.606 1537.734,-576.024c-154.441,-422.418 -2385.073,-1554.43 -2464.381,-1958.482c-79.308,-404.052 1723.898,-550.145 1988.535,-465.828c264.637,84.317 -267.142,647.818 -400.712,971.727Z"/></svg>
    </div>
</section>


<section id="section2" class="secondSection">
<div id="sectInfo" class="sectInfo">
    <!-- <h1>Who am I? Why am I? Should I?</h1> -->
    <!-- <p>I'm Rhys... and I like making things that I find interesting (and cool).</p> -->
    <p style="font-size: 1.5rem; width:100vw; text-align: center;">This website is a Work In Progress. See why <a href="/why" style="font-weight: bold; text-decoration: underline;">here</a>.</p>
</div>
</section>


<Footer />


<style>
    .landing{
        display: grid;
        grid-template-columns: 100vh;
        grid-template-rows: 100vw;
        flex-direction: row;
        /* justify-content: center; */
        height: 100vh;
        width: 100vw;

        font-family: 'DT_Nightingale', serif;
        /* font-size: 24px; */
        font-size: 1vw;
    }

    .landingDiv{
        width: 100vw; 
        height: 100vh;
        grid-row: 1;
        grid-column: 1;
        align-items: center;
        justify-content: center;
        display: grid;
        /* position: fixed; */
        /* z-index: 2; */
        font-size: 2.4rem;
    }

    .landingDiv h1{
        padding-left: 0em;
    }

    .squigglyDiv{
        width: 100vw;
        height: 100vh;
        grid-row: 1;
        grid-column: 1; 
    }

    .sectInfo{
        /* padding-left: 1em; */
        width: 100vw;
    }

    .secondSection{
        display: flex;
        flex-direction: column;
        justify-content: start;
        align-items: start; /**Horizontal*/
        height: 50vh;
        width: 100vw;
        font-family: 'Inter', serif;
    }

    .secondSection h1{
        font-family: 'DT_Nightingale', serif;
    }

    .squiggly{
        color: var(--primary-text-color);
        fill-rule:evenodd;
        clip-rule:evenodd;
        stroke-linecap:round;
        stroke-linejoin:round;
        stroke-miterlimit:1.5;
        
        fill:none;
        stroke:var(--primary-text-color);
        stroke-width:1.0rem;

        z-index: -1;
        position:relative;
    }

    section{
        background-color: var(--primary-bg-color);
    }



    @media (width >= 40rem) {

        .landing{
            display: flex;
            flex-direction: row;
            justify-content: center;
            height: 100vh;
            width: 100vw;

            font-family: 'DT_Nightingale', serif;
            /* font-size: 24px; */
            font-size: 1vw;
        }

        .landingDiv h1{
            padding-left: 1em;
        }

        .squiggly{
            z-index: 1;
        }


        .landingDiv{
            width: 50vw; 
            align-items: center;
            display: grid;
            justify-content: start;
        }

        .squigglyDiv{
            width: 50vw;
        }
    }
</style>