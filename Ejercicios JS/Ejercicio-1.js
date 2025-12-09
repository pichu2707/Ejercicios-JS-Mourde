// 1. Escribe un comentario en una línea.
// Este es el comentario de una linea
// 2. Escribe un comentario en varias línea.
/**
 * Este es el comentario de 
 * varias lineas en JS
 */
// 3. Declara variables con valores asociados a todos los datos de tipo primitivos.

let cadena = 'esto es un string';
let numero = 9;
let booleano = true;
let nulled = null
let indefinido = undefined;
let simbolo = Symbol
let numerosAltos = BigInt(51651351321635161651684651651308546184638140543843864638)

// let suma = 5+2;
// let resta = 5-2;
// let multiplicacion = 5*2;
// let division = 6/2;
// let resto = 5%2;
// let exponente = 8**2;
// 4. Imprime por consola el valor de todas las variables.

console.log( cadena );
console.log( numero );
console.log( booleano );
console.log( nulled ); 
console.log( indefinido ); 
console.log( simbolo ); 
console.log( numerosAltos ); 
// 5. Imprime por consola el tipo de todas las variables.
console.log(typeof( string ));
console.log(typeof( numero ));
console.log(typeof( boolean ));
console.log(typeof( nulled ));
console.log(typeof( indefinido ));
console.log(typeof( simbolo ));
console.log(typeof( numerosAltos ));

// 6. A continuación, modifica los valores de las variables por otros del mismo tipo.

cadena = 'esto es otro string';
numero = 19;
booleano = true;
numerosAltos = BigInt(68146483854316854136841368413843684316846835413541684636843604645)

console.log(cadena)
// 7. A continuación, modifica los valores de las variables por otros de distinto tipo.

cadena = 19;
numero = 'esto es otro string';
booleano = BigInt(68146483854316854136841368413843684316846835413541684636843604645);
numerosAltos = false

// 8. Declara constantes con valores asociados a todos los tipos de datos primitivos.

const cadena1 = 'esto es un string nuevo con const';
const numero1 = 9;
const booleano1 = true;
const nulled1 = null
const indefinido1= undefined;
const simbolo1 = Symbol
const numerosAltos1 = BigInt(684842684386413864164454654645)

// 9. A continuación, modifica los valores de las constantes.
// 10. Comenta las lÃ­neas que produzcan algún tipo de error al ejecutarse.

//const cadena1 = 'esto es un string nuevo';
//const numero1 = 9;
//const booleano1 = true;
//const nulled1 = null
//const indefinido1= undefined;
//const simbolo1 = Symbol
//const numerosAltos1 = BigInt(684842684386413864164454654645)
