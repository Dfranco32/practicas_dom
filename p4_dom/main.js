// 1.1 Añade un botón a tu html con el id btnToClick y en tu javascript añade el evento click que ejecute un console log con la información del evento del click.

// Seleccionamos el botón
const btnToClick = document.querySelector('#btnToClick');

// Añadimos el listener de click
btnToClick.addEventListener('click', event => {
  console.log('Click en el botón:', event); // muestra el objeto del evento
});


// 1.2 Añade un evento 'focus' que ejecute un console.log con el valor del input.

// Seleccionamos el input con la clase .focus
const focusInput = document.querySelector('.focus');

focusInput.addEventListener('focus', event => {
  // El valor actual del input se obtiene con event.target.value
  console.log('Focus valor input:', event.target.value);
});


// 1.3 Añade un evento 'input' que ejecute un console.log con el valor del input.

// Seleccionamos el input con la clase .value
const valueInput = document.querySelector('.value');

// El evento 'input' se dispara cada vez que cambia el valor (mientras se escribe)
valueInput.addEventListener('input', event => {
  console.log('Input valor actual:', event.target.value);
});
