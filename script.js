// Banco de Perguntas
const questions = [
  {
    question: "Quem foi engolido por um grande peixe após tentar fugir da ordem de Deus?",
    options: ["Moisés", "Jonas", "Elias", "Daniel"],
    answer: 1,
    difficulty: "Fácil",
    reference: "Jonas 1:17"
  },
  {
    question: "Qual foi o primeiro milagre de Jesus registrado nos Evangelhos?",
    options: ["Multiplicação dos pães", "Caminhar sobre as águas", "Transformar água em vinho", "Cura do cego de nascença"],
    answer: 2,
    difficulty: "Fácil",
    reference: "João 2:1-11"
  },
  {
    question: "Em qual cidade os seguidores de Cristo foram chamados de 'cristãos' pela primeira vez?",
    options: ["Jerusalém", "Antioquia", "Roma", "Éfeso"],
    answer: 1,
    difficulty: "Médio",
    reference: "Atos 11:26"
  },
  {
    question: "Qual era o nome do Rei de Israel famoso por sua imensa sabedoria?",
    options: ["Davi", "Saul", "Salomão", "Ezequias"],
    answer: 2,
    difficulty: "Fácil",
    reference: "1 Reis 3:12"
  },
  {
    question: "Quantos dias e noites choveu durante o Dilúvio na época de Noé?",
    options: ["7 dias e 7 noites", "12 dias e 12 noites", "40 dias e 40 noites", "100 dias e 100 noites"],
    answer: 2,
    difficulty: "Médio",
    reference: "Gênesis 7:12"
  }
];

// Estado da Aplicação
let currentQuestionIndex = 0;
let score = 0;
let timerSeconds = 15;
let timerInterval = null;
let helpUsed = false;

// Elementos do DOM
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const questionNumber = document.getElementById("question-number");
const difficultyBadge = document.getElementById("difficulty-badge");
const timeLeftDisplay = document.getElementById("time-left");
const progressBar = document.getElementById("progress-bar");
const nextBtn = document.getElementById("next-btn");
const helpBtn = document.getElementById("help-btn");
const resultScreen = document.getElementById("result-screen");
const finalScore = document.getElementById("final-score");
const totalQuestions = document.getElementById("total-questions");
const performanceMessage = document.getElementById("performance-message");
const restartBtn = document.getElementById("restart-btn");

// Iniciar o Quiz
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  helpUsed = false;
  helpBtn.disabled = false;
  resultScreen.classList.add("hidden");
  loadQuestion();
}

// Carregar Pergunta
function loadQuestion() {
  resetState();
  const currentQ = questions[currentQuestionIndex];

  questionNumber.textContent = `Pergunta ${currentQuestionIndex + 1}/${questions.length}`;
  difficultyBadge.textContent = `${currentQ.difficulty} (${currentQ.reference})`;
  questionText.textContent = currentQ.question;

  const progressPercent = (currentQuestionIndex / questions.length) * 100;
  progressBar.style.width = `${progressPercent}%`;

  currentQ.options.forEach((optionText, index) => {
    const button = document.createElement("button");
    button.textContent = optionText;
    button.classList.add("option-btn");
    button.addEventListener("click", () => selectOption(index));
    optionsContainer.appendChild(button);
  });

  startTimer();
}

// Resetar estado entre perguntas
function resetState() {
  clearInterval(timerInterval);
  timerSeconds = 15;
  timeLeftDisplay.textContent = timerSeconds;
  nextBtn.disabled = true;
  optionsContainer.innerHTML = "";
}

// Cronômetro
function startTimer() {
  timerInterval = setInterval(() => {
    timerSeconds--;
    timeLeftDisplay.textContent = timerSeconds;

    if (timerSeconds <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}

// Tratar tempo esgotado
function handleTimeout() {
  disableAllOptions();
  const currentQ = questions[currentQuestionIndex];
  const buttons = optionsContainer.querySelectorAll(".option-btn");
  buttons[currentQ.answer].classList.add("correct");
  nextBtn.disabled = false;
}

// Seleção de Opção
function selectOption(selectedIndex) {
  clearInterval(timerInterval);
  const currentQ = questions[currentQuestionIndex];
  const buttons = optionsContainer.querySelectorAll(".option-btn");

  disableAllOptions();

  if (selectedIndex === currentQ.answer) {
    buttons[selectedIndex].classList.add("correct");
    score++;
  } else {
    buttons[selectedIndex].classList.add("incorrect");
    buttons[currentQ.answer].classList.add("correct");
  }

  nextBtn.disabled = false;
}

function disableAllOptions() {
  const buttons = optionsContainer.querySelectorAll(".option-btn");
  buttons.forEach(button => button.disabled = true);
}

// Dica: Eliminar 2 Alternativas Incorretas
helpBtn.addEventListener("click", () => {
  if (helpUsed) return;

  const currentQ = questions[currentQuestionIndex];
  const buttons = Array.from(optionsContainer.querySelectorAll(".option-btn"));

  let removedCount = 0;
  buttons.forEach((button, index) => {
    if (index !== currentQ.answer && removedCount < 2) {
      button.classList.add("dimmed");
      button.disabled = true;
      removedCount++;
    }
  });

  helpUsed = true;
  helpBtn.disabled = true;
});

// Avançar Pergunta
nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

// Exibir Resultados
function showResults() {
  progressBar.style.width = "100%";
  resultScreen.classList.remove("hidden");
  finalScore.textContent = score;
  totalQuestions.textContent = questions.length;

  const percentage = (score / questions.length) * 100;
  if (percentage === 100) {
    performanceMessage.textContent = "Excelente! Conhecimento bíblico exemplar!";
  } else if (percentage >= 60) {
    performanceMessage.textContent = "Muito bem! Bom conhecimento das Escrituras.";
  } else {
    performanceMessage.textContent = "Continue praticando e estudando a Bíblia!";
  }
}

// Reiniciar Quiz
restartBtn.addEventListener("click", startQuiz);

// Inicializar
startQuiz();