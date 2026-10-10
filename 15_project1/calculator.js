const display = document.getElementById('display');

// Append character to the display
function appendValue(val) {
    display.value += val;
}

// Clear entire display
function clearDisplay() {
    display.value = '';
}

// Delete last character (Backspace)
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Safely calculate the expression
function calculate() {
    try {
        // Evaluate the string expression inside the display
        if (display.value) {
            display.value = eval(display.value);
        }
    } catch (error) {
        display.value = 'Error';
    }
}








