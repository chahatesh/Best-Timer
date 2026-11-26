let total = 60;
let remaining = 60;
let interval = null;
let mode = "timer";
let phase = "focus";
let color = "#438aff";
let ending = new Audio("ending.mp3");

function setMode(newMode) {
    mode = newMode;
    phase = "focus";

    document.getElementById("settings").hidden =
        mode !== "timer";

    document.getElementById("pomodoroSettings").hidden =
        mode !== "pomodoro";

    document.getElementById("normalBtn")
        .classList.toggle("active", mode === "timer");

    document.getElementById("pomodoroBtn")
        .classList.toggle("active", mode === "pomodoro");

    reset();
}

function finish() {
    pause();

    if (mode === "pomodoro") {
        if (phase === "focus") {
            phase = "break";
        }
        else {
            phase = "focus";
        }

        reset();
    }

    ending.currentTime = 0;
    ending.play();
}

function update() {
    let min = Math.floor(remaining / 60);
    let sec = remaining % 60;

    document.getElementById("clock").innerText =
        String(min).padStart(2, "0") + ":" +
        String(sec).padStart(2, "0");

    let angle = total > 0 ? remaining / total * 360 : 0;

    document.getElementById("circle").style.background =
        `conic-gradient(${color} ${angle}deg, #222 0deg)`;
}

function start() {
    if (interval !== null || remaining <= 0) return;

    interval = setInterval(function() {
        remaining--;
        update();

        if (remaining <= 0) {
            finish();
        }
    }, 1000);
}

function pause() {
    clearInterval(interval);
    interval = null;
    ending.pause();
    ending.currentTime = 0;
}

function reset() {
    pause();

    ending.pause();
    ending.currentTime = 0;

    if (mode === "timer") {
        let min = Number(document.getElementById("minutes").value);
        let sec = Number(document.getElementById("seconds").value);

        total = Math.max(0, min * 60 + sec);
        color = "#438aff";

        document.getElementById("phase").innerText = "";
    }
    else {
        if (phase === "focus") {
            total = Number(document.getElementById("focusTime").value) * 60;
            color = "#ff7957";
        }
        else {
            total = Number(document.getElementById("breakTime").value) * 60;
            color = "#52d69a";
        }

        total = Math.max(60, total);

        document.getElementById("phase").innerText =
            phase.toUpperCase();
    }

    remaining = total;
    update();
}


for (let i=0; i < 150; i++) {
    let star = document.createElement("div")
    star.className = "star";

    let size = Math.random() * 2 +1;

    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.opacity = Math.random();

    document.body.appendChild(star);
}

document.getElementById("minutes").oninput = reset;
document.getElementById("seconds").oninput = reset;
document.getElementById("focusTime").oninput = reset;
document.getElementById("breakTime").oninput = reset;

reset();