let sum = (a,b) => {
    console.log(a+b);
}

let cube = (a) => {
    return a*a*a;
}

let helloW = () => {
    console.log("Hello World");
}

//calling arrow functions
sum(22, 33);
let c = cube(4);
console.log(c);
helloW();

//implicit return
let mult = (a, b) => (a*b);

let m = mult(23, 2);
console.log(m);