let onBtn = document.querySelector('.onBtn');
let offBtn = document.querySelector('.offBtn');

let bulb = document.querySelector('.bulb');

function turnOnBulb(){
    bulb.src ="./images/onBlub.png";
}
function turnOffBulb(){
    bulb.src ="./images/offBlub.png";
}

onBtn .addEventListener("click", turnOnBulb);
offBtn .addEventListener("click", turnOffBulb);