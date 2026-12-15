let str = prompt("Enter Your String:").trim().toLowerCase();

function extractUniques(string) {
  let msg = "";
  let uniqueStr = "";

  for (let i = 0; i < string.length; i++) {
    if (uniqueStr.indexOf(string[i]) === -1) {
      uniqueStr += string[i];
      let count = 0;

      for (let j = 0; j < string.length; j++) {
        if (string[i] === string[j]) {
          count++;
        }
      }

      if (count > 1) {
        msg += `Character ${string[i]} repeats ${count} times\n`;
      }
    }
  }

  alert(`Unique String: ${uniqueStr}\n${msg}`);
}

extractUniques(str);
