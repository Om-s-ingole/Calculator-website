
const display = document.getElementById("display");

const buttons = document.querySelectorAll(".calculator button");

let expression = "";

buttons.forEach(button => {

    button.addEventListener("click", () => {

        let value = button.innerText.trim();

        // AC - Clear screen
        if (value === "AC") {
            expression = "";
            display.value = "";
            return;
        }

        // Delete last digit
        if (value === "Del") {
            expression = expression.slice(0, -1);
            display.value = expression;
            return;
        }

        // Percentage
        if (value === "%") {
            if (expression !== "") {
                try {
                    expression = String(
                        calculate(expression) / 100
                    );
                    display.value = expression;
                } catch {
                    expression = "";
                    display.value = "Error";
                }
            }
            return;
        }

        // Equal
        if (value === "=") {
            try {
                if (expression !== "") {
                    expression = String(calculate(expression));
                    display.value = expression;
                }
            } catch {
                expression = "";
                display.value = "Error";
            }
            return;
        }

        // Number and operators
        expression += value;
        display.value = expression;

    });

});


// Calculation function
function calculate(exp) {

    if (!/^[0-9+\-*/.() ]+$/.test(exp)) {
        throw new Error("Invalid");
    }

    const result = Function(
        '"use strict"; return (' + exp + ')'
    )();

    if (!Number.isFinite(result)) {
        throw new Error("Invalid calculation");
    }

    return Number(result.toPrecision(12));
}


// Keyboard support
document.addEventListener("keydown", function(event) {

    if (/^[0-9.]$/.test(event.key)) {
        expression += event.key;
    }

    else if (["+", "-", "*", "/"].includes(event.key)) {
        expression += event.key;
    }

    else if (event.key === "Enter") {
        try {
            if (expression !== "") {
                expression = String(calculate(expression));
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

    display.value = expression;

});
