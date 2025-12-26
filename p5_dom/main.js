// Basandote en el array siguiente, crea una lista ul > li dinámicamente en el html que imprima cada uno de los albums.

const albums = [
  'De Mysteriis Dom Sathanas',
  'Reign of Blood',
  'Ride the Lightning',
  'Painkiller',
  'Iron Fist',
];

// Creamos el elemento <ul>
const albumsUl = document.createElement('ul'); // creamos lista vacía

// Recorremos el array y creamos un <li> por cada álbum
albums.forEach(album => {
  const li = document.createElement('li');
  li.textContent = album; // ponemos el texto del álbum
  albumsUl.appendChild(li); // añadimos el li a la ul
});

// Añadimos la lista al body
document.body.appendChild(albumsUl);
