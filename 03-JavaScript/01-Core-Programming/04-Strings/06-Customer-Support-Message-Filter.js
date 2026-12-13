let msg = prompt("Enter Customer Support Message Here:");
msg=msg.trim().toLowerCase();
let category = "";
if(msg.includes("refund")){
    category = category + " Payment issue ";
}

if(msg.includes("delivery")){
    category = category + " Shipping issue ";
}

if(msg.includes("password")){
    category = category + " Account issue ";
}

if(msg.includes("damaged")){
    category = category + " Product complaint ";
}else{
    category = category + " General Support ";
}

alert(`Support Input: ${msg}\nCategory: ${category}`);