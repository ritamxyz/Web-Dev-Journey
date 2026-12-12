let num1 = Number(prompt("Enter a Number:"));
let num2 = Number(prompt("Enter Another Number:"));
let a = num1;
let b = num2;
while(num2!=0){
    let rem = num1%num2;
    num1 = num2;
    num2 = rem;
}
let gcd = num1;
let lcm = (a*b)/gcd;
alert(`GCD = ${gcd}\nLCM = ${lcm}`);