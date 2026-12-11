const numeroSecreto = Math.floor(Math.random() * 10 + 1); // Genera un número aleatorio entre 1 y 10

const numeroJugador = parseInt(prompt("Adivina el número (1-10):"));
console.log('Numero Jugador',  numeroJugador);
if (numeroJugador === numeroSecreto) {
    console.log("¡Felicidades! Adivinaste el número secreto.");
} else if (numeroJugador < numeroSecreto) {
    console.log("El número secreto es mayor. Intenta de nuevo.");
} else {
    console.log("El número secreto es menor. Intenta de nuevo.");
}