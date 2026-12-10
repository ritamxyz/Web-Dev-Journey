let p = Number(prompt("Principle Ammount :"));
let r = Number(prompt("Annual Rate of Interest :"));
let t = Number(prompt("Time in Years :"));

let si = (p*r*t)/100;
let total = p+si;

alert("Simple Interest Amnt : " + si + "\nTotal Amnt. After " + t + " Years : " + total);