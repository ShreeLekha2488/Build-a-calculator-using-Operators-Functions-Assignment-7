let num1 = 0;
let num2 = 0;
let operator = "";

function appendNumber(n) {
    document.getElementById("display").value += n;
}

function setOperator(op) {
    num1 = document.getElementById("display").value;
    operator = op;
    document.getElementById("display").value = "";
}

function calculate() {
    num2 = document.getElementById("display").value;
    let result = 0;

    if (operator == "+") {
        result = Number(num1) + Number(num2);
    } else if (operator == "-") {
        result = Number(num1) - Number(num2);
    } else if (operator == "*") {
        result = Number(num1) * Number(num2);
    } else if (operator == "/") {
        result = Number(num1) / Number(num2);
    }

    document.getElementById("display").value = result;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}