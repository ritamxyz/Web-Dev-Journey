let hostName = prompt("Enter Host's Name: ");
let guestName = prompt("Enter Guest's Name: ");
let eventType = prompt("Enter Event Name/Type: ");

hostName=hostName.trim().toUpperCase();
guestName=guestName.trim().toUpperCase();
eventType=eventType.trim().toUpperCase();

alert(`Dear ${guestName},\nYou are warmly invited to attend our ${eventType} event!\nHosted by: ${hostName}\nWe look forward to seeing you!`);