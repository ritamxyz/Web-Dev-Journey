let studInfo = [];
let topperName = "";
let topperScore = -1;
let studname;
let cgpa;

let numOfStud = Number(prompt("Enter The Number of Students:"));

// 1. Collect Student Data
for (let i = 0; i < numOfStud; i++) {
    studname = prompt(`For Student ${i + 1}\nStudent's Name:`);
    cgpa = Number(prompt(`For Student ${i + 1}\nStudent's CGPA out of 10:`));

    studInfo.push([studname, cgpa]);
}

// 2. Assign Status and Grade
for (let i = 0; i < numOfStud; i++) {
    let currentCgpa = studInfo[i][1];
    
    if (currentCgpa >= 4 && currentCgpa <= 10) {
        studInfo[i].push("Pass");
        if (currentCgpa >= 9) studInfo[i].push("O");
        else if (currentCgpa >= 8) studInfo[i].push("A+");
        else if (currentCgpa >= 7) studInfo[i].push("A");
        else if (currentCgpa >= 6) studInfo[i].push("B+");
        else if (currentCgpa >= 5) studInfo[i].push("B");
        else studInfo[i].push("C");
    } else {
        studInfo[i].push("Fail");
        studInfo[i].push("F");
    }
}

// 3. Calculate dynamic width for the Name column
let maxNameLen = Math.max(...studInfo.map(s => s[0].length), "Student Name".length);

let output = `| ${"Student Name".padEnd(maxNameLen)} | Student CGPA | Status | Grade |\n`;
output += "-".repeat(output.length - 1) + "\n";

for (let i = 0; i < numOfStud; i++) {
    if ((studInfo[i][1] > topperScore) && (studInfo[i][3] != "F")) {
        topperScore = studInfo[i][1];
        topperName = studInfo[i][0];
    }

    let colName   = String(studInfo[i][0]).padEnd(maxNameLen);
    let colCgpa   = String(studInfo[i][1].toFixed(2)).padEnd("Student CGPA".length);
    let colStatus = String(studInfo[i][2]).padEnd("Status".length);
    let colGrade  = String(studInfo[i][3]).padEnd("Grade".length);

    output += `| ${colName} | ${colCgpa} | ${colStatus} | ${colGrade} |\n`;
}

let topperText = topperScore !== -1 
    ? `${topperName} scored ${topperScore} out of 10` 
    : "None (No student passed)";

alert(`Class Length: ${studInfo.length}\nClass Topper: ${topperText}\n\n${output}`);