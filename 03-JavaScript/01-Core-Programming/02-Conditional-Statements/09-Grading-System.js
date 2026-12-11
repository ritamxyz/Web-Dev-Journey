let totalMarks = Number(prompt("Exam Conducted Total Marks:"));
let obtMarks = Number(prompt("Obtained Total Marks:"));

let percentage = (obtMarks/totalMarks)*100;

if(percentage>=0 && percentage<=100){
    if(percentage>=90){
        alert(`From your score ${obtMarks} out of ${totalMarks}\nRemarks: Pass\nGrade: O`);
    }else if(percentage>=80 && percentage<90){
        alert(`From your score ${obtMarks} out of ${totalMarks}\nRemarks: Pass\nGrade: A+`);
    }else if(percentage>=75 && percentage<80){
        alert(`From your score ${obtMarks} out of ${totalMarks}\nRemarks: Pass\nGrade: A`);
    }else if(percentage>=60 && percentage<75){
        alert(`From your score ${obtMarks} out of ${totalMarks}\nRemarks: Pass\nGrade: B+`);
    }else if(percentage>=50 && percentage<60){
        alert(`From your score ${obtMarks} out of ${totalMarks}\nRemarks: Pass\nGrade: B`);
    }else if(percentage>=40 && percentage<50){
        alert(`From your score ${obtMarks} out of ${totalMarks}\nRemarks: Pass\nGrade: C`);
    }else{
        alert(`From your score ${obtMarks} out of ${totalMarks}\nRemarks: Fail\nGrade: F`);
    }
}else{
    alert("Invalid Input/s");
}