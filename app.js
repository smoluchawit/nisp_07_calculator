const display = document.getElementById('display');
let expression = '';

const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        const value = e.target.value;

        // Czyszczenie
        if (e.target.classList.contains('all-clear')) {
            expression = '';
            display.value = '';
            return;
        }

        // Wynik
        if (e.target.classList.contains('equal-sign')) {
            try {
                const result = calculateONP(expression);
                // Sprawdzamy czy wynik jest poprawną liczbą
                if (isNaN(result) || result === undefined) throw new Error();
                display.value = result;
                expression = String(result); // Zapisujemy wynik do dalszych działań
            } catch (error) {
                display.value = "Błąd";
                expression = '';
            }
            return;
        }

        // Budowanie równania na ekranie
        expression += value;
        display.value = expression;
    });
});

// SILNIK ONP (Algorytm stacji rozrządowej Dijkstra)
function calculateONP(expr) {
    // 1. Rozbicie stringa na elementy (liczby i znaki)
    const tokens = expr.match(/(\d+\.\d+|\d+|[\+\-\*\/\(\)])/g);
    if (!tokens) return '';

    const output = [];
    const ops = [];
    // Ustalanie wagi operatorów (mnożenie i dzielenie jest ważniejsze)
    const precedence = {'+':1, '-':1, '*':2, '/':2};

    // 2. Konwersja na Odwrotną Notację Polską (ONP)
    for (let t of tokens) {
        if (!isNaN(t)) {
            output.push(t); // Jeśli to liczba, wrzuć na wyjście
        } else if (t === '(') {
            ops.push(t);
        } else if (t === ')') {
            while (ops.length > 0 && ops[ops.length - 1] !== '(') {
                output.push(ops.pop());
            }
            ops.pop(); // Usuń lewy nawias ze stosu
        } else {
            while (ops.length > 0 && precedence[ops[ops.length - 1]] >= precedence[t]) {
                output.push(ops.pop());
            }
            ops.push(t);
        }
    }
    while (ops.length > 0) output.push(ops.pop());

    // 3. Obliczanie wyniku z wygenerowanego ONP (Stos)
    const stack = [];
    for (let t of output) {
        if (!isNaN(t)) {
            stack.push(parseFloat(t));
        } else {
            const b = stack.pop();
            const a = stack.pop();
            switch(t) {
                case '+': stack.push(a + b); break;
                case '-': stack.push(a - b); break;
                case '*': stack.push(a * b); break;
                case '/': stack.push(a / b); break;
            }
        }
    }
    
    // Na końcu na stosie zostaje jedna wartość - nasz wynik
    return stack[0];
}