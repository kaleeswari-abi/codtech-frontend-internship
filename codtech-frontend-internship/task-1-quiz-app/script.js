const quizData = [
  {
    question: "HTML stands for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language"],
    answer: 0
  },
  {
    question: "CSS is used for?",
    options: ["Styling", "Programming"],
    answer: 0
  }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");

function loadQuiz() {
  questionEl.innerText = quizData[current].question;
  optionsEl.innerHTML = "";

  quizData[current].options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(index);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected) {
  if (selected === quizData[current].answer) score++;
  nextBtn.disabled = false;
}

nextBtn.onclick = () => {
  current++;
  nextBtn.disabled = true;

  if (current < quizData.length) {
    loadQuiz();
  } else {
    questionEl.innerText = "Quiz Completed!";
    optionsEl.innerHTML = "";
    resultEl.innerText = `Your Score: ${score}/${quizData.length}`;
    nextBtn.style.display = "none";
  }
};

loadQuiz();
