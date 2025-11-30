const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
let operator = '';
let previousInput = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (button.classList.contains('number')) {
            if (currentInput.length < 12) {
                if (value === '.' && currentInput.includes('.')) return;
                currentInput += value;
                updateDisplay(currentInput);
            }
        } else if (button.classList.contains('operator')) {
            if (value === '=') {
                if (operator && previousInput !== '') {
                    currentInput = calculate(previousInput, currentInput, operator);
                    operator = '';
                    previousInput = '';
                    updateDisplay(currentInput);
                }
            } else {
                if (currentInput === '') return;
                operator = value;
                previousInput = currentInput;
                currentInput = '';
            }
        } else if (button.id === 'clear') {
            currentInput = '';
            previousInput = '';
            operator = '';
            updateDisplay('0');
        } else if (value === '+/-') {
            currentInput = currentInput.startsWith('-') ? currentInput.slice(1) : '-' + currentInput;
            updateDisplay(currentInput);
        } else if (value === '%') {
            if (currentInput !== '') {
                currentInput = (parseFloat(currentInput) / 100).toString();
                updateDisplay(currentInput);
            }
        }
    });
});

function updateDisplay(value) {
    display.textContent = value;
}

function calculate(a, b, op) {
    a = parseFloat(a);
    b = parseFloat(b);
    switch (op) {
        case '+': return (a + b).toString();
        case '-': return (a - b).toString();
        case '×': return (a * b).toString();
        case '÷': return b !== 0 ? (a / b).toString() : 'Error';
        default: return '0';
    }
}
