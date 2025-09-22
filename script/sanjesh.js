
const time = document.querySelector(".time");
const start = document.querySelector(".my-input");
const check = document.querySelector(".p-con").innerHTML;
const btnstart=document.querySelector(".start");
var timer = [0, 0, 0, 0];
var timeruning = false;
var interval;

function yekragham(t) {
    if (t <= 9) {
        t = "0" + t;
    }
    return t;
}

function run() {
    const contimer = yekragham(timer[0]) + ":" + yekragham(timer[1]) + ":" + yekragham(timer[2]);
    time.innerHTML = contimer;
    timer[3]++;
    timer[0] = Math.floor((timer[3] / 100) / 60);
    timer[1] = Math.floor(timer[3] / 100) - (timer[0] * 60);
    timer[2] = Math.floor(timer[3] - (timer[1] * 100) - (timer[0] * 6000));
}


function sets() {
    var enter = start.value.length;
    if (enter == 0 && timeruning == false) {
        timeruning = true;
        interval=setInterval(run, 10);
    }
}

function spellcheck() {
    const textenter = start.value;
    const textcontain = check.substring(0, textenter.length);

    if (textenter == check) {
        start.style.color="green";
        clearInterval(interval);
    } else {
        if (textenter == textcontain) {
            start.style.color="yellow";
        } else {
            start.style.color="red";
        }
    }

}

function reset(){
    clearInterval(interval);
    interval=null;
    timer = [0, 0, 0, 0];
    timeruning=false;
    start.value="";
    time.innerHTML="00:00:00";
    start.style.color="black";
}

start.addEventListener("keypress", sets);
start.addEventListener("keyup",spellcheck);
btnstart.addEventListener("click",reset);