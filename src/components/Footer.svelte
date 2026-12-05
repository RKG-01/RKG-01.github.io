<footer>
    <div class="spaced">
        <!-- <img src="{clocktest}" alt="clock" style="width:9em; z-index:-1"> -->
        <div style="grid-row: 2; grid-column: 1/7; align-content: end; background-color: rgb(137, 26, 87);">
            <p>Made with <em style="font-style: normal; font-size: 24px; font-weight: bold;">♥</em> from Trinidad and the United Kingdom. Written by a human being.</p>
        </div>
        <div style="grid-column: 7/13; grid-row: 2; align-content: end; justify-content: center; display: grid; background-color: rgb(154, 159, 103);">
            <p>©<em style="font-style: normal; font-size: 24px; font-weight: bold;">RHYS_REE</em>2026</p>
        </div>
        <div style="grid-column: 13/19; grid-row: 1; align-content: center; justify-content: end; display: grid; background-color: rgb(105, 78, 67);" >
            <button onclick={(e)=>{$lenis?.scrollTo('top', {offset: 0, duration: 1, easing: quartInOut, lerp: 0.1})}}>Return to Top</button>
        </div>
        <div class="links">
            <a style="padding-right:1em;" href="https://www.youtube.com/@Rhys_Ree" target="_blank">YouTube</a>
            <a style="padding-right:1em;" href="https://x.com/REEE_Rhys" target="_blank">Twitter</a>
            <a style="padding-right:1em;" href="https://www.instagram.com/rhys_ree/" target="_blank">Instagram</a>
            <a href="/webtech">Technologies</a>
        </div>
        <div style="grid-column: 1/7;">
            <p>It is currently <em style="font-size: 1.5em; font-weight: bold; font-style: normal;">{time.hour.toString().padStart(2, "0")}:{time.minute.toString().padStart(2, "0")}:{time.second.toString().padStart(2, "0")}</em> where I am.</p>
        </div>
    </div>
</footer>

<style>
    .spaced{
        display: grid;
        /* grid-template-columns: 100%; */
        /* grid-template-rows: 30% 30% 30%; */
        grid-template-columns: repeat(18, 5.55555555555556%);
        grid-template-rows: repeat(2, 50%);
        /* padding-bottom: 2vh; padding-top: 0.5vh;  vw on purpose */
        height: 100%;
        /* background-color: black; */
    }

    button{
        background-color: transparent;
        font-family: 'Inter';
        font-size: 2em;
        color: var(--primary-text-color);
        border-color: transparent;
        font-weight: bold;
    }

    .links{
        grid-column: 13/19;
        grid-row: 2;
        display: grid;
        align-items: center;
        justify-content: center;
    }

    
    footer{
        height: 30vh;
        padding-left: 0.5vw;
        padding-right: 0.5vw;
        padding-bottom: 1vh;
        font-size: 1rem;
        background-color: var(--primary-bg-color);
    }

    @media (width >= 40rem) {
        .links{
            display: flex;
            align-items: end; 
            justify-content: end;
        }
    }   


</style>


<script>
    import clocktest from "../lib/assets/svg/clocktest.svg"
    import {createTimer} from "animejs";
    import {lenis} from '#lib/lenis.ts'
    import {quartInOut} from "svelte/easing";

    let {isColourful = true} = $props()

    const timer = createTimer({
        duration: 1000, //ms
        loop: true,
        frameRate: 30,
        onLoop: updateClock //every thousand ms, update.
    })

    let timeStr = $state();
    let time = $state({
        hour: 0,
        minute: 0,
        second: 0
    });

    function updateClock() { //run every second
        if (time.second < 59){
            time.second ++;
        }
        else{
            if (time.minute < 59){
                time.minute ++;
                time.second = 0;
            }
            else{
                time.minute = 0;
                time.hour ++;
            }

        };
    };

    // get initial time on website load via HTTPS GET.
    function getCurrentLocalTime() {
    fetch('https://time.now/developer/api/timezone/Europe/London')
        .then(response => {
        if (!response.ok) throw new Error('Network response was not ok');
            return response.json();
        })
        .then(data => {
            timeStr = data.datetime.slice(11, 19);
            time.hour = parseInt(timeStr.substr(0, 2));
            time.minute = parseInt(timeStr.substr(3, 2));
            time.second = parseInt(timeStr.substr(6, 2));
        })
        .catch(error => console.error('Error:', error));        
    }

    getCurrentLocalTime()

</script>