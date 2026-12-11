let cost = Number(prompt("Cost Price of the item:"));
let sell = Number(prompt("Selling Price of the item:"));
let value = sell-cost;
let percentage = (value/cost)*100;
if(value>0){
    alert(`Profit Ammount = ${value}\nProfit Percentage = ${percentage}`);
}else if(value<0){
    alert(`Loss Ammount = ${value}\nLoss Percentage = ${percentage}`);
}else if(value==0){
    alert("No Profit/Loss");
}