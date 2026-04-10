let time = 10;
let saved = 0;
let lost = 0;

let currentCondition = "";
let diagnosed = false;
let patientResolved = false;

const possibleConditions = ["Mild", "Serious"];
const possibleSymptoms = [
  "Fever and fatigue",
  "Chest pain",
  "Shortness of breath",
  "Dizziness",
  "Headache and nausea"
];

const timeDisplay = document.getElementById("time");
const savedDisplay = document.getElementById("saved");
const lostDisplay = document.getElementById("lost");
const conditionDisplay = document.getElementById("condition");
const symptomsDisplay = document.getElementById("symptoms");
const messageDisplay = document.getElementById("message");

const diagnoseBtn = document.getElementById("diagnoseBtn");
const treatBtn = document.getElementById("treatBtn");
const stabilizeBtn = document.getElementById("stabilizeBtn");
const nextBtn = document.getElementById("nextBtn");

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
  if (saved >= 5) {
    messageDisplay.textContent = "Game over! You win: enough patients were helped.";
  } else {
    messageDisplay.textContent = "Game over! You lose: not enough patients were helped.";
  }
}

function newPatient() {
  if (gameOver()) {
    showGameOverMessage();
    return;
  }

  currentCondition = randomChoice(possibleConditions);
  diagnosed = false;
  patientResolved = false;

  conditionDisplay.textContent = "Unknown";
  symptomsDisplay.textContent = randomChoice(possibleSymptoms);
  messageDisplay.textContent = "Choose an action.";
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

  time -= 1;
  diagnosed = true;

  conditionDisplay.textContent = currentCondition;
  messageDisplay.textContent = `Diagnosis complete. Patient condition is ${currentCondition}. Time -1.`;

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

  patientResolved = true;
  time -= 1;

  if (diagnosed) {
    saved += 1;
    messageDisplay.textContent = "Correct treatment after diagnosis. Patient saved. Time -1.";
  } else {
    if (Math.random() < 0.5) {
      saved += 1;
      messageDisplay.textContent = "Treatment succeeded without diagnosis. Lucky save. Time -1.";
    } else {
      lost += 1;
      messageDisplay.textContent = "Treatment failed because the condition was unknown. Time -1.";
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

  patientResolved = true;
  time -= 1;
  saved += 1;

  messageDisplay.textContent = "Patient stabilized safely, but not fully treated. Time -1.";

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

diagnoseBtn.addEventListener("click", diagnose);
treatBtn.addEventListener("click", treat);
stabilizeBtn.addEventListener("click", stabilize);
nextBtn.addEventListener("click", nextPatient);

updateStats();
newPatient();