let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;
let lapCount = 1;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

function updateTime(){

    seconds++;

    if(seconds == 60){
        seconds = 0;
        minutes++;
    }

    if(minutes == 60){
        minutes = 0;
        hours++;
    }

    display.innerHTML =
        String(hours).padStart(2,'0') + ":" +
        String(minutes).padStart(2,'0') + ":" +
        String(seconds).padStart(2,'0');
}

document.getElementById("start").onclick = function(){

    if(timer == null){
        timer = setInterval(updateTime,1000);
    }

};

document.getElementById("stop").onclick = function(){

    clearInterval(timer);
    timer = null;

};

document.getElementById("reset").onclick = function(){

    clearInterval(timer);
    timer = null;

    seconds = 0;
    minutes = 0;
    hours = 0;
    lapCount = 1;

    display.innerHTML = "00:00:00";

    lapList.innerHTML = "";

};

document.getElementById("lap").onclick = function(){

    if(timer != null){

        const lap = document.createElement("li");

        lap.innerHTML =
            "Lap " + lapCount + " : " +
            String(hours).padStart(2,'0') + ":" +
            String(minutes).padStart(2,'0') + ":" +
            String(seconds).padStart(2,'0');

        lapList.appendChild(lap);

        lapCount++;
    }

};