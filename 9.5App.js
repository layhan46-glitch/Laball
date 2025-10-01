document.addEventListener("DOMContentLoaded", () => {
  const date = new Date();
  if (document.getElementById("todayDate")) {
    document.getElementById("todayDate").innerText = date.toLocaleDateString();
  }
});

function openPage(page) {
  playClickSound();
  window.location.href = page;
}

function playClickSound() {
  const audio = new Audio("assets/sounds/click.mp3");
  audio.play();
}

/* ---------- Matches ---------- */
function saveMatch(teamA, teamB, date) {
  let matches = JSON.parse(localStorage.getItem("matches")) || [];
  matches.push({ teamA, teamB, date, goalsA: null, goalsB: null });
  localStorage.setItem("matches", JSON.stringify(matches));
}

function getMatches() {
  return JSON.parse(localStorage.getItem("matches")) || [];
}

/* ---------- Bets ---------- */
function saveBet(matchIndex, customer, team, amount) {
  let bets = JSON.parse(localStorage.getItem("bets")) || [];
  bets.push({ matchIndex, customer, team, amount });
  localStorage.setItem("bets", JSON.stringify(bets));
}

function getBets() {
  return JSON.parse(localStorage.getItem("bets")) || [];
}

/* ---------- Teams ---------- */
function saveTeam(name) {
  let teams = JSON.parse(localStorage.getItem("teams")) || [];
  teams.push(name);
  localStorage.setItem("teams", JSON.stringify(teams));
}

function getTeams() {
  return JSON.parse(localStorage.getItem("teams")) || [];
}

/* ---------- Customers ---------- */
function saveCustomer(name) {
  let customers = JSON.parse(localStorage.getItem("customers")) || [];
  customers.push(name);
  localStorage.setItem("customers", JSON.stringify(customers));
}

function getCustomers() {
  return JSON.parse(localStorage.getItem("customers")) || [];
}