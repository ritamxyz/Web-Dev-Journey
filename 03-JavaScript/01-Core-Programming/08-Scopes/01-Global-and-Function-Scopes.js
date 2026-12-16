let sum = 67;   //Global Scope

function calSum(arg1, arg2){
    let sum = arg1 + arg2;  //Function Scope
    console.log(sum);   //It will print sum of arg1 and arg2 not 67
}

console.log(sum);   //It will print 67

//now if the sum inside fn scope is commented

function calSum(arg1, arg2){
    // let sum = arg1 + arg2;  //Function Scope
    console.log(sum);   //It will print 67
}

console.log(sum);   //It will print 67