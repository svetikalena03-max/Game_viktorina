(function () {
  "use strict";

  var CATEGORIES = ["startup", "strategy", "sales", "branding", "finance", "management"];

  var ROLES = {
    startup: {
      title: "Стартапер",
      description:
        "Ты любишь скорость, идеи и запуск нового."
    },
    strategy: {
      title: "Стратег",
      description:
        "Ты умеешь планировать и видеть картину целиком."
    },
    sales: {
      title: "Продажник",
      description:
        "Ты силён в общении, убеждении и работе с людьми."
    },
    branding: {
      title: "Креатор бренда",
      description:
        "Ты чувствуешь стиль, упаковку и подачу."
    },
    finance: {
      title: "Финансист",
      description:
        "Ты умеешь анализировать цифры и принимать рациональные решения."
    },
    management: {
      title: "Руководитель команды",
      description:
        "Ты умеешь организовывать людей и вести к цели."
    }
  };

  var QUESTIONS = [
    {
      text: "Что тебя больше всего заряжает в рабочем проекте?",
      answers: [
        { text: "Собрать MVP и вывести идею на рынок как можно быстрее", category: "startup" },
        { text: "Выстроить позиционирование и визуальный язык продукта", category: "branding" },
        { text: "Провести сложные переговоры и довести до сделки", category: "sales" },
        { text: "Свести цели, риски и сценарии в единый план на год", category: "strategy" }
      ]
    },
    {
      text: "Как ты обычно начинаешь понедельник?",
      answers: [
        { text: "Смотрю отчёты, метрики и денежные потоки", category: "finance" },
        { text: "Созваниваюсь с командой и выравниваю приоритеты недели", category: "management" },
        { text: "Пересматриваю дорожную карту и ключевые ставки", category: "strategy" },
        { text: "Генерирую гипотезы и ищу новые точки роста", category: "startup" }
      ]
    },
    {
      text: "Клиент говорит: «Это слишком дорого». Твоя первая мысль?",
      answers: [
        { text: "Пересобрать историю ценности и эмоциональную подачу оффера", category: "branding" },
        { text: "Показать расчёт ROI и сравнение с альтернативами", category: "finance" },
        { text: "Выяснить боли, бюджет и предложить гибкий формат", category: "sales" },
        { text: "Согласовать с командой, какие фичи упростить без потери смысла", category: "management" }
      ]
    },
    {
      text: "В команде возник спор о приоритетах. Как ты действуешь?",
      answers: [
        { text: "Возвращаю всех к стратегическим целям и критериям выбора", category: "strategy" },
        { text: "Слушаю стороны и ищу решение, которое снимает напряжение", category: "sales" },
        { text: "Фиксирую решение, роли и сроки, чтобы движение не остановилось", category: "management" },
        { text: "Предлагаю быстрый эксперимент вместо долгих обсуждений", category: "startup" }
      ]
    },
    {
      text: "Какой навык ты бы развивал в первую очередь?",
      answers: [
        { text: "Питч, презентации и работа с возражениями", category: "sales" },
        { text: "Финмодель, юнит-экономика и управленческий учёт", category: "finance" },
        { text: "Делегирование, мотивация и постановка процессов", category: "management" },
        { text: "Анализ рынка, конкурентов и портфель инициатив", category: "strategy" }
      ]
    },
    {
      text: "Тебе дали свободный бюджет на квартал. Куда пойдут деньги?",
      answers: [
        { text: "В тест нового направления или продукта", category: "startup" },
        { text: "В кампанию и упаковку бренда в каналах", category: "branding" },
        { text: "В обучение команды и инструменты для скорости работы", category: "management" },
        { text: "В исследования и обоснование стратегических поворотов", category: "strategy" }
      ]
    },
    {
      text: "Что для тебя важнее всего в лидерстве?",
      answers: [
        { text: "Давать ясное направление и держать фокус на результате", category: "management" },
        { text: "Вдохновлять на смелые идеи и быстрые циклы обучения", category: "startup" },
        { text: "Видеть систему целиком и расставлять приоритеты", category: "strategy" },
        { text: "Создавать доверие через открытое общение", category: "sales" }
      ]
    },
    {
      text: "Идеальный проект на три месяца — это…",
      answers: [
        { text: "Ребрендинг: смысл, визуал и коммуникации", category: "branding" },
        { text: "Оптимизация затрат и прозрачность финансов", category: "finance" },
        { text: "Запуск пилота с измеримыми метриками и итерациями", category: "startup" },
        { text: "Выстраивание воронки и рост конверсии в продажах", category: "sales" }
      ]
    }
  ];

  var startScreen = document.getElementById("start-screen");
  var quizScreen = document.getElementById("quiz-screen");
  var resultScreen = document.getElementById("result-screen");
  var btnStart = document.getElementById("btn-start");
  var btnRestart = document.getElementById("btn-restart");
  var progressText = document.getElementById("progress-text");
  var questionText = document.getElementById("question-text");
  var answersList = document.getElementById("answers-list");
  var resultRole = document.getElementById("result-role");
  var resultDescription = document.getElementById("result-description");

  var scores = {};
  var currentIndex = 0;

  function resetScores() {
    scores = {};
    CATEGORIES.forEach(function (c) {
      scores[c] = 0;
    });
  }

  function showScreen(el) {
    [startScreen, quizScreen, resultScreen].forEach(function (s) {
      s.hidden = true;
      s.classList.remove("is-visible");
    });
    el.hidden = false;
    el.classList.add("is-visible");
  }

  function renderQuestion() {
    var q = QUESTIONS[currentIndex];
    progressText.textContent = "Вопрос " + (currentIndex + 1) + " из " + QUESTIONS.length;
    questionText.textContent = q.text;
    answersList.innerHTML = "";
    q.answers.forEach(function (a) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "answer-btn";
      btn.textContent = a.text;
      btn.dataset.category = a.category;
      li.appendChild(btn);
      answersList.appendChild(li);
    });
  }

  function pickWinner() {
    var best = CATEGORIES[0];
    var max = scores[best];
    for (var i = 1; i < CATEGORIES.length; i++) {
      var c = CATEGORIES[i];
      if (scores[c] > max) {
        max = scores[c];
        best = c;
      }
    }
    return best;
  }

  function showResult() {
    var key = pickWinner();
    var role = ROLES[key];
    resultRole.textContent = role.title;
    resultDescription.textContent = role.description;
    showScreen(resultScreen);
  }

  function onAnswer(category) {
    if (scores[category] !== undefined) {
      scores[category] += 1;
    }
    currentIndex += 1;
    if (currentIndex >= QUESTIONS.length) {
      showResult();
    } else {
      renderQuestion();
    }
  }

  answersList.addEventListener("click", function (e) {
    var t = e.target;
    if (t.tagName !== "BUTTON" || !t.dataset.category) return;
    onAnswer(t.dataset.category);
  });

  btnStart.addEventListener("click", function () {
    resetScores();
    currentIndex = 0;
    showScreen(quizScreen);
    renderQuestion();
  });

  btnRestart.addEventListener("click", function () {
    resetScores();
    currentIndex = 0;
    showScreen(quizScreen);
    renderQuestion();
  });
})();
