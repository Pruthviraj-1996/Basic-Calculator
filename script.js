const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

  button.addEventListener("click", () => {
    
    button.blur();

    if (button.classList.contains("clear")) {
      clearDisplay();
    }

    else if (button.classList.contains("backspace")) {
      backspace();
    }

    else if (button.classList.contains("equal")) {
      calculate();
    }

    else {
      appendValue(button.dataset.value);
    }

  });

});

function appendValue(value) {

  if (display.value === "Error") {
    display.value = "";
  }

  if (display.value.length >= 14) {
    return;
  }

  display.value += value;
}


function clearDisplay() {
  display.value = "";
}


function backspace() {
  display.value = display.value.slice(0, -1);
}


function calculate() {

  try {
    let result = eval(display.value);
    result = Number(result.toFixed(10));
    if (result.toString().length > 14) {
      result = result.toExponential(6);
    }

    display.value = result;

  }

  catch {

    display.value = "Error";

  }

}

document.addEventListener("keydown", function(event) {

  const key = event.key;

  if (!isNaN(key)) {
    appendValue(key);
  }

  else if (["+", "-", "*", "/", "."].includes(key)) {
    appendValue(key);
  }

  else if (key === "Enter") {
    calculate();
  }

  else if (key === "Backspace") {
    backspace();
  }

  else if (key === "Escape") {
    clearDisplay();
  }

});