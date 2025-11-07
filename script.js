// Calculator state
let currentInput = '0';
let previousInput = '';
let operation = null;
let resetScreen = false;

// DOM Elements
const display = document.getElementById('display');

// Initialize calculator
function init() {
    // Add  listeners to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', handleButtonClick);
    });

    // Add keyboard details
    document.addEventListener('keydown', handleKeyboardInput);
}

// Handle button clicks
function handleButtonClick(e) {
    const button = e.target;
    const action = button.dataset.action;
    const number = button.dataset.number;

    if (number) {
        inputNumber(number);
    } else if (action) {
        handleAction(action);
    }

    updateDisplay();
}

// Handle keyboard input
function handleKeyboardInput(e) {
    e.preventDefault();

    if (e.key >= '0' && e.key <= '9') {
        inputNumber(e.key);
    } else if (e.key === '.') {
        inputNumber('.');
    } else if (e.key === '+') {
        handleAction('add');
    } else if (e.key === '-') {
        handleAction('subtract');
    } else if (e.key === '*') {
        handleAction('multiply');
    } else if (e.key === '/') {
        handleAction('divide');
    } else if (e.key === '%') {
        handleAction('percent');
    } else if (e.key === 'Enter' || e.key === '=') {
        handleAction('calculate');
    } else if (e.key === 'Backspace') {
        handleAction('backspace');
    } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        handleAction('clear');
    }

    updateDisplay();
}

// Enter a number or decimal
function inputNumber(num) {
    if (resetScreen) {
        currentInput = '';
        resetScreen = false;
    }

    // check multiple decimal points
    if (num === '.' && currentInput.includes('.')) return;

    // Replace initial 0 (unless followed by decimal)
    if (currentInput === '0' && num !== '.') {
        currentInput = num;
    } else {
        currentInput += num;
    }
}

// Handle calculator actions
function handleAction(action) {
    switch (action) {
        case 'clear':
            clearCalculator();
            break;
        case 'backspace':
            backspace();
            break;
        case 'percent':
            calculatePercent();
            break;
        case 'add':
        case 'subtract':
        case 'multiply':
        case 'divide':
            chooseOperation(action);
            break;
        case 'calculate':
            calculate();
            break;
    }
}

// Clear calculator
function clearCalculator() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    resetScreen = false;
}

// Backspace - remove last digit
function backspace() {
    if (currentInput.length === 1 || (currentInput.length === 2 && currentInput.startsWith('-'))) {
        currentInput = '0';
    } else {
        currentInput = currentInput.slice(0, -1);
    }
}

// Calculate percentage
function calculatePercent() {
    currentInput = (parseFloat(currentInput) / 100).toString();
    resetScreen = true;
}

// Choose operation
function chooseOperation(op) {
    if (previousInput && operation && !resetScreen) {
        calculate();
    }

    previousInput = currentInput;
    operation = op;
    resetScreen = true;
}

// Perform calculation
function calculate() {
    if (!previousInput || !operation) return;

    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    let result;

    try {
        switch (operation) {
            case 'add':
                result = prev + current;
                break;
            case 'subtract':
                result = prev - current;
                break;
            case 'multiply':
                result = prev * current;
                break;
            case 'divide':
                if (current === 0) {
                    throw new Error('Division by zero');
                }
                result = prev / current;
                break;
            default:
                return;
        }

        // Handle floating point precision
        result = Math.round(result * 100000000) / 100000000;

        currentInput = result.toString();
        previousInput = '';
        operation = null;
        resetScreen = true;
    } catch (error) {
        displayError(error.message);
    }
}

// show error message
function displayError(message) {
    currentInput = 'Error';
    previousInput = '';
    operation = null;
    resetScreen = true;
    setTimeout(() => {
        clearCalculator();
        updateDisplay();
    }, 1500);
}

// Update display
function updateDisplay() {
    display.textContent = currentInput;
}

// Initialize the calculator when page loads
document.addEventListener('DOMContentLoaded', init);