function add() {
let num1 = document.getElementById('num1').value;
let num2 = document.getElementById('num2').value;

let result = Number(num1) + Number(num2);

if (num1 === ""|| num2 === "")
    document.getElementById("result").textContent = "Please input a number";
else {
document.getElementById("result").textContent = "Result: "+ result;
}

}

function sub() {
let num1 = document.getElementById('num1').value;
let num2 = document.getElementById('num2').value;

let result = Number(num1) - Number(num2);

if (num1 === ""|| num2 === "")
    document.getElementById("result").textContent = "Please input a number";
else {
document.getElementById("result").textContent = "Result: "+ result;
}   


}

function multi() {
let num1 = document.getElementById('num1').value;
let num2 = document.getElementById('num2').value;

let result = Number(num1) * Number(num2);

if (num1 === ""|| num2 === "")
    document.getElementById("result").textContent = "Please input a number";
else {
document.getElementById("result").textContent = "Result: "+ result;
}


}

function divi() {
let num1 = document.getElementById('num1').value;
let num2 = document.getElementById('num2').value;

if (num2 === 0)
   { document.getElementById("result").textContent = "Cannot divide by zero";}
else if (num1 === "" || num2 === ""){
    document.getElementById("result").textContent = "Please input a number"
}
    
else{
let result = Number(num1) / Number(num2);
    document.getElementById("result").textContent = "Result: "+ result;
}
}


function clearCalculator(){
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("result").textContent = "Result: ";

    
}


