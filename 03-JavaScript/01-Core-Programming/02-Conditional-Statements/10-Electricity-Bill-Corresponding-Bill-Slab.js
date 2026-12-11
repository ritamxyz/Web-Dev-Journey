let units = Number(prompt("Electricity Units Consumed:"));
let bill;
if (units >= 0 && units <= 100) {
    bill = units * 3;
} else if (units > 100 && units <= 200) {
    bill = 100 * 3 + (units - 100) * 5;
} else if (units > 200 && units <= 300) {
    bill = 100 * 3 + 100 * 5 + (units - 200) * 7;
} else if (units > 300) {
    bill = 100 * 3 + 100 * 5 + 100 * 7 + (units - 300) * 10;
}
alert(`Total Electricity Bill = ${bill}`);