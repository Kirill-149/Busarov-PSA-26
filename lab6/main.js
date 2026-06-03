// ===== КОД ИЗ SCRIPT.JS =====
window.onload = function () {
    let a = '', b = '', expressionResult = '', selectedOperation = null;
    const outputElement = document.getElementById("result");
    const digitButtons = document.querySelectorAll('[id ^= "btn_digit_"]');

    function onDigitButtonClicked(digit) {
        if (!selectedOperation) {
            if (a == '0') { a = digit == '.' ? a + digit : digit; }
            else { if ((digit != '.') || (digit == '.' && !a.includes(digit) && a != '')) { a += digit; } else if (a == '') { a = '0.'; } }
            outputElement.innerHTML = a;
        } else {
            if (b == '0') { b = digit == '.' ? b + digit : digit; }
            else { if ((digit != '.') || (digit == '.' && !b.includes(digit) && b != '')) { b += digit; } else if (b == '') { b = '0.'; } }
            outputElement.innerHTML = b;
        }
    }

    digitButtons.forEach(button => { button.onclick = () => onDigitButtonClicked(button.innerHTML); });

    document.getElementById("btn_op_mult").onclick = () => { if (a !== '') selectedOperation = 'x'; };
    document.getElementById("btn_op_plus").onclick = () => { if (a !== '') selectedOperation = '+'; };
    document.getElementById("btn_op_minus").onclick = () => { if (a !== '') selectedOperation = '-'; };
    document.getElementById("btn_op_div").onclick = () => { if (a !== '') selectedOperation = '/'; };
    document.getElementById("btn_op_percent").onclick = () => { if (a !== '') selectedOperation = '%'; };

    document.getElementById("btn_op_sign").onclick = () => {
        if (!selectedOperation) { if (a === '' || a == '0') return; a = -a; outputElement.innerHTML = a; }
        else { if (b === '' || b == '0') return; b = -b; outputElement.innerHTML = b; }
    };

    document.getElementById("btn_op_clear").onclick = () => {
        a = ''; b = ''; selectedOperation = ''; expressionResult = ''; outputElement.innerHTML = 0;
    };

    document.getElementById("btn_op_equal").onclick = () => {
        if (a === '' || b === '' || !selectedOperation) return;
        switch (selectedOperation) {
            case 'x': expressionResult = (+a) * (+b); break;
            case '+': expressionResult = (+a) + (+b); break;
            case '-': expressionResult = (+a) - (+b); break;
            case '/': expressionResult = b == '0' ? 'Error' : (+a) / (+b); break;
            case '%': expressionResult = b == '0' ? 'Error' : (+a) % (+b); break;
        }
        a = expressionResult.toString(); b = ''; selectedOperation = null;
        outputElement.innerHTML = a;
    };
};

// ===== НАВИГАЦИЯ =====
document.addEventListener('DOMContentLoaded', function () {
    const buttons = document.querySelectorAll('[data-page]');
    const pages = document.querySelectorAll('.page');

    buttons.forEach(button => {
        button.addEventListener('click', function () {
            buttons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const pageName = this.getAttribute('data-page');
            pages.forEach(page => page.classList.remove('active'));
            document.getElementById(pageName).classList.add('active');
        });
    });
});

// ===== КОД ИЗ MAIN.JS =====
import { MainPage } from "./pages/main/index.js";

const root = document.getElementById('root');
const mainPage = new MainPage(root);
mainPage.render();
