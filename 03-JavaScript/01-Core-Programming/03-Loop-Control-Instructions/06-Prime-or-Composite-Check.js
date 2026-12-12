let n = Number(prompt("Enter A Number:"));
let count = 0;
for(let i=1; i<=n; i++){
    if(n%i==0){
        count++;
    }
}
if(count==2){
    alert("Prime Number");
}else{
    alert("Composite Number");
}