/** @format */

// Importar la función que obtiene el carrito desde el almacenamiento local
import { obtenerCarrito } from "./storage.js";

// Importar la función que actualiza el contador del carrito en la interfaz
import { actualizarContador } from "./ui.js";

// Esperar a que el contenido del DOM se cargue completamente
document.addEventListener("DOMContentLoaded", () => {
  // Obtener el carrito guardado en el almacenamiento local
  const carrito = obtenerCarrito();
  // Actualizar el contador del carrito en la interfaz con los datos obtenidos
  actualizarContador(carrito);
});
