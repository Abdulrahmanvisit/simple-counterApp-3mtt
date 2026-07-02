// The current is set to 0
let count = 0;

//DOM elements
const display = document.getElementById("dispaly");
const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("ReseBtnt");

//Show the current count
function updateDisplay () {
  display.textContent = count;
}

//increase the count by 1
increaseBtn.addEventListener("click", function () {
  count = count + 1;
  updateDisplay();
});

//decrease the count 1
decreaseBtn.addEventListener("click", function() {
  count = count - 1;
  updateDisplay();
});

//reset the count to 0
resetBtn.addEventListener("click", function() {
  count = 0;
  updateDisplay();
});


