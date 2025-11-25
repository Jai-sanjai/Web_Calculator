let inputBox = document.querySelector("input");

// Append numbers & operators
function append(value) {
    inputBox.value += value;
}

// Clear entire input
function clearInput() {
    inputBox.value = "";
}

// Delete last character
function backspace() {
    inputBox.value = inputBox.value.slice(0, -1);
}

// Calculate expression
function calculate() {
    try {
        inputBox.value = eval(inputBox.value);
    } catch (error) {
        inputBox.value = "Error";
    }
}


document.addEventListener("keydown", function (event) {
    let key = event.key;

    // Allow numbers 0–9
    if (!isNaN(key)) {
        append(key);
    }

    // Allow operators
    if (["+", "-", "*", "/", "%", "."].includes(key)) {
        append(key);
    }

    // Enter key → Calculate
    if (key === "Enter") {
        calculate();
    }

    // Backspace key → Delete last
    if (key === "Backspace") {
        backspace();
    }

    // Escape key → Clear
    if (key === "Escape" ,"delete") {
        clearInput();
    }
});