let name = prompt("Enter Your Name: ");
let age = Number(prompt("Enter Your Age: "));
if(age>=18){
    alert(`Hello ${name}, You can vote.`);
}else{
    alert(`Hello ${name}, You can not vote.`);
}