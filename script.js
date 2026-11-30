const weddingTime = Date.parse(document.querySelector(".hero-date time").dateTime);
const countdownUnits = [
  { element: document.getElementById("days"), seconds: 86400 },
  { element: document.getElementById("hours"), seconds: 3600 },
  { element: document.getElementById("minutes"), seconds: 60 },
  { element: document.getElementById("seconds"), seconds: 1 },
];

function updateCountdown() {
  const remainingSeconds = Math.max(0, Math.ceil((weddingTime - Date.now()) / 1000));
  let remainder = remainingSeconds;

  for (const { element, seconds } of countdownUnits) {
    const value = String(Math.floor(remainder / seconds)).padStart(2, "0");
    if (element.textContent !== value) element.textContent = value;
    remainder %= seconds;
  }

  if (remainingSeconds === 0) {
    document.getElementById("countdown-message").hidden = false;
    return;
  }

  window.setTimeout(updateCountdown, 1000 - (Date.now() % 1000));
}

updateCountdown();
