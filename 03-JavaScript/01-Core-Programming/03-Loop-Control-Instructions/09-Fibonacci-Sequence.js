let n = Number(prompt("Fibonacci Terms: "));
let fib = "0 1"
let t1 = 0;
let t2 = 1;
for(let i=3; i<=n; i++){
    let nextTerm = t1 + t2;
    fib = fib + " " + nextTerm;
    t1 = t2;
    t2 = nextTerm;
}
if(n==0){
    alert("No Terms");
}else if(n==1){
    alert("0");
}else if(n==2){
    alert("0 1");
}else if(n>2){
    alert(fib);
}else{
    alert("Invalid Terms");
}