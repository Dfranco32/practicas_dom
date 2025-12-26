// EJERCICIO 3: Listas dinámicas, eliminación de nodos y tarjetas con botones usando createElement, appendChild, remove e insertBefore.

// 1.1 Basandote en el array siguiente, crea una lista ul > li dinámicamente en el html que imprima cada uno de los paises.
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];

const countriesUl = document.createElement('ul'); // creamos la lista
countries.forEach(country => {
  const li = document.createElement('li');
  li.textContent = country;
  countriesUl.appendChild(li);
});
document.body.appendChild(countriesUl); // añadimos la ul al body


// 1.2 Elimina el elemento que tenga la clase .fn-remove-me.
const toRemove = document.querySelector('.fn-remove-me');
if (toRemove) {
  toRemove.remove(); // elimina el nodo del DOM
}


// 1.3 Utiliza el array para crear dinamicamente una lista ul > li de elementos en el div de html con el atributo data-function="printHere".
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];

const printHereDiv = document.querySelector('div[data-function="printHere"]');
if (printHereDiv) {
  const carsUl = document.createElement('ul');
  cars.forEach(car => {
    const li = document.createElement('li');
    li.textContent = car;
    carsUl.appendChild(li);
  });
  printHereDiv.appendChild(carsUl); // ul dentro del div objetivo
}


// 1.4 Crea dinamicamente en el html una serie de divs que contenga un elemento h4 para el titulo y otro elemento img para la imagen.
const countriesCards = [
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5' },
];

const cardsContainer = document.createElement('div'); // contenedor opcional para todas las tarjetas
cardsContainer.id = 'cards-container';

countriesCards.forEach(country => {
  const cardDiv = document.createElement('div');

  const h4 = document.createElement('h4');
  h4.textContent = country.title;

  const img = document.createElement('img');
  img.src = country.imgUrl;
  img.alt = country.title;

  cardDiv.appendChild(h4);
  cardDiv.appendChild(img);

  cardsContainer.appendChild(cardDiv);
});

document.body.appendChild(cardsContainer);


// 1.5 Basandote en el ejercicio anterior. Crea un botón que elimine el último elemento de la serie de divs.
const deleteLastButton = document.createElement('button');
deleteLastButton.textContent = 'Eliminar último país';
document.body.appendChild(deleteLastButton);

deleteLastButton.addEventListener('click', () => {
  const cards = cardsContainer.querySelectorAll('div'); // todos los div hijos (tarjetas) [web:133]
  const lastCard = cards[cards.length - 1];
  if (lastCard) {
    lastCard.remove();
  }
});


// 1.6 Basandote en el ejercicio anterior. Crea un botón para cada uno de los divs que elimine ese mismo elemento del html.
const cardsForButtons = cardsContainer.querySelectorAll('div');

cardsForButtons.forEach(card => {
  const deleteButton = document.createElement('button');
  deleteButton.textContent = 'Eliminar este país';

  deleteButton.addEventListener('click', () => {
    card.remove(); // elimina solo esa tarjeta
  });

  card.appendChild(deleteButton);
});
