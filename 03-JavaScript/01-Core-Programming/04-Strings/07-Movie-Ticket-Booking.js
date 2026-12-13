let name = prompt("Enter Your Name:");
let movie = prompt("Enter Movie Name:");
let cat = prompt("Movie Category:\n1. Standard = 150rs\n2. Premium = 250rs\n3. VIP = 500rs");
let ticketCount  = Number(prompt("Enter the number of movie tickets:"));

name = name.trim().toUpperCase();
movie = movie.trim().toLowerCase();
cat = cat.trim().toLowerCase();

let price, disPrice, standard = 150, premium = 250, vip = 500;

if(ticketCount<1){
    alert("Invalid Ticket Count");
}else{
    if(ticketCount>=5){
        if(cat == "standard" || cat == "1"){
            price = ticketCount*standard;
            disPrice = price*0.9;
            alert(`Name: ${name}\nMovie: ${movie}\nCategory: ${cat}\nTickets: ${ticketCount}\nExpected Total Before Discount: ${price}\nFinal Price: ${disPrice}`);
        }else if(cat == "premium" || cat == "2"){
            price = ticketCount*premium;
            disPrice = price*0.9;
            alert(`Name: ${name}\nMovie: ${movie}\nCategory: ${cat}\nTickets: ${ticketCount}\nExpected Total Before Discount: ${price}\nFinal Price: ${disPrice}`);
        }else if(cat == "vip" || cat == "3"){
            price = ticketCount*vip;
            disPrice = price*0.9;
            alert(`Name: ${name}\nMovie: ${movie}\nCategory: ${cat}\nTickets: ${ticketCount}\nExpected Total Before Discount: ${price}\nFinal Price: ${disPrice}`);
        }else{
            alert("Invalid category");
        }
    }else{
        if(cat == "standard" || cat == "1"){
            price = ticketCount*standard;
            alert(`Name: ${name}\nMovie: ${movie}\nCategory: ${cat}\nTickets: ${ticketCount}\nFinal Price: ${disPrice}`);
        }else if(cat == "premium" || cat == "2"){
            price = ticketCount*premium;
            alert(`Name: ${name}\nMovie: ${movie}\nCategory: ${cat}\nTickets: ${ticketCount}\nFinal Price: ${disPrice}`);
        }else if(cat == "vip" || cat == "3"){
            price = ticketCount*vip;
            alert(`Name: ${name}\nMovie: ${movie}\nCategory: ${cat}\nTickets: ${ticketCount}\nFinal Price: ${disPrice}`);
        }else{
            alert("Invalid category");
        }
    }
}