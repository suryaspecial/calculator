
const display = document.getElementById("display");
const buttons = document.querySelectorAll("#buttons .btn");

let expression = "";

// Display values
function updateDisplay() {
    display.value = expression;
}

// Calculate result
function calculate() {
    try {
        if (!expression) return;

        // Prevent invalid expressions
        if (/[+\-*/.]$/.test(expression)) {
            display.value = "Error";
            expression = "";
            return;
        }

        // Calculate percentage
        let result = eval(expression.replace(/(\d+(?:\.\d+)?)%/g, "($1/100)"));

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        expression = String(Number(result.toPrecision(12)));
        updateDisplay();

    } catch (error) {
        display.value = "Error";
        expression = "";
    }
}

// Handle button clicks
buttons.forEach(button => {
    button.addEventListener("click", () => {

        const value = button.dataset.value;

        // All Clear
        if (button.id === "Allclear") {
            expression = "";
            updateDisplay();
            return;
        }

        // Clear
        if (button.id === "clear") {
            expression = expression.slice(0, -1);
            updateDisplay();
            return;
        }

        // Equals
        if (button.id === "equals") {
            calculate();
            return;
        }

        if (!value) return;

        // Prevent multiple decimal points
        if (value === ".") {
            const currentNumber = expression.split(/[+\-*/%]/).pop();

            if (currentNumber.includes(".")) return;

            if (currentNumber === "") {
                expression += "0";
            }
        }

        // Prevent consecutive operators
        if (/^[+\-*/%]$/.test(value)) {
            if (!expression && value !== "-") return;

            if (/[+\-*/%]$/.test(expression)) {
                expression = expression.slice(0, -1);
            }
        }

        expression += value;
        updateDisplay();
    });
});
