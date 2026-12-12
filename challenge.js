
const DRAW_DATE = new Date("2026-12-13T18:00:00Z");

const RESULTS_URL =
  "https://app.randompicker.com/record/924275x88454";

const countdownPanel = document.getElementById("countdown-panel");
const finishedPanel = document.getElementById("countdown-finished");
const resultsPanel = document.getElementById("results");
const claimSection = document.getElementById("claim-section");
const statusMessage = document.getElementById("status-message");

const resultsLink = document.getElementById("results-link");
const claimForm = document.getElementById("claim-form");

resultsLink.href = RESULTS_URL;

function updateCountdown() {
  const remaining = DRAW_DATE.getTime() - Date.now();

  if (remaining <= 0) {
    countdownPanel.hidden = true;
    finishedPanel.hidden = false;
    resultsPanel.hidden = false;
    claimSection.hidden = false;

    statusMessage.textContent =
      "The countdown has finished. Check the official results to see the winners.";

    return;
  }

  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

claimForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("claim-name").value.trim();
  const email = document.getElementById("claim-email").value.trim();
  const prize = document.getElementById("claim-prize").value;

  if (!name || !email || !prize) {
    alert("Please complete all fields.");
    return;
  }

  const subject = encodeURIComponent(
    "NICSTEPS Prize Claim - " + name
  );

  const body = encodeURIComponent(
    "Hello NICSTEPS,\n\n" +
    "I would like to claim my prize from the 28 Day Step Challenge.\n\n" +
    "Name / challenge nickname: " + name + "\n" +
    "Email address: " + email + "\n" +
    "Prize won: " + prize + "\n\n" +
    "I have checked the official RandomPicker results.\n\n" +
    "Thank you."
  );

  window.location.href =
    "mailto:nickstepsinfo@gmail.com?subject=" +
    subject + "&body=" + body;
});

updateCountdown();

setInterval(updateCountdown, 1000);
