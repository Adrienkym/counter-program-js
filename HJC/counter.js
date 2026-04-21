// counter program

const decreasebtn = document.getElementById("decreasebtn");
const resetbtn = document.getElementById("resetbtn");
const increasebtn = document.getElementById("increasebtn");
const countlabel = document.getElementById("countlabel");

let count = 0;

increasebtn.onclick = function() {
    count++; // increases the count by 1
    countlabel.textContent = count;
}
decreasebtn.onclick = function() {
    count--; // decreases the count by 1
    countlabel.textContent = count;
}
resetbtn.onclick = function() {
    count = 0; // resets the count to 0
    countlabel.textContent = count;
}