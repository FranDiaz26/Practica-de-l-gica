// Ejercicio 8: divisible por 2

const texto = prompt("Ingresá un número:");
const n = Number(texto);

if (texto === null || texto.trim() === "") {
  console.log("Tenés que ingresar un número.");
} else if (isNaN(n)) {
  console.log("El valor ingresado no es un número.");
} else if (n % 2 === 0) {
  console.log("El " + n + " es divisible por 2.");
} else {
  console.log("El " + n + " no es divisible por 2.");
}