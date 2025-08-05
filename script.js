
const quizData = [
  {
    question: "What is the full of Html?",
    options: ["Hyper text markup language", "Hyper test mark language", "Hierarchical text markup language", "Hyper text limit"],
    correct: "Hyper text markup language"
  },
  {
    question: "how many tags in HTML?",
    options: ["1", "2", "3", "4"],
    correct: "2"
  },
  {
    question: "How many posistions in css",
    options: ["1", "2", "3", "5"],
    correct: "5"
  },
  {
    question: "what is javascript?",
    options: ["dynamic content", "static content", "full development", "backend"],
    correct: "dynamic content"
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const scoreBox = document.getElementById("score-box");

function loadQuestion() {
  const current = quizData[currentQuestion];
  questionEl.textContent = current.question;
  optionsEl.innerHTML = "";
  feedbackEl.textContent = "";
  nextBtn.style.display = "none";

  current.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.addEventListener("click", () => checkAnswer(btn, current.correct));
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selectedBtn, correctAnswer) {
  const buttons = optionsEl.querySelectorAll("button");

  buttons.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correctAnswer) {
      btn.classList.add("correct");
    } else if (btn === selectedBtn) {
      btn.classList.add("wrong");
    }
  });

  if (selectedBtn.textContent === correctAnswer) {
    feedbackEl.textContent = "Correct!";
    score++;
  } else {
    feedbackEl.textContent = `Wrong! The correct answer was ${correctAnswer}`;
  }

  scoreBox.textContent = `Score: ${score}`;
  nextBtn.style.display = "inline-block";
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    endQuiz();
  }
});

function endQuiz() {
  questionEl.textContent = "Quiz Completed!";
  optionsEl.innerHTML = "";
  feedbackEl.textContent = `Your final score is ${score}/${quizData.length}`;
  nextBtn.style.display = "none";
}

loadQuestion();

