const display = document.getElementById("display");
const calculator = document.getElementById("calculator");
const sciButtons = document.getElementById("sciButtons");
let currentInput = "";
let sciVisible = false;

function appendNumber(num) {
  currentInput += num;
  display.value = currentInput;
}

function appendOperator(op) {
  if (currentInput === "") return;
  const lastChar = currentInput.slice(-1);
  if ("+-*/**".includes(lastChar)) return;
  currentInput += op;
  display.value = currentInput;
}

function clearDisplay() {
  currentInput = "";
  display.value = "";
}

function backspace() {
  currentInput = currentInput.slice(0, -1);
  display.value = currentInput;
}

function calculate() {
  try {
    currentInput = eval(currentInput).toString();
    display.value = currentInput;
  } catch {
    display.value = "Error";
    currentInput = "";
  }
}

function toggleMode() {
  calculator.classList.toggle("dark");
}

// Toggle scientific buttons
function toggleScientific() {
  sciVisible = !sciVisible;
  sciButtons.style.display = sciVisible ? "grid" : "none";
}

// Scientific functions
function scientific(func) {
  try {
    const value = eval(currentInput);
    let result;
    switch(func) {
      case "sin": result = Math.sin(value); break;
      case "cos": result = Math.cos(value); break;
      case "tan": result = Math.tan(value); break;
      case "log": result = Math.log10(value); break;
      case "ln": result = Math.log(value); break;
      case "sqrt": result = Math.sqrt(value); break;
    }
    currentInput = result.toString();
    display.value = currentInput;
  } catch {
    display.value = "Error";
    currentInput = "";
  }
}

function power(exp) {
  try {
    const value = eval(currentInput);
    currentInput = Math.pow(value, exp).toString();
    display.value = currentInput;
  } catch {
    display.value = "Error";
    currentInput = "";
  }
}

// Keyboard support
document.addEventListener("keydown", (event) => {
  if (!isNaN(event.key) || "+-*/.".includes(event.key)) {
    appendNumber(event.key);
  } else if (event.key === "Enter") {
    calculate();
  } else if (event.key === "Backspace") {
    backspace();
  } else if (event.key.toLowerCase() === "c") {
    clearDisplay();
  }
});
