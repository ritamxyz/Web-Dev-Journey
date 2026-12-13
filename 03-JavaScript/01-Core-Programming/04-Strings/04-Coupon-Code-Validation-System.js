let coupon = prompt("Enter a coupon code:");
coupon=coupon.trim().toUpperCase();

console.log("Accepted Coupons -\n");
console.log("WELCOME10\n");
console.log("SAVE20\n");
console.log("STUDENT15\n");
console.log("FESTIVE30\n");

switch(coupon){
    case "WELCOME10":
        alert(`Coupon ${coupon} applied successfully.\nYou recieved 10% discount`);
        break;
    case "SAVE20":
        alert(`Coupon ${coupon} applied successfully.\nYou recieved 20% discount`);
        break;
    case "STUDENT15":
        alert(`Coupon ${coupon} applied successfully.\nYou recieved 15% discount`);
        break;
    case "FESTIVE30":
        alert(`Coupon ${coupon} applied successfully.\nYou recieved 30% discount`);
        break;
    default:
        alert("Invalid Coupon Code");
}