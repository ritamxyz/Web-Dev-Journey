let product = {
    name: "Wireless Headphone",
    brand: "Sony",
    price: 2999,
    discount: 10,
    colors: ["Black", "White", "Blue"]
}
alert(`Product Info\n\nType: ${product["name"]}\nBrand: ${product.brand}\nPrice: ${product.price}\nDiscount: Flat ${product.discount}%\nAvailable in Colors: [${product.colors[0]}, ${product.colors[1]}, ${product.colors[2]}]`);
product.price = 2499;
product.rating = 4.5;
product.discount = 25;
alert(`Product Info\n\nType: ${product["name"]}\nBrand: ${product.brand}\nUpdated Price: ${product.price}\nSale Discount: Flat ${product.discount}%\nAvailable in Colors: [${product.colors[0]}, ${product.colors[1]}, ${product.colors[2]}]\nRating: ${product.rating}`);