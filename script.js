const questions = {
  "HTML и CSS": [
    {
      text: "Какой тег создаёт ссылку на другую страницу?",
      answers: ["<p>", "<a>", "<li>", "<h1>"],
      correctIndex: 1
    },
    {
      text: "Какое свойство CSS меняет цвет текста?",
      answers: ["font-size", "background-color", "color", "font-family"],
      correctIndex: 2
    },
    {
      text: "Какое свойство задаёт отступ между содержимым и границей элемента?",
      answers: ["padding", "margin", "width", "gap"],
      correctIndex: 0
    },
    {
      text: "Как включить Flexbox для элементов внутри контейнера?",
      answers: ["position: relative", "text-align: center", "float: left", "display: flex"],
      correctIndex: 3
    },
    {
      text: "Какой тег создаёт нумерованный список?",
      answers: ["<ul>", "<ol>", "<li>", "<nav>"],
      correctIndex: 1
    }
  ],
  "Основы JavaScript": [
    {
      text: "Какое ключевое слово объявляет переменную, которой можно присвоить новое значение?",
      answers: ["function", "if", "let", "return"],
      correctIndex: 2
    },
    {
      text: "Какой индекс у первого элемента массива?",
      answers: ["0", "1", "2", "−1"],
      correctIndex: 0
    },
    {
      text: "Какое условие проверяет, что игрок набрал больше пяти очков?",
      answers: ["score === 5", "score < 5", "score >= 5", "score > 5"],
      correctIndex: 3
    },
    {
      text: "Что вернёт document.querySelector('button'), если на странице есть три кнопки?",
      answers: ["Все три кнопки", "Первую кнопку", "Последнюю кнопку", "Количество кнопок"],
      correctIndex: 1
    },
    {
      text: "Где сохранить рекорды викторины, чтобы они остались в браузере после перезагрузки страницы?",
      answers: ["В переменной score", "В параметре функции", "В localStorage", "В тексте кнопки"],
      correctIndex: 2
    }
  ]
};

const startScreen = document.querySelector("#start-screen");
const gameScreen = document.querySelector("#game-screen");
const resultScreen = document.querySelector("#result-screen");
const recordsSection = document.querySelector("#records");
const answers = document.querySelector("#answers");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-button");
const backButton = document.querySelector("#back-button");
const timer = document.querySelector("#timer");
const storageKey = "examQuizRecords";

let topic = "";
let questionIndex = 0;
let score = 0;
let startTime = 0;
let seconds = 0;
let timerId;
let records = loadRecords();
let canSaveRecords = true;

function loadRecords(fallback = []) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return fallback;
  }
}

function showScreen(screen) {
  startScreen.hidden = screen !== startScreen;
  gameScreen.hidden = screen !== gameScreen;
  resultScreen.hidden = screen !== resultScreen;
  recordsSection.hidden = screen === gameScreen;
  document.querySelector("#records-link").hidden = screen === gameScreen;
  backButton.hidden = screen !== resultScreen;
  window.scrollTo(0, 0);
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const remainder = String(totalSeconds % 60).padStart(2, "0");
  return minutes + ":" + remainder;
}

function updateTimer() {
  seconds = Math.floor((Date.now() - startTime) / 1000);
  timer.textContent = formatTime(seconds);
}

function startGame() {
  topic = document.querySelector('input[name="topic"]:checked').value;
  questionIndex = 0;
  score = 0;
  document.querySelector("#game-topic").textContent = topic;
  document.querySelector("#score").textContent = score;
  startTime = Date.now();
  updateTimer();
  timerId = setInterval(updateTimer, 1000);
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
    clearInterval(timerId);
    updateTimer();
    saveRecord();
    nextButton.textContent = "Посмотреть итог";
  } else {
    nextButton.textContent = "Дальше";
  }
  nextButton.hidden = false;
}

function saveRecord() {
  if (canSaveRecords) records = loadRecords(records);
  records.push({ topic, score, seconds });
  records.sort((a, b) => {
    if (a.score === b.score) return a.seconds - b.seconds;
    return b.score - a.score;
  });
  records = records.slice(0, 5);
  if (!canSaveRecords) return;
  try {
    localStorage.setItem(storageKey, JSON.stringify(records));
  } catch {
    canSaveRecords = false;
    document.querySelector("#storage-message").hidden = false;
  }
}

function showRecords() {
  const body = document.querySelector("#records-body");
  body.textContent = "";
  document.querySelector("#empty-records").hidden = records.length > 0;
  document.querySelector("#records-table").hidden = records.length === 0;

  for (let i = 0; i < records.length; i++) {
    const record = records[i];
    const row = body.insertRow();
    row.insertCell().textContent = i + 1;
    row.insertCell().textContent = record.topic;
    row.insertCell().textContent = record.score;
    row.insertCell().textContent = formatTime(record.seconds);
  }
}

function showResult() {
  document.querySelector("#result-topic").textContent = topic;
  document.querySelector("#result-score").textContent = score + " из " + questions[topic].length;
  document.querySelector("#result-time").textContent = formatTime(seconds);
  showScreen(resultScreen);
  showRecords();
  document.querySelector("#result-title").focus();
}

document.querySelector("#start-button").addEventListener("click", startGame);
nextButton.addEventListener("click", () => {
  if (questionIndex === questions[topic].length - 1) {
    showResult();
  } else {
    questionIndex++;
    showQuestion();
  }
});
backButton.addEventListener("click", () => {
  showScreen(startScreen);
  document.querySelector("#start-title").focus();
});
showRecords();
