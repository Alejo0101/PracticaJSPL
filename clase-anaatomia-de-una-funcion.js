function calculateDiscountedPrice(price, discountPercentage) {
 
    const discount = (price * discountPercentage) / 100;
    const discountedPrice = price - discount;
    return discountedPrice;
}

const originlPrice = 100;
const discountPercentage = 20;
const finalPrice = calculateDiscountedPrice(originlPrice, discountPercentage);
console.log(`The final price after a ${discountPercentage}% discount is: $${finalPrice}`);