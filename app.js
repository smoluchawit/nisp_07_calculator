const display = document.getElementById('display');
let currentInput = '';
let previousInput = '';
let operator = null;

const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        const value = e.target.value;

        if (e.target.classList.contains('all-clear')) {
            currentInput = ''; previousInput = ''; operator = null; display.value = ''; return;
        }
        
        if (e.target.classList.contains('operator')) {
            if (value === '+') { 
                operator = '+';
                previousInput = currentInput;
                currentInput = '';
            }
            return;
        }

        if (e.target.classList.contains('equal-sign')) {
            if (operator === '+') {
                currentInput = String(parseFloat(previousInput) + parseFloat(currentInput));
                display.value = currentInput;
                operator = null;
            }
            return;
        }

        currentInput += value;
        display.value = currentInput;
    });
});