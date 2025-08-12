const progressBars = [
    document.getElementById('progressBar1'),
    document.getElementById('progressBar2'),
    document.getElementById('progressBar3')
];
const startBtn = document.getElementById('startBtn');
let progress = 0;
let interval = null;

function setCircleProgress(bar, value) {
    const percent = Math.min(value, 100);
    const angle = percent * 3.6;
    bar.style.background = `conic-gradient(#4caf50 0% ${angle}deg, #ddd ${angle}deg 360deg)`;
    bar.querySelector('span').textContent = percent + '%';
}

startBtn.addEventListener('click', () => {
    startBtn.disabled = true;
    progress = 0;
    progressBars.forEach(bar => setCircleProgress(bar, 0));
    interval = setInterval(() => {
        if (progress >= 100) {
            clearInterval(interval);
            startBtn.disabled = false;
        } else {
            progress += 1;
            progressBars.forEach(bar => setCircleProgress(bar, progress));
        }
    }, 30);
});