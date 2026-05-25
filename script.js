let time = 10;
let saved = 0;
let lost = 0;

let currentCondition = "";
let diagnosed = false;
let patientResolved = false;
let quantumProbabilities = {};
let currentUrgency = "";

let shiftCountdown = 4;
let shiftInterval = null;

let patientStability = 100;
let stabilityInterval = null;

const possibleSymptoms = [
  "Fever and fatigue",
  "Chest pain",
  "Shortness of breath",
  "Dizziness",
  "Headache and nausea"
];

const possibleUrgencies = ["Low", "Medium", "High"];

const timeDisplay = document.getElementById("time");
const savedDisplay = document.getElementById("saved");
const lostDisplay = document.getElementById("lost");
const conditionDisplay = document.getElementById("condition");
const symptomsDisplay = document.getElementById("symptoms");
const urgencyDisplay = document.getElementById("urgency");
const messageDisplay = document.getElementById("message");

const stableProbDisplay = document.getElementById("stableProb");
const infectionProbDisplay = document.getElementById("infectionProb");
const criticalProbDisplay = document.getElementById("criticalProb");
const shiftTimerDisplay = document.getElementById("shiftTimer");

const patientStabilityText = document.getElementById("patientStabilityText");
const patientStabilityFill = document.getElementById("patientStabilityFill");

const diagnoseBtn = document.getElementById("diagnoseBtn");
const treatBtn = document.getElementById("treatBtn");
const stabilizeBtn = document.getElementById("stabilizeBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

const patientBox = document.querySelector(".patient-box");

function randomChoice(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function updateStats() {
  timeDisplay.textContent = time;
  savedDisplay.textContent = saved;
  lostDisplay.textContent = lost;
}

function gameOver() {
  return time <= 0;
}

function showGameOverMessage() {
  stopStateShifts();
  stopStabilityDrain();
  restartBtn.classList.remove("hidden");

  if (saved >= 5) {
    messageDisplay.textContent = "Game over! You win: enough patients were helped.";
  } else {
    messageDisplay.textContent = "Game over! You lose: not enough patients were helped.";
  }
}

function generateQuantumProbabilities() {
  const stable = Math.floor(Math.random() * 41) + 30;
  const infection = Math.floor(Math.random() * (100 - stable));
  const critical = 100 - stable - infection;

  return {
    Stable: stable,
    Infection: infection,
    Critical: critical
  };
}

function collapseCondition(probabilities) {
  const randomNumber = Math.random() * 100;

  if (randomNumber < probabilities.Stable) {
    return "Stable";
  } else if (randomNumber < probabilities.Stable + probabilities.Infection) {
    return "Infection";
  } else {
    return "Critical";
  }
}

function updateProbabilityDisplay() {
  stableProbDisplay.textContent = quantumProbabilities.Stable + "%";
  infectionProbDisplay.textContent = quantumProbabilities.Infection + "%";
  criticalProbDisplay.textContent = quantumProbabilities.Critical + "%";
}

function updateStabilityDisplay() {
  patientStabilityText.textContent = patientStability + "%";
  patientStabilityFill.style.width = patientStability + "%";

  if (patientStability > 60) {
    patientStabilityFill.style.background = "#8cff98";
  } else if (patientStability > 30) {
    patientStabilityFill.style.background = "#ffe680";
  } else {
    patientStabilityFill.style.background = "#ff8a8a";
  }
}

function updateUrgencyStyle() {
  patientBox.classList.remove("medium-urgency", "high-urgency");

  if (currentUrgency === "Medium") {
    patientBox.classList.add("medium-urgency");
  }

  if (currentUrgency === "High") {
    patientBox.classList.add("high-urgency");
  }
}

function increaseUrgency() {
  if (currentUrgency === "Low") {
    currentUrgency = "Medium";
  } else if (currentUrgency === "Medium") {
    currentUrgency = "High";
  }

  urgencyDisplay.textContent = currentUrgency;
  updateUrgencyStyle();
}

function getStabilityDrainAmount() {
  if (currentUrgency === "Low") {
    return 4;
  }

  if (currentUrgency === "Medium") {
    return 7;
  }

  return 10;
}

function startStabilityDrain() {
  stopStabilityDrain();

  stabilityInterval = setInterval(() => {
    if (diagnosed || patientResolved || gameOver()) {
      stopStabilityDrain();
      return;
    }

    patientStability -= getStabilityDrainAmount();

    if (patientStability < 0) {
      patientStability = 0;
    }

    updateStabilityDisplay();

    if (patientStability <= 0) {
      patientResolved = true;
      lost += 1;
      time -= 1;

      stopStateShifts();
      stopStabilityDrain();

      messageDisplay.textContent =
        "The patient became too unstable before treatment. Patient lost. Time -1.";

      updateStats();

      if (gameOver()) {
        showGameOverMessage();
      }
    }
  }, 1000);
}

function stopStabilityDrain() {
  if (stabilityInterval !== null) {
    clearInterval(stabilityInterval);
    stabilityInterval = null;
  }
}

function shiftQuantumState() {
  if (diagnosed || patientResolved || gameOver()) {
    return;
  }

  quantumProbabilities = generateQuantumProbabilities();

  updateProbabilityDisplay();

  if (Math.random() < 0.45) {
    increaseUrgency();
  }

  messageDisplay.textContent =
    "Quantum state shifted. The probabilities changed, but the final condition is still unknown.";
}

function startStateShifts() {
  stopStateShifts();

  shiftCountdown = 4;
  shiftTimerDisplay.textContent = shiftCountdown;

  shiftInterval = setInterval(() => {
    if (diagnosed || patientResolved || gameOver()) {
      stopStateShifts();
      return;
    }

    shiftCountdown -= 1;
    shiftTimerDisplay.textContent = shiftCountdown;

    if (shiftCountdown <= 0) {
      shiftQuantumState();
      shiftCountdown = 4;
      shiftTimerDisplay.textContent = shiftCountdown;
    }
  }, 1000);
}

function stopStateShifts() {
  if (shiftInterval !== null) {
    clearInterval(shiftInterval);
    shiftInterval = null;
  }
}

function newPatient() {
  if (gameOver()) {
    showGameOverMessage();
    return;
  }

  restartBtn.classList.add("hidden");

  quantumProbabilities = generateQuantumProbabilities();
  currentCondition = "";
  currentUrgency = randomChoice(possibleUrgencies);
  patientStability = 100;

  diagnosed = false;
  patientResolved = false;

  conditionDisplay.textContent = "Unknown";
  symptomsDisplay.textContent = randomChoice(possibleSymptoms);
  urgencyDisplay.textContent = currentUrgency;

  updateProbabilityDisplay();
  updateUrgencyStyle();
  updateStabilityDisplay();

  messageDisplay.textContent =
    "Choose quickly. The patient's quantum state and stability may change over time.";

  startStateShifts();
  startStabilityDrain();
}

function diagnose() {
  if (gameOver()) {
    showGameOverMessage();
    return;
  }

  if (patientResolved) {
    messageDisplay.textContent = "This patient has already been handled. Click Next Patient.";
    return;
  }

  if (diagnosed) {
    messageDisplay.textContent = "Patient already diagnosed.";
    return;
  }

  stopStateShifts();

  time -= 1;
  diagnosed = true;

  currentCondition = collapseCondition(quantumProbabilities);
  conditionDisplay.textContent = currentCondition;

  messageDisplay.textContent =
    `Measurement complete: the current probability state collapsed to ${currentCondition}. Time -1.`;

  updateStats();

  if (gameOver()) {
    showGameOverMessage();
  }
}

function treat() {
  if (gameOver()) {
    showGameOverMessage();
    return;
  }

  if (patientResolved) {
    messageDisplay.textContent = "This patient has already been handled. Click Next Patient.";
    return;
  }

  stopStateShifts();
  stopStabilityDrain();

  patientResolved = true;
  time -= 1;

  if (diagnosed) {
    saved += 1;
    messageDisplay.textContent =
      `Correct treatment after diagnosis. Patient saved. Urgency was ${currentUrgency}. Time -1.`;
  } else {
    currentCondition = collapseCondition(quantumProbabilities);
    conditionDisplay.textContent = currentCondition;

    let successChance = 0;

    if (currentCondition === "Stable") {
      successChance = 0.85;
    } else if (currentCondition === "Infection") {
      successChance = 0.45;
    } else {
      successChance = 0.2;
    }

    if (currentUrgency === "Medium") {
      successChance -= 0.15;
    }

    if (currentUrgency === "High") {
      successChance -= 0.30;
    }

    if (patientStability < 50) {
      successChance -= 0.15;
    }

    if (patientStability < 25) {
      successChance -= 0.20;
    }

    if (successChance < 0.1) {
      successChance = 0.1;
    }

    if (Math.random() < successChance) {
      saved += 1;
      messageDisplay.textContent =
        `Treatment forced a collapse to ${currentCondition}. Treatment succeeded with ${Math.round(successChance * 100)}% chance. Time -1.`;
    } else {
      lost += 1;
      messageDisplay.textContent =
        `Treatment forced a collapse to ${currentCondition}. Treatment failed with ${Math.round(successChance * 100)}% chance. Time -1.`;
    }
  }

  updateStats();

  if (gameOver()) {
    showGameOverMessage();
  }
}

function stabilize() {
  if (gameOver()) {
    showGameOverMessage();
    return;
  }

  if (patientResolved) {
    messageDisplay.textContent = "This patient has already been handled. Click Next Patient.";
    return;
  }

  stopStateShifts();
  stopStabilityDrain();

  patientResolved = true;
  time -= 1;

  currentCondition = collapseCondition(quantumProbabilities);
  conditionDisplay.textContent = currentCondition;

  if (currentCondition === "Critical" || currentUrgency === "High") {
    lost += 1;
    messageDisplay.textContent =
      `Stabilization collapsed the state to ${currentCondition}, but it was not enough for this high-risk patient. Patient lost. Time -1.`;
  } else {
    saved += 1;
    messageDisplay.textContent =
      `Stabilization collapsed the state to ${currentCondition}. Patient stabilized safely. Time -1.`;
  }

  updateStats();

  if (gameOver()) {
    showGameOverMessage();
  }
}

function nextPatient() {
  if (gameOver()) {
    showGameOverMessage();
    return;
  }

  if (!patientResolved) {
    messageDisplay.textContent = "Finish this patient first before moving to the next one.";
    return;
  }

  newPatient();
}

function restartGame() {
  stopStateShifts();
  stopStabilityDrain();

  time = 10;
  saved = 0;
  lost = 0;

  currentCondition = "";
  diagnosed = false;
  patientResolved = false;
  quantumProbabilities = {};
  currentUrgency = "";
  shiftCountdown = 4;
  patientStability = 100;

  conditionDisplay.textContent = "Unknown";
  restartBtn.classList.add("hidden");

  updateStats();
  updateStabilityDisplay();
  newPatient();
}

diagnoseBtn.addEventListener("click", diagnose);
treatBtn.addEventListener("click", treat);
stabilizeBtn.addEventListener("click", stabilize);
nextBtn.addEventListener("click", nextPatient);
restartBtn.addEventListener("click", restartGame);

updateStats();
restartBtn.classList.add("hidden");
newPatient();