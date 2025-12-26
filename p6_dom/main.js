// Dado el siguiente HTML: Elimina el elemento que tenga la clase .fn-remove-me.

const elementToRemove = document.querySelector('.fn-remove-me'); // selecciona el primer elemento con esa clase

if (elementToRemove) {
  elementToRemove.remove(); // elimina el elemento del DOM
}
