const streakCountEl = document.getElementById("streak-count");
const lastDateEl = document.getElementById("last-date");
const studyBtn = document.getElementById("study-btn");
const quoteEl = document.getElementById("quote");
let streak = localStorage.getItem("streak") ? parseInt(localStorage.getItem("streak")) : 0;
let lastDate = localStorage.getItem("lastDate") || null;

streakCountEl.textContent = streak;
lastDateEl.textContent = lastDate ? `Last Study Date: ${lastDate}` : "Last Study Date: None";
const quotes = [
  "Stay consistent, success will follow!",
  "One step at a time, keep moving forward.",
  "Small progress each day leads to big results.",
  "Don’t break the streak – your future self will thank you.",
  "Discipline beats motivation, but motivation helps too!",
  "Focus on progress, not perfection.",
  "Your only limit is your mind.",
  "Keep showing up, that’s what matters most!"
];

function updateQuote() {
  let randomIndex = Math.floor(Math.random() * quotes.length);
  quoteEl.textContent = `"${quotes[randomIndex]}"`;
}

function updateStreak() {
  let today = new Date().toDateString();

  if (lastDate === today) {
    alert("You already marked today!");
    return;
  }

  let yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  if (lastDate === yesterday.toDateString()) {
    streak += 1;
  } else {
    streak = 1; 
  }

  lastDate = today;

  
  streakCountEl.textContent = streak;
  lastDateEl.textContent = `Last Study Date: ${lastDate}`;
  
  
  updateQuote();

  
  localStorage.setItem("streak", streak);
  localStorage.setItem("lastDate", lastDate);
}

studyBtn.addEventListener("click", updateStreak);
