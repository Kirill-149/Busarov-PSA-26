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

// Ждём полной загрузки HTML-документа
document.addEventListener('DOMContentLoaded', function() {

  // 1. Находим все кнопки с атрибутом data-page
  const buttons = document.querySelectorAll('[data-page]');

  // 2. Находим все страницы (элементы с классом .page)
  const pages = document.querySelectorAll('.page');

  // 3. Добавляем обработчик клика на каждую кнопку
  buttons.forEach(button => {
    button.addEventListener('click', function() {

      // ШАГ 1: Убираем класс 'active' у всех кнопок
      buttons.forEach(btn => btn.classList.remove('active'));

      // ШАГ 2: Добавляем класс 'active' нажатой кнопке
      this.classList.add('active');

      // ШАГ 3: Получаем значение data-page (например, "profile")
      const pageName = this.getAttribute('data-page');

      // ШАГ 4: Скрываем все страницы
      pages.forEach(page => page.classList.remove('active'));

      // ШАГ 5: Показываем нужную страницу
      document.getElementById(pageName).classList.add('active');

    });
  });

});
