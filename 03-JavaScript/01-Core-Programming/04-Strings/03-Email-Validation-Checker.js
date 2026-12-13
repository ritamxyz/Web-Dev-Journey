let email = prompt("Enter an Email:");
email=email.trim().toLowerCase();
if(email.includes("@") == true){
    if(email.endsWith(".com") || email.endsWith(".in") || email.endsWith(".org") || email.endsWith(".edu") || email.endsWith(".xyz") ||email.endsWith(".net")){
        if(email.slice(0, email.indexOf('@')).length >=5){
            alert("Valid Email ID");
        }else{
            alert("Invalid Email! Email ID must have an username containing >=5 characters (before '@' symbol)");
        }
    }else{
        alert("Ivalid Email! Email ID does not have any valid domain extension");
    }
}else{
    alert("Invalid Email! An email address must contain '@' symbol");
}