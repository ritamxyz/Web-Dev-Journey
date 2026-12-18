let req = prompt("Available Functions Odd, Even\n Your Request:").trim().toLowerCase();
let val = Number(prompt("Check Request for Number:").trim());

let fnFactory = function(request){
    if(request=="odd"){
        return function(value){
            return (value%2!=0);
        }
    }else if(request=="even"){
        return function(value){
            return (value%2==0);
        }
    }else{
        return function(value){
            return "Invalid Function Choice";
        }
    }
}

let  output = fnFactory(req);
alert(output(val));