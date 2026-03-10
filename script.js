let funds = 0;

function buyJuice(){

let juice = document.getElementById("juice").value;
let qty = document.getElementById("qty").value;

if(qty == "" || qty <= 0){
alert("Enter quantity");
return;
}

let price = juice.match(/\d+/)[0];
let total = price * qty;

funds += total;

document.getElementById("funds").innerText = funds;

let order = document.createElement("li");
order.innerText = qty + " x " + juice + " = ₦" + total;

document.getElementById("orders").appendChild(order);

alert("Payment Successful!");
}