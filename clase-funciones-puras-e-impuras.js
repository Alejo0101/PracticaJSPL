//funcion pura

function suma(a, b) {
    return a + b;
}
//funcion impura
function suma(a, b) {
    console.log('A:', a);
    return a + b;
}

let total = 0

function sumWithSideEffect(a){
    total +=  a
    return total
}

//funcion pura
function square (x) {
    return x * x;
}

function addTen (y) {
    return y + 10
}

const number = 5;
const finalResult =  addTen(square(number));
console.log(`The final result is: ${finalResult}`);