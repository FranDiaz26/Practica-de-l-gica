// Ejercicio 7: el mayor de tres números

const textoA = prompt("Ingresá el primer número:");
const textoB = prompt("Ingresá el segundo número:");
const textoC = prompt("Ingresá el tercer número:");

const a = Number(textoA);
const b = Number(textoB);
const c = Number(textoC);

if (
  textoA === null || textoB === null || textoC === null ||
  textoA.trim() === "" || textoB.trim() === "" || textoC.trim() === ""
) {
  console.log("Tenés que ingresar los tres números.");
} else if (isNaN(a) || isNaN(b) || isNaN(c)) {
  console.log("Alguno de los valores no es un número.");
} else {
  // Se parte suponiendo que el primero es el mayor y se corrige si hace falta
  let mayor = a;
  if (b > mayor) {
    mayor = b;
  }
  if (c > mayor) {
    mayor = c;
  }
  console.log("El " + mayor + " es el número más grande");
}