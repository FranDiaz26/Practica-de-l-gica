// Ejercicio 10: divisible por 2, 3, 5 o 7 (alcanza con comprobar uno)

const texto = prompt("Ingresá un número:");
const n = Number(texto);

if (texto === null || texto.trim() === "") {
  console.log("Tenés que ingresar un número.");
} else if (isNaN(n)) {
  console.log("El valor ingresado no es un número.");
} else if (n % 2 === 0) {
  console.log("El " + n + " es divisible por 2.");
} else if (n % 3 === 0) {
  console.log("El " + n + " es divisible por 3.");
} else if (n % 5 === 0) {
  console.log("El " + n + " es divisible por 5.");
} else if (n % 7 === 0) {
  console.log("El " + n + " es divisible por 7.");
} else {
  console.log("El " + n + " no es divisible por 2, 3, 5 ni 7.");
}