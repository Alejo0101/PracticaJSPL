switch (expresion) {
    case valor1:
        //código a ejecutar

        break;
    case valor2:
        //código a ejecutar
        break;

    case valor1:
        //código a ejecutar

        break;
    case valor2:
        //código a ejecutar
        break;

    default:
    //codigo a ejecutar si no coincide con ningún case
}

let expre = "papayas"

switch (expre) {
    case "manzanas":
        console.log("Es una manzanade 20 pesos el kilo")
        break;
    case "naranjas":
        console.log("Es una naranja de 15 pesos el kilo")
        break;
    case "papayas":
        console.log("Es una papaya de 10 pesos el kilo")
        break;
    case "Mangos":
    case "limones":
        console.log("Es un mango o un limon de 5 pesos el kilo")
        break;
    default:
        console.log(`No tenemos ese producto ${expre} en existencia`);
}

console.log('algo mas?...');