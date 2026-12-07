function formatPrice(price) {
    return `${price} €`;
}
// console.log(formatPrice(20));

function getTotal(price, quantity = 1) {
    return price * quantity;
}
//  

function isFreeShipping(total) {
    return total >= 50;
}

function getShippingCost(total) {

    // if (isFreeShipping(total)){
    //     return 0;
    // }
    // return 5;
    return isFreeShipping(total)? 0 : 5;
}

let total =  getTotal(15, 3);
console.log(`Total : ${formatPrice(total)}. Livraison : ${formatPrice(getShippingCost(total))} `);


