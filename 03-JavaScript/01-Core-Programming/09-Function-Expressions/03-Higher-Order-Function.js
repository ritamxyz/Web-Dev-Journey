let multipleHW = function(fn, n){       //Higher Order Function
    for(let i=1; i<=n; i++){
        fn();
    }
}

let printHW = function(){
    console.log("Hello World");
}

multipleHW(printHW, 100);
multipleHW(function(){console.log("I Love Ritam")}, 3000);