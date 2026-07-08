let count = Number(localStorage.getItem('saveTimer')) || 0;
let number;
const timer = document.getElementById('timer');

timer.innerText = count;

function Display(){
    count++;
    timer.innerText = count;
    localStorage.setItem('saveTimer', count);
}

clearInterval(number);
number = setInterval(Display, 1000);