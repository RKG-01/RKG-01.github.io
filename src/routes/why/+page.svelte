<section class="main">
    <div id="intro" class="introDiv">
        <h1>Why publish an unfinished site?</h1>
    </div>
    <div id="content" class="contentDiv">
        <p>Rhys-Ree.com has been re-written <em>many</em> times while I learn new libraries and implementations. It's really cool to have a space where I can publish something of my own to the internet. What's less cool was my previous implementation... it was bad... worse than iterations before that... I said "I'll fix it later..." and then months passed... many months...</p>
        <br>
        <p>Recently, I've started to work on this iteration. Experimenting with new libraries like AnimeJS instead of GSAP for animations, and it's my first time using a Web Framework, Svelte, which is awesome btw.</p>
    </div>
</section>

<Footer />

<style>
    .main{
        height: 100vh;
        width: 100vw;
        display: grid;
        grid-template-columns: 1;
        grid-template-rows: 40% 20% 40%;
    }

    .introDiv{
        display: grid;
        align-items: center;
        font-size: 5vw;
        grid-column: 1;
        grid-row: 1;
        padding-left: 1%;
        width: 100vw;
    }

    .contentDiv{
        padding-left: 1%;
        font-size: 1.3rem;
        grid-column: 1;
        grid-row: 2/4;
        font-family: inter;
        width: 100vw;
    }


    @media (width >= 40rem) {
        .main{
            height: 100vh;
            width: 100vw;
            display: grid;
            grid-template-columns: 1;
            grid-template-rows: 40% 20% 40%;
        }

        .introDiv{
            display: grid;
            align-items: center;
            font-size: 3vw;
            grid-column: 1;
            grid-row: 2;
            padding-left: 1%;
        }

        .contentDiv{
            padding-left: 1%;
            font-size: 1.5rem;
            grid-column: 1;
            grid-row: 3;
        }
    }
</style>

<script lang="ts">
  import Footer from "../../components/Footer.svelte";


</script>