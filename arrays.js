// Crear arreglos
const fruits = ['apple', 'banana', 'orange'];
console.log(fruits);

// Array(12) crea 12 posiciones vacías, no las llena con el número 12.
const twelveEmptySlots = Array(12);
console.log(twelveEmptySlots, twelveEmptySlots.length);

const numbers = [1, 2, 3, 4, 5];
console.log(numbers);

const oneNumber = [4];
console.log(oneNumber);

const emptyArray = [];
console.log(emptyArray);

const sports = ['soccer', 'basketball', 'tennis'];
console.log(sports);

const mixedArray = ['apple', 42, true, null, undefined, { name: 'John' }, [1, 2, 3]];
console.log(mixedArray);

// Leer elementos y consultar la longitud
const firstFruit = fruits[0];
console.log(firstFruit);

const numberOfFruits = fruits.length;
console.log(numberOfFruits);

// Mutabilidad: push() cambia el arreglo original y devuelve su nueva longitud.
const newLength = fruits.push('grape');
console.log(fruits);    // ['apple', 'banana', 'orange', 'grape']
console.log(newLength); // 4

// pop() también cambia el arreglo original y devuelve el elemento eliminado.
const removedFruit = fruits.pop();
console.log(removedFruit); // 'grape'
console.log(fruits);       // ['apple', 'banana', 'orange']

// const evita reasignar la variable, pero no hace inmutable el contenido del arreglo.

// Inmutabilidad al agregar: spread y concat() crean arreglos nuevos.
const sportsWithPadel = [...sports, 'padel'];
const sportsWithVolleyball = sports.concat('volleyball');
console.log(sportsWithPadel);       // ['soccer', 'basketball', 'tennis', 'padel']
console.log(sportsWithVolleyball);  // ['soccer', 'basketball', 'tennis', 'volleyball']
console.log(sports);                // El arreglo original sigue igual.

// Inmutabilidad al quitar el último elemento: slice() no modifica sports.
const lastSport = sports.at(-1);
const sportsWithoutLast = sports.slice(0, -1);
console.log(lastSport);          // 'tennis'
console.log(sportsWithoutLast);  // ['soccer', 'basketball']
console.log(sports);             // ['soccer', 'basketball', 'tennis']
