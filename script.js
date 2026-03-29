let display = document.getElementById('display');
let buttons = document.querySelectorAll('button');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        let value = button.textContent;
        if (display.value === '0') {
            display.value = value;
        } else if (button.id === 'clear') {
            display.value = '';
        } else if (button.id === 'delete') {
            let currentValue = display.value.slice(0, -1);
            display.value = currentValue === '' ? '0' : currentValue;
        } else if (button.id === 'equals') {
            let equation = display.value.replace(/x/g, '*');
            let result = eval(equation);
            display.value = result;
        } else {
            display.value += value;
        }
        if (display.value === 'Infinity') {
            display.value = 'Error';
        }
    });
});