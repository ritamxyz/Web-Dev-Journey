const { use } = require("react");

let username = prompt("Enter Username:\nNote-\n1. Length must be between 5 to 15\n2. Cant start with a digit\n3. Cant contain spaces");

username = username.toLowerCase();

if(username.indexOf(' ') == -1){
    if(username.length >= 5){
        if(username.length <= 15){
            if(username[0] != '0'){
                alert(`Username ${username} registered successfully!`);
            }else{
                alert("Error! Username cant start with a number");
            }
        }else{
            alert("Error! Username cant have more than 15 characters.");
        }
    }else{
        alert("Error! Username must be atleast 5 characters long.");
    }
}else{
    alert("Error! Username contains spaces.");
}