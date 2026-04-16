export class CalculatorWindowComponent {
    constructor(parent) {
        this.parent = parent;
        this.a = '';
        this.b = '';
        this.expressionResult = '';
        this.selectedOperation = null;
    }

    getHTML() {
        return `
            <div class="calc-window">
                <div id="result" class="result">0</div>
                <div>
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
        `;
    }

    onDigitButtonClicked(digit) {
        const outputElement = document.getElementById("result");
        if (!this.selectedOperation) {
            if (this.a === '0') {
                this.a = digit === '.' ? '0.' : digit;
            } else {
                if (digit === '.' && this.a.includes('.')) return;
                this.a += digit;
            }
            outputElement.innerHTML = this.a;
        } else {
            if (this.b === '0') {
                this.b = digit === '.' ? '0.' : digit;
            } else {
                if (digit === '.' && this.b.includes('.')) return;
                this.b += digit;
            }
            outputElement.innerHTML = this.b;
        }
    }

    addListeners() {
        const outputElement = document.getElementById("result");

        document.querySelectorAll('[id ^= "btn_digit_"]').forEach(button => {
            button.addEventListener('click', () => {
                this.onDigitButtonClicked(button.innerHTML);
            });
        });

        const setOperation = (op) => { if (this.a !== '') this.selectedOperation = op; };
        document.getElementById("btn_op_mult").addEventListener('click', () => setOperation('x'));
        document.getElementById("btn_op_plus").addEventListener('click', () => setOperation('+'));
        document.getElementById("btn_op_minus").addEventListener('click', () => setOperation('-'));
        document.getElementById("btn_op_div").addEventListener('click', () => setOperation('/'));
        document.getElementById("btn_op_percent").addEventListener('click', () => setOperation('%'));

        document.getElementById("btn_op_sign").addEventListener('click', () => {
            if (!this.selectedOperation) {
                if (this.a === '' || this.a === '0') return;
                this.a = (-parseFloat(this.a)).toString();
                outputElement.innerHTML = this.a;
            } else {
                if (this.b === '' || this.b === '0') return;
                this.b = (-parseFloat(this.b)).toString();
                outputElement.innerHTML = this.b;
            }
        });

        document.getElementById("btn_op_clear").addEventListener('click', () => {
            this.a = '';
            this.b = '';
            this.selectedOperation = null;
            this.expressionResult = '';
            outputElement.innerHTML = '0';
        });

        document.getElementById("btn_op_equal").addEventListener('click', () => {
            if (this.a === '' || this.b === '' || !this.selectedOperation) return;

            switch(this.selectedOperation) {
                case 'x': this.expressionResult = (+this.a) * (+this.b); break;
                case '+': this.expressionResult = (+this.a) + (+this.b); break;
                case '-': this.expressionResult = (+this.a) - (+this.b); break;
                case '/': this.expressionResult = (+this.b) == 0 ? 'Error' : (+this.a) / (+this.b); break;
                case '%': this.expressionResult = (+this.b) == 0 ? 'Error' : (+this.a) % (+this.b); break;
            }

            this.a = this.expressionResult.toString();
            this.b = '';
            this.selectedOperation = null;
            outputElement.innerHTML = this.a;
        });
    }

    render() {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());
        this.addListeners();
    }
}
