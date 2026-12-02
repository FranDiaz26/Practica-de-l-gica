# Conceptos JS · TP1

Trabajo práctico del **Módulo 2** de RollingCode School (Full Stack). Resolución de los ejercicios 6 al 11 del TP1 de JavaScript.

**Autor:** Francisco Exequiel Díaz

## Objetivo

Comprender la sintaxis básica de JavaScript y el rol de las variables y los tipos de datos como base para resolver problemas lógicos.

## Temario aplicado

El trabajo se resolvió con los contenidos vistos en clase:

- **Sintaxis y entorno:** escritura de código JS y su ejecución en el navegador.
- **Variables:** `let` para valores que cambian y `const` para valores constantes.
- **Tipos de datos primitivos:** texto (`string`), números (`number`) y booleanos (`boolean`).
- **Operadores aritméticos:** en particular `%` (resto) para saber si un número es divisible.
- **Operadores de comparación:** `>`, `<`, `===`.
- **Condicionales:** `if / else if / else`.
- **Operadores lógicos:** `||` (OR), para combinar condiciones.

Según la consigna, todos los ejercicios se resuelven con variables y condicionales, y la salida se muestra con la técnica que prefiramos (en este caso `console.log`).

> **Nota sobre el ejercicio 9:** para recorrer la frase letra por letra se usa un bucle `for` junto con `length` y `charAt`, ya que la consigna pide expresamente esas herramientas y no se puede revisar una frase de largo variable solo con condicionales.

## Estructura del proyecto

```
index.html
css/
  style.css
js/
  ejercicio/
    ejercicio-6.js
    ejercicio-7.js
    ejercicio-8.js
    ejercicio-9.js
    ejercicio-10.js
    ejercicio-11.js
README.md
```

## Cómo ejecutarlo

1. Abrir `index.html` en el navegador.
2. Abrir la consola con **F12** (pestaña *Console*).
3. Ingresar los datos que se piden en los cuadros de diálogo (`prompt`). El resultado aparece en la consola.

El `index.html` carga un solo ejercicio a la vez. Para probar otro, se cambia el número en la línea del script y se recarga la página:

```html
<script src="./js/ejercicio/ejercicio-6.js"></script>
```

Por ejemplo, para el ejercicio 7 queda `./js/ejercicio/ejercicio-7.js`.

## Ejercicios

### Ejercicio 6 · El mayor de dos números

**Consigna:** Pedir dos números y escribir cuál es el mayor.

**Ejemplo:** `input: 15, 3` → `El 15 es el número más grande`

**Conceptos usados:** `let`/`const`, operadores de comparación, `if / else if / else`, operadores lógicos (`||`).

```javascript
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
```

### Ejercicio 7 · El mayor de tres números

**Consigna:** Pedir tres números y escribir cuál es el mayor.

**Ejemplo:** `input: 15, 3, 9` → `El 15 es el número más grande`

**Conceptos usados:** `let`/`const`, operadores de comparación, `if` encadenados, operadores lógicos (`||`).

```javascript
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
```

### Ejercicio 8 · Divisible por 2

**Consigna:** Pedir un número y decir si es divisible por 2.

**Ejemplo:** `input: 10` → `El 10 es divisible por 2.` / `input: 15` → `El 15 no es divisible por 2.`

**Conceptos usados:** `const`, operador aritmético `%` (resto), comparación `===`, `if / else`.

```javascript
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
```

### Ejercicio 9 · Vocales de una frase

**Consigna:** Pedir una frase y escribir las vocales que aparecen.

**Ejemplo:** `input: Hola mundo` → `oauo`

**Conceptos usados:** `let`/`const`, `length`, `charAt`, operadores lógicos (`||`), `if`, bucle `for`.

```javascript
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
```

### Ejercicio 10 · Divisible por 2, 3, 5 o 7

**Consigna:** Pedir un número y decir si es divisible por alguno de los cuatro (alcanza con comprobar uno).

**Ejemplo:** `input: 20` → `El 20 es divisible por 2.`

**Conceptos usados:** operador `%`, comparación `===`, `if / else if / else`.

```javascript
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
```

### Ejercicio 11 · Todos los divisores (2, 3, 5 y 7)

**Consigna:** Ampliar el ejercicio anterior indicando por cuáles de los cuatro es divisible (por todos los que corresponda).

**Ejemplo:** `input: 20` → `El 20 es divisible por 2 y por 5.` / `input: 210` → `El 210 es divisible por 2, por 3, por 5 y por 7.`

**Conceptos usados:** `const` con valores booleanos, operador `%`, contadores con `let`, `if` anidados.

```javascript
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
```

## Tecnologías

- HTML5
- Bootstrap 5.3.9 (por CDN)
- JavaScript