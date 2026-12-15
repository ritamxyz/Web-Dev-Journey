let range = prompt("Enter A Range for Your Number:");
let genNumber = Math.floor(Math.random() * range) + 1;
let guess = prompt("Guess The Number:");
while (true) {
    guess = guess.trim();
    if (guess == "quit") {
        alert(`You quit!\nBTW Generated number that you had to guess was ${genNumber}`);
        break;
    }
    if (guess == genNumber) {
        alert("Congrats! You guessed right");
        break;
    } else if (guess < genNumber) {
        guess = prompt("Wrong! Guess Again:\nHint - Guess Big");
    } else if (guess > genNumber) {
        guess = prompt("Wrong! Guess Again:\nHint - Guess Less");
    }
}