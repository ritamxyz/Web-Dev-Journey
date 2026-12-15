let products = []; 
let numOfProducts = Number(prompt("Enter Number of Products You Want to List:")); 
let listItems = ""; // Initialized as an empty string

for (let i = 0; i < numOfProducts; i++) { 
    let item = {}; 
    
    // Wrapped strings in backticks (`) so ${i+1} works properly
    item.name = prompt(`For Item No ${i + 1}\nItem Name:`).trim(); 
    item.price = Number(prompt(`For Item No ${i + 1}\nItem Price:`)); 
    item.brand = prompt(`For Item No ${i + 1}\nItem Brand:`).trim(); 
    item.category = prompt(`For Item No ${i + 1}\nItem Category:`).trim(); 
    
    alert(`Item ${i + 1} listed successfully`); 
    products.push(item); 
} 

for (let i = 0; i < numOfProducts; i++) { 
    // Removed ".item" since the object is directly at products[i]
    listItems += `Item No ${i + 1}\n\nName: ${products[i].name}\nPrice: ${products[i].price}\nBrand: ${products[i].brand}\nCategory: ${products[i].category}\n\n`; 
} 

alert(listItems);
