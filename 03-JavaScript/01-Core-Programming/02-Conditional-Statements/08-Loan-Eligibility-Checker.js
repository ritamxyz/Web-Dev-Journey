let age = prompt("Enter Your Age: ");
let income = Number(prompt("Enter Your Monthly Income: "));
let cibil = prompt("Enter Your CIBIL Score: ");

if(cibil>=300 && cibil<=900){
    if(age<=21 || age>=60){
        alert("Sorry! We cant process your request.\nYour age must be between 21 to 60");
    }else{
        if(income>=25000){
            if(cibil>=700){
                alert("You are eligible for loan applications.");
            }else{
                alert("Sorry! We cant process your request.\nYour CIBIL must be atleast 700 for loan applications")
            }
            
        }else{
            alert("Your monthly income does not meet our term of 'Income>=25000'");
        }
    }
}else{
    alert("Invalid CIBIL Score.\nA CIBIL Score ranges from 300 to 900");
}