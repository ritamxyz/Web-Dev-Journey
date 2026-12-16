{
    let a = 67;     //here a has block scope.
    const b = 88;   //here b has block scope.
}

console.log(a); //error
console.log(b); //error



{
    var a = 67;     //var keyword is old. it does not have block scope.
}

console.log(a); //no error



for(let i=0; i<=5; i++){    //here i has block scope.
    console.log(i);
}

console.log(i); //error



let age = 18;

if(age>=18){
    let str = "adult";  //here a has block scope.
}

console.log(str); //error