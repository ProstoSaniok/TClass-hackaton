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
