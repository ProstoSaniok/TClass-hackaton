const timer = document.querySelector("#timer");
let startTime = 0;
let timerId;

export function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const remainder = String(totalSeconds % 60).padStart(2, "0");
  return minutes + ":" + remainder;
}

function updateTimer() {
  const seconds = Math.floor((Date.now() - startTime) / 1000);
  timer.textContent = formatTime(seconds);
  return seconds;
}

export function startTimer() {
  startTime = Date.now();
  updateTimer();
  timerId = setInterval(updateTimer, 1000);
}

export function stopTimer() {
  clearInterval(timerId);
  return updateTimer();
}
