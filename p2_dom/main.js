// EJERCICIO 2: Inserciones y eliminaciones dinámicas en el DOM con createElement, appendChild, insertBefore y querySelectorAll.

// 1.1 Inserta dinamicamente en un html un div vacio con javascript.
const emptyDiv = document.createElement('div'); // crea un <div>
document.body.appendChild(emptyDiv); // lo añade al final del body

// 1.2 Inserta dinamicamente en un html un div que contenga una p con javascript.
const divWithP = document.createElement('div');
const pInside = document.createElement('p');
pInside.textContent = 'Soy un párrafo dentro de un div'; // texto de ejemplo
divWithP.appendChild(pInside); // mete la p dentro del div
document.body.appendChild(divWithP); // añade el div al body

// 1.3 Inserta dinamicamente en un html un div que contenga 6 p utilizando un loop con javascript.
const divWithSixP = document.createElement('div');
for (let i = 1; i <= 6; i++) {
  const p = document.createElement('p');
  p.textContent = `Párrafo nº ${i}`;
  divWithSixP.appendChild(p);
}
document.body.appendChild(divWithSixP);

// 1.4 Inserta dinamicamente con javascript en un html una p con el texto 'Soy dinámico!'.
const dynamicP = document.createElement('p');
dynamicP.textContent = 'Soy dinámico!';
document.body.appendChild(dynamicP);

// 1.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.
const h2InsertHere = document.querySelector('h2.fn-insert-here');
if (h2InsertHere) {
  h2InsertHere.textContent = 'Wubba Lubba dub dub';
}

// 1.6 Basandote en el siguiente array crea una lista ul > li con los textos del array.
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];

const ul = document.createElement('ul');
for (const app of apps) {
  const li = document.createElement('li');
  li.textContent = app;
  ul.appendChild(li);
}
document.body.appendChild(ul);

// 1.7 Elimina todos los nodos que tengan la clase .fn-remove-me
const toRemove = document.querySelectorAll('.fn-remove-me'); // NodeList de elementos a eliminar
toRemove.forEach(el => el.remove()); // remove() de cada nodo

// 1.8 Inserta una p con el texto 'Voy en medio!' entre los dos div. 
// (los dos primeros <div> están seguidos en el HTML)
const allDivs = document.querySelectorAll('div');
const firstDiv = allDivs[0];
const secondDiv = allDivs[1];

const middleP = document.createElement('p');
middleP.textContent = 'Voy en medio!';

// insertamos middleP antes del segundo div, con el mismo padre de los dos div
secondDiv.parentNode.insertBefore(middleP, secondDiv);

// 1.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase .fn-insert-here
const divsInsertHere = document.querySelectorAll('div.fn-insert-here');
divsInsertHere.forEach(div => {
  const p = document.createElement('p');
  p.textContent = 'Voy dentro!';
  div.appendChild(p);
});
