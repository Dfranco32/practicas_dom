// 1.1 Usa querySelector para mostrar por consola el botón con la clase .showme
const buttonShowMe = document.querySelector('.showme');
console.log(buttonShowMe); // primer elemento que coincide con .showme

// 1.2 Usa querySelector para mostrar por consola el h1 con el id #pillado
const h1Pillado = document.querySelector('#pillado');
console.log(h1Pillado); // primer elemento que coincide con #pillado

// 1.3 Usa querySelector para mostrar por consola todos los p
const allParagraphs = document.querySelectorAll('p'); // devuelve un NodeList con todos los <p>
console.log(allParagraphs);

// 1.4 Usa querySelector para mostrar por consola todos los elementos con la clase .pokemon
const allPokemons = document.querySelectorAll('.pokemon'); // todos los elementos con clase .pokemon
console.log(allPokemons);

// 1.5 Usa querySelector para mostrar por consola todos los elementos con el atributo data-function="testMe".
const allTestMe = document.querySelectorAll('[data-function="testMe"]'); // selector de atributo data-
console.log(allTestMe);

// 1.6 Usa querySelector para mostrar por consola el 3 personaje con el atributo data-function="testMe".
const thirdTestMe = allTestMe[2]; // índice 2 = tercer elemento del NodeList
console.log(thirdTestMe);
