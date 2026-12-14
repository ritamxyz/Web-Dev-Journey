let products = ["laptop", "mouse", "keyboard", "monitor", "headphone"];
let prices = [75000, 500, 1000, 25000, 2000];
let header = `|       Item        |       Price       |\n`;
let cart = [];

function getCartTable() {
    let table = header;
    for (let i = 0; i < cart.length; i++) {
        table += `| ${i + 1}. ${cart[i][0]} | ₹${cart[i][1]} |\n`;
    }
    return table;
}

while (true) {
    let choice = prompt(
        "Enter the Index or Name as Your Choice:\n\n" +
        "1. 'add' to add products to your cart\n" +
        "2. 'cart' to review cart\n" +
        "3. 'del' to remove product(s) from your cart\n" +
        "4. 'checkout' to calculate your bill\n" +
        "5. 'quit' to quit app"
    );

    if (choice === null) break;
    choice = choice.toLowerCase().trim();

    if (choice === "5" || choice === "quit") {
        alert("You quit!");
        break;

    } else if (choice === "1" || choice === "add") {
        let menu = header;
        for (let i = 0; i < products.length; i++) {
            menu += `| ${i + 1}. ${products[i]} | ₹${prices[i]} |\n`;
        }

        let addItem = prompt(`Enter Product Name or Index:\nAvailable Products\n${menu}`);
        if (addItem === null) continue;
        addItem = addItem.trim().toLowerCase();

        let productIndex = products.indexOf(addItem);
        if (productIndex === -1 && !isNaN(addItem) && addItem !== "") {
            productIndex = parseInt(addItem, 10) - 1;
        }

        if (productIndex >= 0 && productIndex < products.length) {
            cart.push([products[productIndex], prices[productIndex]]);
            alert(`${products[productIndex]} added successfully!`);
        } else {
            alert("Invalid Product!");
        }

    } else if (choice === "2" || choice === "cart") {
        if (cart.length === 0) {
            alert("Your cart is empty.");
        } else {
            alert(`Products in your cart:\n${getCartTable()}`);
        }

    } else if (choice === "3" || choice === "del") {
        if (cart.length === 0) {
            alert("Your cart is already empty.");
            continue;
        }

        let removeItem = prompt(`Enter Product Name or Index to remove:\n${getCartTable()}`);
        if (removeItem === null) continue;
        removeItem = removeItem.trim().toLowerCase();

        let removeIndex = -1;
        if (!isNaN(removeItem) && removeItem !== "") {
            let parsed = parseInt(removeItem, 10) - 1;
            if (parsed >= 0 && parsed < cart.length) {
                removeIndex = parsed;
            }
        } else {
            removeIndex = cart.findIndex(item => item[0] === removeItem);
        }

        if (removeIndex !== -1) {
            let removed = cart.splice(removeIndex, 1);
            alert(`${removed[0][0]} removed from your cart.`);
        } else {
            alert("Item not found in cart.");
        }

    } else if (choice === "4" || choice === "checkout") {
        if (cart.length === 0) {
            alert("Your cart is empty. Add items before checking out!");
            continue;
        }

        let total = 0;
        let items = "";
        for (let i = 0; i < cart.length; i++) {
            total += cart[i][1];
            items += `- ${cart[i][0]} (₹${cart[i][1]})\n`;
        }

        let consent = prompt(`Your Cart Items:\n${items}\nTotal Price: ₹${total}\n\nType 'Yes' to confirm purchase:`);
        if (consent !== null && (consent.trim().toLowerCase() === "yes" || consent.trim().toLowerCase() === "y")) {
            alert("Great news! Your order has been placed successfully.\n\nYou can expect your package soon.\n\nOrder Reference ID: #OD844190");
            cart = [];
        } else {
            alert("Checkout cancelled.");
        }

    } else {
        alert("Invalid Choice! Please enter 1-5 or the command name.");
    }
}