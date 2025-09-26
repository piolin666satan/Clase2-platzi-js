function calculateDiscountedPrice (price, discountPercentage) {
    const discount = (price * discountPercentage) / 100
    const priceWhitDiscount = price - discount

    return priceWhitDiscount    //retorna el precio con el descuento
}

const originalPrice = 100
const discountPorcentage = 20
const finalPrice = calculateDiscountedPrice(originalPrice, discountPorcentage)   //dentro de estos parentesis le ponemos los argumentos que en este caso son el precio original 100 y el descuento de 20

console.log(`el precio original es de $${originalPrice}`)
console.log(`con un descuento del ${discountPorcentage}%`)
console.log(`el precio definitivo es de: ${finalPrice}`)