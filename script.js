
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".calculator .buttons button");

const historyList = document.getElementById("historyList");
const clearHistory = document.getElementById("clearHistory");

let expression = "";

let history = JSON.parse(
    localStorage.getItem("creoleteHistory") || "[]"
);

// Display History
function showHistory() {

    historyList.innerHTML = "";

    if (history.length === 0) {
        historyList.innerHTML =
            '<li class="empty">No history yet</li>';
        return;
    }

    history.forEach(item => {

        const li = document.createElement("li");

        const calculation = document.createTextNode(
            item.expression + " = "
        );

        const result = document.createElement("strong");
        result.textContent = item.result;

        li.appendChild(calculation);
        li.appendChild(result);

        historyList.appendChild(li);

    });
}

// Save History
function saveHistory(exp, result) {

    history.unshift({
        expression: exp,
        result: result
    });

    history = history.slice(0, 30);

    localStorage.setItem(
        "creoleteHistory",
        JSON.stringify(history)
    );

    showHistory();
}

// Calculate
function calculate(exp) {

    if (!/^[0-9+\-*/.() ]+$/.test(exp)) {
        throw new Error("Invalid Expression");
    }

    const result = Function(
        '"use strict"; return (' + exp + ')'
    )();

    if (!Number.isFinite(result)) {
        throw new Error("Math Error");
    }

    return Number(result.toPrecision(12));
}

// Button Click
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.innerText.trim();

        if (value === "AC") {
            expression = "";
            display.value = "";
            return;
        }

        if (value === "Del") {
            expression = expression.slice(0, -1);
            display.value = expression || "0";
            return;
        }

        if (value === "%") {
            try {
                if (expression) {
                    expression = String(
                        calculate(expression) / 100
                    );
                    display.value = expression;
                }
            } catch {
                expression = "";
                display.value = "Error";
            }
            return;
        }

        if (value === "=") {

            try {
                if (expression) {

                    const oldExpression = expression;
                    const result = calculate(expression);

                    saveHistory(oldExpression, result);

                    expression = String(result);
                    display.value = expression;
                }

            } catch {
                expression = "";
                display.value = "Error";
            }

            return;
        }

        expression += value;
        display.value = expression;

    });

});

// Clear History
clearHistory.addEventListener("click", () => {

    history = [];

    localStorage.removeItem("creoleteHistory");

    showHistory();

});

// Keyboard Support
document.addEventListener("keydown", event => {

    if (/^[0-9.]$/.test(event.key) ||
        ["+", "-", "*", "/"].includes(event.key)) {

        expression += event.key;
    }

    else if (event.key === "Enter") {

        event.preventDefault();

        try {
            if (expression) {

                const oldExpression = expression;
                const result = calculate(expression);

                saveHistory(oldExpression, result);

                expression = String(result);
            }
        } catch {
            expression = "";
            display.value = "Error";
            return;
        }

    }

    else if (event.key === "Backspace") {
        expression = expression.slice(0, -1);
    }

    else if (event.key === "Escape") {
        expression = "";
    }

    else {
        return;
    }

    display.value = expression || "0";

});

// Load Previous History
showHistory();
