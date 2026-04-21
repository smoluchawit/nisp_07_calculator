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
            operator = value; // Teraz zbiera +, -, *, /
            previousInput = currentInput;
            currentInput = '';
            return;
        }

        if (e.target.classList.contains('equal-sign')) {
            const prev = parseFloat(previousInput);
            const current = parseFloat(currentInput);
            if (isNaN(prev) || isNaN(current)) return;

            switch (operator) {
                case '+': currentInput = String(prev + current); break;
                case '-': currentInput = String(prev - current); break;
                case '*': currentInput = String(prev * current); break;
                case '/': 
                    currentInput = current === 0 ? "Błąd" : String(prev / current); 
                    break;
            }
            
            display.value = currentInput;
            operator = null;
            previousInput = '';
            return;
        }

        currentInput += value;
        display.value = currentInput;
    });
});