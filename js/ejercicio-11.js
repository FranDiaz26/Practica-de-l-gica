// Ejercicio 11: indicar por cuáles de 2, 3, 5 y 7 es divisible

const textoN = prompt("Ingresá un número:");
const n = Number(textoN);

if (textoN === null || textoN.trim() === "") {
  console.log("Tenés que ingresar un número.");
} else if (isNaN(n)) {
  console.log("El valor ingresado no es un número.");
} else {
  const por2 = n % 2 === 0;
  const por3 = n % 3 === 0;
  const por5 = n % 5 === 0;
  const por7 = n % 7 === 0;

  // Se cuenta cuántos divisores tiene para saber dónde poner las comas y la "y"
  let restantes = 0;
  if (por2) { restantes++; }
  if (por3) { restantes++; }
  if (por5) { restantes++; }
  if (por7) { restantes++; }

  if (restantes === 0) {
    console.log("El " + n + " no es divisible por 2, 3, 5 ni 7.");
  } else {
    let texto = "";

    if (por2) {
      texto += "por 2";
      restantes--;
      if (restantes > 1) { texto += ", "; } else if (restantes === 1) { texto += " y "; }
    }
    if (por3) {
      texto += "por 3";
      restantes--;
      if (restantes > 1) { texto += ", "; } else if (restantes === 1) { texto += " y "; }
    }
    if (por5) {
      texto += "por 5";
      restantes--;
      if (restantes > 1) { texto += ", "; } else if (restantes === 1) { texto += " y "; }
    }
    if (por7) {
      texto += "por 7";
    }

    console.log("El " + n + " es divisible " + texto + ".");
  }
}