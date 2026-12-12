let n = Number(prompt("Enter Value of N: "));
let fact = 1;
for(let i=1; i<=n; i++){
    fact*=i;
}
alert(`Factorial of N(${n}): ${fact}`);