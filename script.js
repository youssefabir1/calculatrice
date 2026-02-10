let display = document.getElementById('display');
let current = '';

function number(num) {
  let current = display.value;
   display.value = current + num;
}

function operate(operator) {
  display.value += operator;
}

function decimal(){
  display.value += '.';
}

function result(){
 display.value = eval(display.value);
}

function clearDisplay() {
  display.value = '';
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function percent(){
  display.value = display.value / 100;
}

function toggleSign() {
  if (display.value.startsWith('-')) {
    display.value = display.value.slice(1);
  } else {
    display.value = '-' + display.value;
  }
}