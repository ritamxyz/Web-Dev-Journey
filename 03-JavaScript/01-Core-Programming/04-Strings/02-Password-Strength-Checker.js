let password = prompt("Enter a Password:\nNote-\n1. Present atleast 1 uppercase letter\n2. Present atleast 1 lowercase letter\n3. Present atleast 1 digit");
password = password.trim();
let lcCount = 0;
let ucCount = 0;
let digCount =0;
for(let i=0; i<password.length; i++){
    if(password[i] >= "A" && password[i] <= "Z"){
        ucCount++;
    }
    if(password[i] >= "a" && password[i] <= "z"){
        lcCount++;
    }
    if(password[i] >= "0" && password[i] <= "9"){
        digCount++;
    }
}
if(password.indexOf(" ") == -1){
    if(ucCount>=1){
        if(lcCount>=1){
            if(digCount>=1){
                if(password.length<8){
                    alert("Password created successfully!\nPassword Category: Weak");
                }else if(password.length>=8){
                    alert("Password created successfully!\nPassword Category: Strong");
                }
            }else{
                alert("Error! Password must have atleast 1 digit.");
            }
        }else{
            alert("Error! Password must have atleast 1 lowercase character.");
        }
    }else{
        alert("Error! Password must have atleast 1 uppercase character.");
    }
}else{
    alert("Error! Password cant contain spaces between characters.");
}