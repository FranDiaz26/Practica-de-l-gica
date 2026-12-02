// Ejercicio 9: vocales de una frase

const frase = prompt("Escribí una frase:");

if (frase === null || frase.trim() === "") {
  console.log("Tenés que escribir una frase.");
} else {
  let vocales = "";

  // Se recorre la frase letra por letra con length y charAt
  for (let i = 0; i < frase.length; i++) {
    const letra = frase.charAt(i).toLowerCase();
    if (
      letra === "a" || letra === "e" || letra === "i" || letra === "o" || letra === "u" ||
      letra === "á" || letra === "é" || letra === "í" || letra === "ó" || letra === "ú"
    ) {
      vocales += frase.charAt(i);
    }
  }

  if (vocales === "") {
    console.log("La frase no tiene vocales.");
  } else {
    console.log(vocales);
  }
}