let n = Number(prompt("Enter Value of N: "));
let oddNums = "";
for(let i=1; i<=n; i+=2){
    oddNums=oddNums+i+"\n";
}
alert(`All Even Numbers Upto N(${n})\n${oddNums}`);