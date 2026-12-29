// Grab the selector elements
const body = document.querySelector("body");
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
})
