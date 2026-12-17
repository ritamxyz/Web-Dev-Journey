let n = Number(prompt("Enter a Number:"));
let tableOfN = function(n){
    for(let i=1; i<=10; i++){
        console.log(n + " X " + i + " = " + (n*i));
    }
}
tableOfN(n);