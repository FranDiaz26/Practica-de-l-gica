// Ejercicio 6: el mayor de dos números

const textoA = prompt("Ingresá el primer número:");
const textoB = prompt("Ingresá el segundo número:");

const a = Number(textoA);
const b = Number(textoB);

if (textoA === null || textoB === null || textoA.trim() === "" || textoB.trim() === "") {
  console.log("Tenés que ingresar los dos números.");
} else if (isNaN(a) || isNaN(b)) {
  console.log("Alguno de los valores no es un número.");
} else if (a > b) {
  console.log("El " + a + " es el número más grande");
} else if (b > a) {
  console.log("El " + b + " es el número más grande");
} else {
  console.log("Los dos números son iguales (" + a + ")");
}