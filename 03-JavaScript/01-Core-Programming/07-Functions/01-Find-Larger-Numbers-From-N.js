function getLargerNums() {
    let nums = [];
    let numOfVal = Number(prompt("Enter Array Length:"));
    let largerNums = [];

    for (let i = 0; i < numOfVal; i++) {
        nums.push(Number(prompt(`Enter ${i + 1} Number:`).trim()));
    }
    let n = Number(prompt("Enter Value of N:").trim());
    for (num of nums) {
        if (num > n) {
            largerNums.push(num);
        }
    }
    let printNums = "";
    for (largerNum of largerNums) {
        printNums = printNums + largerNum + " \n";
    }

    printNums = "Numbers greater than " + n + " are: \n" + printNums;
    alert(printNums);
}

getLargerNums();