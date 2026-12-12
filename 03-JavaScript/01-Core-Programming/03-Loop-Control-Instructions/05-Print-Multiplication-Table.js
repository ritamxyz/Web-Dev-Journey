let n = Number(prompt("Enter a Value: "));
let table = "";
for(let i=1; i<=10; i++){
    table = table + n + " X " + i + " = " + (n*i) + "\n";
}
alert(`Table of ${n}\n${table}`);