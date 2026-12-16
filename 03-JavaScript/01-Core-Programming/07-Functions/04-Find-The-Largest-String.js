let totalElements = Number(prompt("Total no of strings you want to input:"));

function findLargestStr(n) {
    let arr = [];

    for (let i = 0; i < n; i++) {
        let str = prompt(`Enter String ${i + 1}:`);
        str = str.trim();
        arr.push(str);
    }

    let len = -1;
    let largestStr = "";
    let array = "";

    for (element of arr) {

        array = array + `[ ${element} ] `;

        if (element.length >= len) {
            len = element.length;
            largestStr = element;
        }
    }

    alert(`Among strings: ${array}\n\nLargest String: ${largestStr}\nString Length: ${len}`);
}

findLargestStr(totalElements);