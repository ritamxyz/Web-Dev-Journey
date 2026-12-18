let ritam = {
    add: function(a, b){
        return a+b;
    },
    sub: function(a, b){
        return a-b;
    },
    mul: function(a, b){
        return a*b;
    },
    div: function(a, b){
        return a/b;
    },
    rem: function(a, b){
        return a%b;
    },
    power: function(a, b){
        return a**b;
    },
}

let choice = Number(prompt("Enter\n1 for addition calculator\n2 for substraction calculator\n3 for multiplication calculator\n4 for division calculator\n5 for remainder calculator\n6 for power calculator"));

let a = Number(prompt("Enter a number:"));
let b = Number(prompt("Enter another number:"));

switch(choice){
    case 1:
        alert(ritam.add(a, b));
        break;
    case 2:
        alert(ritam.sub(a, b));
        break;
    case 3:
        alert(ritam.mul(a, b));
        break;
    case 4:
        alert(ritam.div(a, b));
        break;
    case 5:
        alert(ritam.rem(a, b));
        break;
    case 6:
        alert(ritam.power(a, b));
        break;
    default:
        alert("Wrong Choice");
}