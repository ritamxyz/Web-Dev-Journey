let profile = { address: {} };
profile.username = prompt("Enter Username Name: ").trim().toLowerCase();
profile.age = Number(prompt("Enter Your Age: "));
profile.email = prompt("Enter Your Email: ").trim().toLowerCase();
profile.address.city = prompt("Enter City: ").trim().toUpperCase();
profile.address.state = prompt("Enter State: ").trim().toUpperCase();
profile.address.country = prompt("Enter Country: ").trim().toUpperCase();

let validEmail = -1;

if (profile.email.includes("@") == true) {
    if (profile.email.endsWith(".com") || profile.email.endsWith(".in") || profile.email.endsWith(".org") || profile.email.endsWith(".edu") || profile.email.endsWith(".xyz") || profile.email.endsWith(".net")) {
        if (profile.email.slice(0, profile.email.indexOf('@')).length >= 5) {
            alert("Valid Email ID");
            validEmail = 1;
        } else {
            alert("Invalid Email! Email ID must have an username containing >=5 characters (before '@' symbol)");
        }
    } else {
        alert("Ivalid Email! Email ID does not have any valid domain extension");
    }
} else {
    alert("Invalid Email! An email address must contain '@' symbol");
}

if (validEmail == 1) {
    alert(`User Profile\n\nUsername: ${profile.username}\nAge: ${profile.age}\nEmail: ${profile.email}\nAddress:\n      ${profile.address.city}, ${profile.address.state}\n      ${profile.address.country}, ${profile.address.pincode}`);
    let msg = prompt(`Hello ${profile.username}!\nYour Pincode is not set. Would you want to set now?\nType Yes/No`);
    msg = msg.trim().toLowerCase();
    if (msg == "yes" || msg == "y") {
        profile.address.pincode = Number(prompt("Enter PIN Code: "));
        alert("You are all set");
        alert(`User Profile\n\nUsername: ${profile.username}\nAge: ${profile.age}\nEmail: ${profile.email}\nAddress:\n      ${profile.address.city}, ${profile.address.state}\n      ${profile.address.country}, ${profile.address.pincode}`);
    } else {
        alert("No Worries. See Yaa!");
    }
}