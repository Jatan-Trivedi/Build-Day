const secondsInput = document.getElementById("seconds");
const startBtn = document.getElementById("start");
const display = document.getElementById("display");

let timer;

function format(t) {
    const m = String(Math.floor(t / 60)).padStart(2, "0");
    const s = String(t % 60).padStart(2, "0");
    return `${m}:${s}`;
}

async function beepAndNotify() {
    if (Notification.permission === "granted") {
        new Notification("Timer finished!");
    }

    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.frequency.value = 900;
    gain.gain.value = 0.2;

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    setTimeout(() => { osc.stop(); ctx.close(); }, 300);
}

startBtn.onclick = async () => {
    const sec = Number(secondsInput.value);
    if (!sec || sec <= 0) return alert("Enter valid seconds");

    if (Notification.permission !== "granted") {
        await Notification.requestPermission();
    }

    clearInterval(timer);

    const end = Date.now() + sec * 1000;

    timer = setInterval(() => {
        const left = Math.max(0, Math.round((end - Date.now()) / 1000));
        display.textContent = format(left);

        if (left === 0) {
            clearInterval(timer);
            beepAndNotify();
        }
    }, 200);
};
