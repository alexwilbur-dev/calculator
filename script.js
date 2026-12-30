// Grab the selector elements
const body = document.querySelector("body");
const display = document.querySelector("#display");
let previousOperand = document.querySelector("#previous-operand");
let currentOperand = document.querySelector("#current-operand");
currentOperand.textContent = 0;
const keypad = document.querySelector("#keypad");

// Create the buttons for the numbers
const buttons = [
    { label: "AC", type: "clear" },
    { label: "+/-", type: "modifier" },
    { label: "%", type: "modifier" },
    { label: "/", type: "operator" },
    { label: "7", type: "digit" },
    { label: "8", type: "digit" },
    { label: "9", type: "digit" },
    { label: "*", type: "operator" },
    { label: "4", type: "digit" },
    { label: "5", type: "digit" },
    { label: "6", type: "digit" },
    { label: "-", type: "operator" },
    { label: "1", type: "digit" },
    { label: "2", type: "digit" },
    { label: "3", type: "digit" },
    { label: "+", type: "operator" },
    { label: "0", type: "digit" },
    { label: ".", type: "decimal" },
    { label: "=", type: "equals" }
];

buttons.forEach(({ label, type }) => {
    const btn = document.createElement("button");
    btn.textContent = label;
    btn.classList.add("btn", type);
    keypad.append(btn);
    btn.addEventListener("click", () => {
       if (type === "digit") {
            if (currentOperand.textContent === "0") {
                currentOperand.textContent = label;
            } else {
                currentOperand.textContent += label;
            }
       } else if (type === "decimal") {
            if (!currentOperand.textContent.includes(".")) {
                currentOperand.textContent += label;
            }
       } else if (type === "operator") {
            const parts = currentOperand.textContent.trim().split(" ");
            console.log("Display text:", JSON.stringify(currentOperand.textContent), "Parts:", parts);

            if (parts.length === 3) {
                const result = operate(parts[1], Number(parts[0]), Number(parts[2]));
                currentOperand.textContent = `${result} ${label} `;
            } else if (parts.length === 2) {
                currentOperand.textContent = `${parts[0]} ${label} `;
            } else {
                currentOperand.textContent += ` ${label} `;
            }
       } else if (type === "equals") {
            const parts = currentOperand.textContent.trim().split(" ");

            if (parts.length === 3) {
                const num1 = Number(parts[0]);
                const operator = parts[1];
                const num2 = Number(parts[2]);

                const result = operate(operator, num1, num2);

                currentOperand.textContent = String(result);
            }
       } else if (type === "clear") {
            currentOperand.textContent = 0;
       } 
    });
});

function add(a, b) {
    return a + b;
}

function subract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Error";
    } else {
        return a / b;
    }   
}

function operate(operator, a, b) {
    switch (operator) {
        case "+":
            return add(a, b);
        case "-":
            return subract(a, b);
        case "*":
            return multiply(a, b);
        case "/":
            return divide(a, b);
        default:
            return null;
    }
}
