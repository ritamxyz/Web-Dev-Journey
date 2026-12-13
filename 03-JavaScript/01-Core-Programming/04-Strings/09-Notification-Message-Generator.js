let userName = prompt("Enter Your Name: ");
userName=userName.trim().toUpperCase();
let notifcnType = prompt("Notification Type:\nWelcome\nPassword Reset\nOrder Shipped\nPayment Successful");
notifcnType=notifcnType.trim();

switch(notifcnType){
    case "welcome":
        alert(`Hello ${userName}!\n\nWelcome to our platform. We're glad to have you here.\n\nYour account has been successfully created.\nHappy exploring!`);
        break;
    case "password reset":
        alert(`Hello ${userName}!\n\nYour password reset request has been received.\n\nPlease follow the password reset instructions to create a new password.\n\nReference ID: #671458`);
        break;
    case "order shipped":
        alert(`Hello ${userName}!\n\nGreat news! Your order has been shipped successfully.\n\nYou can expect your package soon.\n\nOrder Reference ID: #OD844190`);
        break;
    case "payment successful":
        alert(`Hello ${userName}!\n\nYour payment was successful.\n\nThank you for your purchase. We appreciate your business.\n\nTransaction ID: #TX75823`);
        break;
    default:
        alert("Invalid Notification Type");
}