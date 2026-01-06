const display = document.getElementById("display");

let first = "";
let second = "";
let operator = "";
let isSecond = false;

function addNumber(num) {
  if (!isSecond) {
    first += num;
    display.value = first;
  } else {
    second += num;
    display.value = second;
  }
}

function setOperator(op) {
  if (first === "") return;
  operator = op;
  isSecond = true;
}

function clearAll() {
  first = "";
  second = "";
  operator = "";
  isSecond = false;
  display.value = "";
}

function calculate() {
  const num1 = parseFloat(first);
  const num2 = parseFloat(second);

  if (isNaN(num1)) return;

  let result;

  switch (operator) {
    case "+": result = num1 + num2; break;
    case "-": result = num1 - num2; break;
    case "*": result = num1 * num2; break;
    case "/": result = num2 === 0 ? "Error" : num1 / num2; break;
    case "^": result = Math.pow(num1, num2); break;
    default: result = num1; break;
  }

  display.value = result;
  first = result.toString();
  second = "";
  operator = "";
  isSecond = false;
}

function calculateFunc(func) {
  let num = parseFloat(isSecond ? second : first);

  if (isNaN(num) && func !== 'pi' && func !== 'e') return;

  let result;
  switch (func) {
    case "sqrt": result = Math.sqrt(num); break;
    case "sin": result = Math.sin(num * Math.PI / 180); break; // degrees
    case "cos": result = Math.cos(num * Math.PI / 180); break;
    case "tan": result = Math.tan(num * Math.PI / 180); break;
    case "log": result = Math.log10(num); break;
    case "^": result = Math.pow(num, 2); break;
    case "pi": result = Math.PI; break;
    case "e": result = Math.E; break;
    default: return;
  }

  if (isSecond) {
    second = result.toString();
    display.value = second;
  } else {
    first = result.toString();
    display.value = first;
  }
}