<title>Rhys - Tech</title>
<section class="intro">
    <div class="headingDiv">
        <div style="display:grid; grid-template-columns: 50% 50%; grid-template-rows: repeat(3, 30%); height:100vh; width:100vw">
            <h1 class="headingText">
                TECHNOLOGIES
            </h1>
            <div id="texts" style="grid-column: 1; grid-row: 3; width: 50%; padding-left: 2rem;">
                <p style="font-size: 1.2rem;">This website is built on top of decades of humanity's ingenuity, perseverance and creativity.</p>
            </div>
            <div class="text2">
                <p style="text-align: end; font-size: 1.2rem;">Below is a list of some technologies used to create this.</p>
            </div>
        </div>
    </div>



    <!-- <div style="position:fixed; z-index: 2;">
        <p>REEEE</p>
    </div> -->
</section>

<section class="section2">
    <div>
        <div style="padding-left: 1em;">
            <h2>Svelte</h2>  
            <p>Web Framework for normal people.</p>
        </div>
        <div style="padding-left: 1em;">
            <h2>AnimeJs</h2>  
            <p>Modern web animation library.</p>
        </div>
        <div style="padding-left: 1em;">
            <h2>Lenis</h2>  
            <p>Get Smooth, or Die trying.</p>
        </div>
        <div style="padding-left: 1em;">
            <h2>Font Designers</h2>
            <ul>
                <li>Death of Typography <em style="font-size: 1rem; text-decoration: none;">a young Singaporean type collective</em></li>
                <li>Dirtyline Studio <em style="font-size: 1rem; text-decoration: none;">type and graphic design studio</em></li>
                <li>Phase (Elias Hanzer) <em style="font-size: 1rem; text-decoration: none;">typeface designer</em></li>
            </ul>
        </div>
        <div style="align-items: center; justify-content: center; display:grid">
            <p style="font-size: 1rem;" class="endnote">This website was written by Rhys. Using HTML, CSS and JS. No website builders or AI generated code here. This website is a Work In Progress. (I have school)</p>
            
        </div>
    </div>


</section>

<Footer --primary-bg-color="black" isColourful></Footer>

<style>
    section{
        background-color: black;
    }

    .endnote{
        width: 80vw;
        text-align: center;
        font-size: 1rem;
    }

    li em{
        font-style: italic;
    }

    .text2{
        grid-column: 2;
        grid-row: 1;
        padding-right: 2rem;
        display:grid;
        align-items: center;
    }
    
    .intro{
        display: flex;
        height: 100vh;
        width: 100vw;
    }

    .intro h1{
        font-family: Centrion;
        font-size: 12vw;
    }

    .headingDiv{
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }

    .headingText{
        display: grid;
        grid-row: 2/2;
        grid-column: 1/3;
        align-items: center;
    }

    .section2{
        height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-items: start;
        font-family: Centrion;
        font-size: 2rem;
    }

    .section2 div{
        padding-bottom: 2em;
    }

    .section2 li{
        font-family: Inter;
        font-size: 0.5em;
        text-align: center;
    }

    .section2 p{
        font-family: Inter;
        font-size: 0.5em;
    }

    .section2 em{
        font-style: italic;
    }



    @media (width >= 40rem) {
        .section2{
            font-size: 3.5rem;
        }

        .text2{
            grid-column: 2;
            grid-row: 3;
            padding-right: 2rem;
            display:grid;
            align-items: center;
        }

        .endnote{
            width: 30vw;
        }

    .section2 li{
        text-align: right;
    }
        /* li em{
            
        } */
    }
</style>

<script lang="ts">
    import { animate, splitText, stagger, onScroll, utils } from "animejs";
    import { onMount } from "svelte";
    import Footer from "../../components/Footer.svelte";

    onMount(()=>{
        const {chars} = splitText('h1', {
            chars: { wrap: 'clip' }, 
        })

        animate(chars, {
            y: [
                { from: '200%' },
            ],
            duration: 700,
            delay: stagger(70)
        })
    })

</script>