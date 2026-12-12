let n = Number(prompt("Enter a Number:"));
let sum = 0;

for (let i = 1; i <= n / 2; i++) {
    if (n % i === 0) {
        sum += i;
    }
}

if (n > 1 && sum === n) {
    alert(`${n} is a Perfect Number.`);
} else {
    alert("Not a Perfect Number.");
}