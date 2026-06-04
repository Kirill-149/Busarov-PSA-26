# Лабораторная работа №1. Разработка интерактивного интерфейса калькулятора (HTML/CSS)

## Содержание

[1. Цель и задачи](#1-цель-и-задачи)

[2. Структура файлов проекта](#2-структура-файлов-проекта)

[3. Архитектура](#3-архитектура-и-ключевой-код-интерфейса)

[4. Скриншоты работы программы](#4-скриншоты-работы-программы)

[5. Заключение](#5-заключение)

## 1. Цель и задачи

Цель работы: Получение практических навыков проектирования статических пользовательских веб-интерфейсов, изучение семантической структуры документов HTML5, принципов каскадных таблиц стилей CSS3, а также адаптация элементов интерфейса под уникальную стилистику веб-ресурса для семпловых видео.

Задачи проекта (в соответствии с заданием и вариантом):

1. Спроектировать структуру HTML-документа калькулятора на базе семантических тегов (main_calculator.html).

2. Реализовать блочную разметку элементов управления: экрана вывода результатов и сетки интерактивных кнопок.

3. Скопировать для калькулятора уникальную стилистику веб-ресурса «TikTok», не повторяющуюся с остальными студентами.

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

```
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
```

### 3.2 Стилизация интерфейса в стиле веб-ресурса для семпловых видео

```

.container {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width:240px;
  flex-shrink: 0;
  background: white;
}

.header {
  height: 123px;
  background-color: none;
}

.logo-btn {
  margin-left: 10px;
  margin-top: 11px;
  height: 42px;
  width: 208px;
  border: none;
  background:none;
  text-align: left;
  padding-left: 34px;
  font-size:x-large;
  font-weight: 800;
  cursor: pointer;
}

.search-btn {
  margin-left: 10px;
  margin-top: 17px;
  height: 40px;
  width: 208px;
  border: none;
  border-radius: 45px;
  background-color: #f2f2f2;
  padding-left: 26px;
  text-align: left;
  font-size: 14px;
  color:rgb(173, 159, 173);
  cursor: pointer;
  position: relative;
}

.search-icon {
  position: absolute;
  left: 4px;
  top: 50%;
  transform: translateY(-50%);
  color: black;
  font-size: 16px;
  pointer-events: none;
}

.side-btn {
  margin-left: 11px;
  margin-bottom: 4px;
  height: 40px;
  width: 208px;
  padding-left: 45px;
  border: none;
  border-radius: 5px;
  background-color: unset;
  font-size:medium;
  font-family: Arial, Tahoma, sans-serif;
  text-align: left;
  cursor: pointer;
  user-select: none;
  position: relative;
}

.side-icon {
  position: absolute;
  left: 5px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}

.side-btn:hover {
  background-color: #f2f2f2;
}

.side-btn:active {
  color:#ff3b5c;
}

.side-btn.active {
  color:#ff3b5c;
}

.main-content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.top-bar {
  height: 82px;
  background: none;
}

.top-bar-btn {
  margin-left: 20px;
  margin-top: 21px;
  height: 36px;
  width:max-content;
  border: none;
  border-radius: 35px;
  background: none;
  color: #6d6d6d;
  font-size: small;
  font-weight: 550;
  cursor: pointer;
}

.top-bar-btn:hover {
  background-color: #f2f2f2;
}

.top-bar-btn:active {
  color: black;
  background-color: #f2f2f2;
  filter: brightness(90%);
}

.text {
  margin-top: 150px;
  margin-left: 250px;
  font-size: x-large;
  font-weight: 800;
  font-family: Georgia, 'Times New Roman', Times, serif;
}

.calc-window {
  margin-left: 400px;
  margin-top: 100px;
  width: 230px;
  height: 380px;
  border-radius: 15px;
  background: white;
}

.my-btn:hover {
  background: darkgray;
}

.my-btn:active {
  filter: brightness(130%);
}

.my-btn.primary {
  margin-right: 0px;
  background: #fe2c55;
  color: white;
}

.my-btn.secondary {
  background: #f09f9f;
}

.my-btn.execute {
  width: 110px;
  border-radius: 34px;
}

.result {
  width: 220px;
  height: 50px;
  border-radius: 15px;
  margin-bottom: 15px;
  padding-right: 10px;
  background: #fe2c55;
  text-align: right;
  color: #ffffff;
  font-size: 1.5rem;
  font-family: Arial, Helvetica, sans-serif;
}

.page {
  display: none;
}

.page.active {
  display: block;
}

.my-btn {
  margin-right: 5px;
  margin-top: 5px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: none;
  background: rgb(248, 229, 229);
  color: black;
  font-size: 1.5rem;
  font-family: Arial, Helvetica, sans-serif;
  cursor: pointer;
  user-select: none;
}
```

## 4. Скриншоты работы программы

<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/20b86115-88f9-4926-9830-3ffb63b2cb72" />

<img width="1919" height="1071" alt="image" src="https://github.com/user-attachments/assets/f855fc35-deed-4749-a769-1cd5d276ca0e" />

## 5. Заключение

В ходе выполнения лабораторной работы №1 были успешно освоены базовые стандарты разметки HTML5 и каскадных таблиц стилей CSS3.

На практике отработаны механизмы создания блочной структуры документов с использованием тегов контейнеров, списков, элементов форм и кнопок. Использование селекторов идентификаторов, тегов и классов позволило гибко связать HTML-верстку с CSS-правилами. Были освоены технологии кастомизации псевдоклассов (:hover, :active), настройки шрифтовых семейств, внутренних отступов (padding) и внешних полей (margin). Разработанный интерфейс калькулятора полностью адаптирован под ограничения уникального графического стиля исторического ресурса и успешно протестирован в современных браузерах.
