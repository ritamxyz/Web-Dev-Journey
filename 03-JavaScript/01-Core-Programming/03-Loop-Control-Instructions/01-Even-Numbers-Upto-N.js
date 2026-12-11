let n = Number(prompt("Enter Value of N: "));
let evenNums = "";
for(let i=2; i<=n; i+=2){
    evenNums=evenNums+i+"\n";
}
alert(`All Even Numbers Upto N(${n})\n${evenNums}`);