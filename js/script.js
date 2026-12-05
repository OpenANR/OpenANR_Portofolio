const startTime = new Date("2026-12-06T00:00:00+07:00").getTime();
const timer = document.getElementById("timer");

function updateTimer() {
	const elapsed = Math.max(0, Math.floor((Date.now() - startTime) / 1000));
	timer.textContent = elapsed;
}

updateTimer();
setInterval(updateTimer, 1000);
document.addEventListener("visibilitychange", () => {
	if (!document.hidden) updateTimer();
});