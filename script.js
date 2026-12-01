const display = document.getElementById("display");
let currentInput = "0";
let memoryValue = 0;

function updateDisplay() {
  display.textContent = currentInput;
}
function showError() {
  currentInput = "Error";
  updateDisplay();
}
function evaluateInput() {
  if (!/^[0-9+*/().\s-]+$/.test(currentInput)) throw new Error("Invalid expression");
  const result = Function('"use strict"; return (' + currentInput + ')')();
  if (!Number.isFinite(result)) throw new Error("Invalid result");
  return result;
}
function appendToDisplay(value) {
  if (currentInput === "Error") currentInput = "0";
  if (currentInput === "0" && value !== ".") currentInput = value;
  else currentInput += value;
  updateDisplay();
}
function clearDisplay() {
  currentInput = "0";
  updateDisplay();
}
function deleteLast() {
  currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
  updateDisplay();
}
function calculate() {
  try { currentInput = String(evaluateInput()); updateDisplay(); }
  catch (error) { showError(); }
}
function calculatePercentage() {
  try { currentInput = String(evaluateInput() / 100); updateDisplay(); }
  catch (error) { showError(); }
}
function memoryAdd() {
  try { memoryValue += evaluateInput(); display.classList.add("memory-active"); }
  catch (error) { showError(); }
}
function memorySubtract() {
  try { memoryValue -= evaluateInput(); display.classList.add("memory-active"); }
  catch (error) { showError(); }
}
function memoryRecall() {
  currentInput = String(memoryValue);
  updateDisplay();
}
function memoryClear() {
  memoryValue = 0;
  display.classList.remove("memory-active");
}
function applyScientificOp() {
  const select = document.getElementById("scientificOp");
  const operation = select.value;
  if (!operation) return;
  try {
    const value = evaluateInput();
    let result;
    switch (operation) {
      case "sin": result = Math.sin(value * Math.PI / 180); break;
      case "cos": result = Math.cos(value * Math.PI / 180); break;
      case "tan": result = Math.tan(value * Math.PI / 180); break;
      case "log": result = Math.log10(value); break;
      case "sqrt": result = Math.sqrt(value); break;
      case "pow": result = Math.pow(value, 2); break;
      default: result = value;
    }
    if (!Number.isFinite(result)) throw new Error("Invalid result");
    currentInput = String(result);
    updateDisplay();
  } catch (error) {
    showError();
  } finally {
    select.value = "";
  }
}
