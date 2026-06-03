# Лабораторная работа №1. Разработка интерактивного интерфейса калькулятора (HTML/CSS)

## 1. Цель и задачи

Цель работы: Получение практических навыков проектирования статических пользовательских веб-интерфейсов, изучение семантической структуры документов HTML5, принципов каскадных таблиц стилей CSS3, а также адаптация элементов интерфейса под уникальную военно-историческую стилистику веб-ресурса.

Задачи проекта (в соответствии с заданием и вариантом №20):

1. Спроектировать структуру HTML-документа калькулятора на базе семантических тегов (main_calculator.html).

2. Реализовать блочную разметку элементов управления: экрана вывода результатов и сетки интерактивных кнопок.

3. Скопировать для калькулятора уникальную стилистику веб-ресурса «Сражения в Тихом океане», не повторяющуюся с остальными студентами.

4. Интегрировать декоративное оформление интерфейса, включая проработку кастомных классов, позиционирование элементов (липкий калькулятор в левой колонке aside) и стилизацию состояний активности кнопок (:hover, :active).

## 2. Структура файлов проекта

Итоговая древовидная структура папок и файлов в ветке calculator_layout:

```
PSA/
├── calculator.html               # Внешний вид страницы
├── calculator.css                # Таблица стилей интерфейса
└── README.md                     # Документация и отчетность
```

## 3. Архитектура и ключевой код интерфейса

### 3.1 Семантическая HTML-разметка

<!DOCTYPE html>
<html>

<head>
  <title>Калькулятор</title>
  <link rel="stylesheet" href="calculator.css">
</head>

<body>
  <div class="container">
    <div id="sidebar" class="sidebar">
      <div class="header">
        <button id="logo-btn" class="logo-btn">TikTok</button>
        <button id="btn_search" class="search-btn">Поиск</button>
      </div>
      <button id="btn_recommend" class="side-btn">Рекомендации</button>
      <button id="btn_watch" class="side-btn">Смотреть</button>
      <button id="btn_subscribtions" class="side-btn">Подписки</button>
      <button id="btn_translation" class="side-btn">Трансляция</button>
      <button id="btn_upload" class="side-btn">Загрузить</button>
      <button id="btn_profile" class="side-btn">Профиль</button>
      <button id="btn_calculator" class="side-btn">Калькулятор</button>
    </div>

    <div class="main-content">
      <div id="top-bar" class="top-bar">
        <button id="btn_all" class="top-bar-btn">Все</button>
        <button id="btn_music" class="top-bar-btn">Пение и танцы</button>
        <button id="btn_humor" class="top-bar-btn">Юмор</button>
        <button id="btn_sport" class="top-bar-btn">Спорт</button>
        <button id="btn_anime" class="top-bar-btn">Аниме и комиксы</button>
        <button id="btn_relashionship" class="top-bar-btn">Отношения</button>
        <button id="btn_show" class="top-bar-btn">Шоу</button>
        <button id="btn_lipsink" class="top-bar-btn">Липсинк</button>
        <button id="btn_routine" class="top-bar-btn">Повседневность</button>
      </div>

      <div id="calculator" class="calc-window"> <!-- div - это базовый html-контейнер, который может содержать в себе другие html-элементы. -->

        <!-- блок с экраном калькулятора, где будет выводиться результат вычислений. -->
        <div id="result" class="result">
          0
        </div>

        <!-- блок с кнопками калькулятора. -->
        <div>
          <!--горизонтальный ряд из четырех кнопок-->
          <div>
            <button id="btn_op_clear" class="my-btn secondary">C</button>
            <button id="btn_op_sign" class="my-btn secondary">+/-</button>
            <button id="btn_op_percent" class="my-btn secondary">%</button>
            <button id="btn_op_div" class="my-btn primary">/</button>
          </div>

          <div>
            <button id="btn_digit_7" class="my-btn">7</button>
            <button id="btn_digit_8" class="my-btn">8</button>
            <button id="btn_digit_9" class="my-btn">9</button>
            <button id="btn_op_mult" class="my-btn primary">x</button>
          </div>

          <div>
            <button id="btn_digit_4" class="my-btn">4</button>
            <button id="btn_digit_5" class="my-btn">5</button>
            <button id="btn_digit_6" class="my-btn">6</button>
            <button id="btn_op_minus" class="my-btn primary">-</button>
          </div>

          <div>
            <button id="btn_digit_1" class="my-btn">1</button>
            <button id="btn_digit_2" class="my-btn">2</button>
            <button id="btn_digit_3" class="my-btn">3</button>
            <button id="btn_op_plus" class="my-btn primary">+</button>
          </div>

          <div>
            <button id="btn_digit_0" class="my-btn">0</button>
            <button id="btn_digit_dot" class="my-btn">.</button>
            <button id="btn_op_equal" class="my-btn primary execute">=</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
