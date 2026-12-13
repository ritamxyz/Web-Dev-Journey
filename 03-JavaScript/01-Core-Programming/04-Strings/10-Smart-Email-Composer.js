let recipientEmail = prompt("Enter Recipient's Email Address: ");
let recipientName = prompt("Enter Recipient's Name: ");

recipientEmail=recipientEmail.trim().toLowerCase();
recipientName=recipientName.trim().toUpperCase();

if(recipientEmail.includes("@") == true){
    if(recipientEmail.endsWith(".com") || recipientEmail.endsWith(".in") || recipientEmail.endsWith(".org") || recipientEmail.endsWith(".edu") || recipientEmail.endsWith(".xyz") ||recipientEmail.endsWith(".net")){
        if(recipientEmail.slice(0, recipientEmail.indexOf('@')).length >=5){
            let subject = prompt("Email Subject: ");
            subject=subject.trim();
            if(subject){
                if(subject.length>=5){
                    let content = prompt("Email Content: ");
                    content=content.trim();
                    if(content){
                        if(content.length>=20){
                            alert(`============ EMAIL PREVIEW ============\n\nTo: ${recipientEmail}\nRecipient: ${recipientName}\nSubject: ${subject}\n\nMessage:\nHello ${recipientName},\n${content}\n\n===================================\nStatus: Ready to Send`);
                        }else{
                            alert("Content atleast have 20 characters");
                        }
                    }else{
                        alert("Content cant be empty");
                    }
                }else{
                    alert("Subject atleast have 5 characters");
                }
            }else{
                alert("Subject cant be empty");
            }
        }else{
            alert("Invalid Email! Email ID must have an username containing >=5 characters (before '@' symbol)");
        }
    }else{
        alert("Ivalid Email! Email ID does not have any valid domain extension");
    }
}else{
    alert("Invalid Email! An email address must contain '@' symbol");
}