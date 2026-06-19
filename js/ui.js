/** @format */ // Indicador para herramientas de formateo (no cambia ejecución)

// Función que actualiza el contador de productos en la nav
export const actualizarContador = (carrito) => {
  // exporta la función `actualizarContador` que recibe `carrito`
  const contador = document.getElementById("contador-carrito"); // obtiene el elemento DOM con id 'contador-carrito'
  if (contador) {
    // comprueba que el elemento exista en la página
    contador.textContent = carrito.length; // asigna al texto del contador la cantidad de elementos en 'carrito'
  }
};

// Esta función les puede servir para cuando agreguen librerías
export const mostrarMensaje = (texto) => {
  // exporta la función `mostrarMensaje` que recibe un `texto`
  alert(texto); // muestra una alerta del navegador con el `texto` proporcionado
};
