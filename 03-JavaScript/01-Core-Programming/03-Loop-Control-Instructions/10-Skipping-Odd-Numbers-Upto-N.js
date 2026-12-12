let n = Number(prompt("Enter a Number:"));
let out = "";
for(let i=1; i<=n; i++){
    if(i%2!=0){
        continue;
    }
    out=out+i+"\n";
}
alert(out);