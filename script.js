// Clicker Game Script

// Variables
let dollarCount = 0;
const dollarCounter = document.getElementById('dollarCount');
const clickButton = document.getElementById('clickButton');

// Update the counter display
function updateCounter() {
    dollarCounter.innerText = `$${dollarCount}`;
}

// Increment dollar count and animate click
function clickDollar() {
    dollarCount++;
    updateCounter();
    animateClick();
}

// Animate the button on click
function animateClick() {
    clickButton.classList.add('animate');
    setTimeout(() => {
        clickButton.classList.remove('animate');
    }, 300);
}

// Event listener for the click button
clickButton.addEventListener('click', clickDollar);

// Initial counter update
updateCounter();