  // how to accept user input 
     // easy way = window prompt
     // professional way =  HTML textbox and button

     // 1. using window prompt
// let username;

// username = window.prompt(` what is your username?`);
// console.log(`Your username is ${username}`);

   
    // 2. using HTML textbox and button
// let username;

// document.getElementById("submit").onclick = function() {
//     username = document.getElementById("myText").value // gets the value from the textbox and assigns it to the variable username
//     // console.log(`Your username is ${username}`);
//     document.getElementById("myH1").textContent = `Hello, ${username}!`; // inserts the username into the h1 element with id "myH1"
// }



     // type conversion
// let age = window.prompt(`what is your age?`);
// age = Number(age); // converts the string input from the prompt to a number
// age+=1; 
// console.log(age)  

            // const 
// const is a variable that cannot be reassigned after it has been declared

// example uing let( find the circumference of a circle) 
// let pi = 3.14159;
const PI = 3.14159; // if const instead of let is used, the value of pi cannot be changed and will always be 3.14159
let radius;
let circumference;

// PI = 48 // this is allowed because PI is declared with let if const was used, this would not be allowed and would throw an error

// radius = window.prompt(`Enter radius`);
// radius = Number(radius);

// circumference = 2 * PI * radius;
// // console.log(`The circumference of the circle is ${circumference}`);

document.getElementById("submit").onclick = function() {
     radius = document.getElementById("myText").value // gets the value from the textbox and assigns it to the variable radius
     radius = Number(radius); // converts the string input from the textbox to a number
     circumference = 2 * PI * radius; // calculates the circumference using the formula C = 2 * pi * r
     document.getElementById("myH3").textContent = `The circumference of the circle is ${circumference}`+ "cm"; // inserts the circumference into the h3 element with id "myH3"
}

 