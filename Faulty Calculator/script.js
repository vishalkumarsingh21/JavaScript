alert("Welcome to the Calculator");

let num1 = Number(prompt("Enter First Number"));
let num2 = Number(prompt("Enter Second Number"));
let operator = prompt("Enter Operator (+ , - , * , / , **)");

let isFaulty = Math.random() < 0.1;

if(isFaulty) {
    if (operator === "+") operator = "-";
     else if (operator === "-") operator = "*";
      else if (operator === "*") operator = "/";
       else if (operator === "/") operator = "+";
}

let result;

if(operator === "+") result = num1 + num2 ;
else if(operator === "-") result = num1 - num2 ;
else if(operator === "*") result = num1 * num2 ;
else if(operator === "/") result = num1 / num2 ;
else if(operator === "*") result = num1 * num2 ;

alert("Result: " + result);