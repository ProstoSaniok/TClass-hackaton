const startScreen = document.querySelector("#start-screen");
const gameScreen = document.querySelector("#game-screen");
const resultScreen = document.querySelector("#result-screen");
const recordsSection = document.querySelector("#records");
const answers = document.querySelector("#answers");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-button");
const backButton = document.querySelector("#back-button");

let topic = "";
let questionIndex = 0;
let score = 0;
let seconds = 0;

function showScreen(screen) {
  startScreen.hidden = screen !== startScreen;
  gameScreen.hidden = screen !== gameScreen;
  resultScreen.hidden = screen !== resultScreen;
  recordsSection.hidden = screen === gameScreen;
  document.querySelector("#records-link").hidden = screen === gameScreen;
  backButton.hidden = screen !== resultScreen;
  window.scrollTo(0, 0);
}

function startGame() {
  topic = document.querySelector('input[name="topic"]:checked').value;
  questionIndex = 0;
  score = 0;
  document.querySelector("#game-topic").textContent = topic;
  document.querySelector("#score").textContent = score;
  startTimer();
  showScreen(gameScreen);
  showQuestion();
}

function showQuestion() {
  const round = questions[topic];
  const question = round[questionIndex];
  const title = document.querySelector("#question-title");
  title.textContent = question.text;
  document.querySelector("#question-number").textContent = "Вопрос " + (questionIndex + 1) + " из " + round.length;
  const progress = document.querySelector("#progress");
  progress.max = round.length;
  progress.value = questionIndex + 1;
  feedback.textContent = "";
  nextButton.hidden = true;
  answers.textContent = "";

  for (let i = 0; i < question.answers.length; i++) {
    const button = document.createElement("button");
    button.textContent = question.answers[i];
    button.addEventListener("click", () => checkAnswer(i));
    answers.append(button);
  }
  title.focus();
}

function checkAnswer(choice) {
  const question = questions[topic][questionIndex];
  const buttons = answers.querySelectorAll("button");
  if (buttons[choice].disabled) return;
  for (const button of buttons) {
    button.disabled = true;
  }

  buttons[question.correctIndex].classList.add("correct");
  buttons[choice].classList.add("flash");
  if (choice === question.correctIndex) {
    score++;
    feedback.textContent = "Верно!";
  } else {
    buttons[choice].classList.add("wrong");
    feedback.textContent = "Неверно. Правильный ответ — " + question.answers[question.correctIndex];
  }
  document.querySelector("#score").textContent = score;

  if (questionIndex === questions[topic].length - 1) {
    seconds = stopTimer();
    saveRecord({ topic, score, seconds });
    nextButton.textContent = "Посмотреть итог";
  } else {
    nextButton.textContent = "Дальше";
  }
  nextButton.hidden = false;
}

function showResult() {
  document.querySelector("#result-topic").textContent = topic;
  document.querySelector("#result-score").textContent = score + " из " + questions[topic].length;
  document.querySelector("#result-time").textContent = formatTime(seconds);
  showScreen(resultScreen);
  showRecords();
  document.querySelector("#result-title").focus();
}

function nextQuestion() {
  if (questionIndex === questions[topic].length - 1) {
    showResult();
  } else {
    questionIndex++;
    showQuestion();
  }
}

function returnToTopics() {
  showScreen(startScreen);
  document.querySelector("#start-title").focus();
}

document.querySelector("#start-button").addEventListener("click", startGame);
nextButton.addEventListener("click", nextQuestion);
backButton.addEventListener("click", returnToTopics);
showRecords();
