// Utiliza el array para crear dinamicamente una lista ul > li de elementos en el div de html con el atributo data-function="printHere".

const places = ['Gondor', 'Mordor', 'Rivendel', 'La Comarca', 'Nümenor'];

// 1) Seleccionamos el div objetivo con el atributo data-function="printHere"
const printHereDiv = document.querySelector('div[data-function="printHere"]'); // selector de atributo

if (printHereDiv) {
  // 2) Creamos la lista <ul>
  const placesUl = document.createElement('ul'); // creamos lista vacía

  // 3) Recorremos el array y creamos un <li> por cada lugar
  places.forEach(place => {
    const li = document.createElement('li');
    li.textContent = place;
    placesUl.appendChild(li); // añadimos el li a la ul
  });

  // 4) Insertamos la ul dentro del div seleccionado
  printHereDiv.appendChild(placesUl); // ul como hijo del div
}
