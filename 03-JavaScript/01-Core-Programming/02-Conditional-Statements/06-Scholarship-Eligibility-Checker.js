let cgpa = prompt("Enter Your Last Examination's GPA: ");
let atnd = prompt("Enter Your Class Attendance(%): ");
let backlog = prompt("Do you have a backlog?\n(Answer in Yes/No)");

if(cgpa>=6 && cgpa<=10){
    if(atnd>=75 && atnd<=100){
        if(backlog=="no" || backlog=="No"){
            alert("You are eligible for scholarship");
        }else if(backlog=="yes" || backlog=="Yes"){
            alert("You are not eligible for scholarship.\nBacklog is not allowed for scholarship.");
        }else{
            alert("Invalid Input for Backlog");
        }
    }else{
        alert("You are not eligible for scholarship.\nYour class attandence must be between 75 to 100.");
    }
}else{
    alert("You are not eligible for scholarship.\nYour last GPA must be between 6 to 10.")
}