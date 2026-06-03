# Лабораторная работа №2. Интеграция сценариев JavaScript в интерфейс калькулятора

## 1. Цель и задачи

Цель работы: Получение практических навыков работы с языком программирования JavaScript, изучение способов манипулирования элементами DOM-дерева, обработки пользовательских событий, а также интеграция индивидуальной математической операции в логику калькулятора без использования модальных окон.

Задачи проекта (в соответствии с заданием курса):

1. Связать элементы интерфейса калькулятора со скриптом динамической обработки данных (calculator.js).

2. Реализовать поэтапный ввод чисел, сброс экрана и обработку нажатия на кнопку равенства (=).

3. Ответить на контрольные вопросы по этапам сложения чисел, принципам связи DOM-узлов с JS-кодом и поиску экстремумов в массивах коллекций.

## 2. Структура файлов проекта

Итоговая древовидная структура папок и файлов в ветке calculator_functional:

```
PSA/
├── calculator.html               # Шаблон разметки калькулятора
├── script.js                     # Бизнес-логика вычислений на JavaScript
├── calculator.css                # Стили оформления интерфейса
└── README.md                     # Документация и отчетность
```

## 3. Архитектура и ключевой код вычислений

### 3.1 Логика обработки событий и индивидуальной операции (script.js)

```
window.onload = function(){
    let a = ''
    let b = ''
    let expressionResult = ''
    let selectedOperation = null

    const outputElement = document.getElementById("result")

    const digitButtons = document.querySelectorAll('[id ^= "btn_digit_"]')

    function onDigitButtonClicked(digit) {
        if (!selectedOperation) {
            if (a == '0') {
                if (digit == '.') {
                    a += digit;
                } else {
                    a = digit;
                }
            } else if (a.length == 15) {
                return
            } else {
                if ((digit != '.') || (digit == '.' && !a.includes(digit) && a != '')) {
                    a += digit;
                } else if (a == '') {
                    a = '0.';
                }
            }
            outputElement.innerHTML = a;
        } else {
            if (b == '0') {
                if (digit == '.') {
                    b += digit;
                } else {
                    b = digit;
                }
            } else if (b.length == 15) {
                return
            } else {
                if ((digit != '.') || (digit == '.' && !b.includes(digit) && b != '')) {
                    b += digit;
                } else if (b == '') {
                    b = '0.';
                }
            }
            outputElement.innerHTML = b;
        }
    }

    digitButtons.forEach(button => {
        button.onclick = function() {
            const digitValue = button.innerHTML;
            onDigitButtonClicked(digitValue);
        }
    });

    document.getElementById("btn_op_mult").onclick = function() {
        if (a === '') return;
        selectedOperation = 'x';
    }
    document.getElementById("btn_op_plus").onclick = function() {
        if (a === '') return;
        selectedOperation = '+';
    }
    document.getElementById("btn_op_minus").onclick = function() {
        if (a === '') return;
        if (selectedOperation)
        selectedOperation = '-';
    }
    document.getElementById("btn_op_div").onclick = function() {
        if (a === '') return;
        selectedOperation = '/';
    }

    document.getElementById("btn_op_percent").onclick = function() {
        if (a === '') return;
        selectedOperation = '%';
    }

    document.getElementById("btn_op_sign").onclick = function() {
        if (!selectedOperation) {
            if (a === '' || a == '0') return;
            a = -a;
            outputElement.innerHTML = a;
        } else {
            if (b === '' || b == '0') return;
            b = -b;
            outputElement.innerHTML = b;
        }
    }

    document.getElementById("btn_op_clear").onclick = function() {
        a = ''
        b = ''
        selectedOperation = ''
        expressionResult = ''
        outputElement.innerHTML = 0
    }

    document.getElementById("btn_op_equal").onclick = function() {
        if (a === '' || b === '' || !selectedOperation)
            return

        switch(selectedOperation) {
            case 'x':
                expressionResult = (+a) * (+b)
                break;
            case '+':
                expressionResult = (+a) + (+b)
                break;
            case '-':
                expressionResult = (+a) - (+b)
                break;
            case '/':
                if (b == '0') {
                    expressionResult = 'Error';
                    break;
                }
                expressionResult = (+a) / (+b)
                break;
            case '%':
                if (b == '0') {
                    expressionResult = 'Error';
                    break;
                }
                expressionResult = (+a) % (+b)
                break;
            default:
                break;
        }

        a = expressionResult.toString()
        b = ''
        selectedOperation = null

        outputElement.innerHTML = a
    }
};

document.addEventListener('DOMContentLoaded', function() {

  const buttons = document.querySelectorAll('[data-page]');

  const pages = document.querySelectorAll('.page');

  buttons.forEach(button => {
    button.addEventListener('click', function() {

      buttons.forEach(btn => btn.classList.remove('active'));

      this.classList.add('active');

      const pageName = this.getAttribute('data-page');

      pages.forEach(page => page.classList.remove('active'));

      document.getElementById(pageName).classList.add('active');

    });
  });

});
```

## 4. Скриншоты работы

<img width="1901" height="955" alt="image" src="https://github.com/user-attachments/assets/6fd4c0ff-ded8-4b31-bec0-eb763d557201" />

## 5. Заключение

В ходе выполнения лабораторной работы №2 были успешно изучены механизмы динамического управления поведением веб-интерфейсов с помощью языка JavaScript.
На практике освоены алгоритмы работы со строковыми и числовыми типами данных, применение ветвлений switch-case и инкапсуляция математических операций в изолированные функции. Реализована обработка пользовательских кликов без использования устаревших блокирующих функций alert, что позволило сохранить целостность UX приборной панели. Продемонстрировано понимание работы с жизненным циклом переменных буфера и управления текстовым содержимым узлов DOM-дерева в реальном времени.
