/** @format */

// Importar la función que obtiene el carrito desde el almacenamiento local
import { obtenerCarrito } from "./storage.js";
// Importar las funciones para eliminar un producto o vaciar todo el carrito
import { eliminarProducto, vaciarCarrito } from "./funcionesCarrito.js";
// Importar la función que actualiza el contador en la interfaz
import { actualizarContador } from "./ui.js";

// Función que renderiza el contenido del carrito en la página
const renderizarCarrito = () => {
  // Obtener el carrito guardado en localStorage
  const carrito = obtenerCarrito();
  // Actualizar el contador del carrito en la interfaz
  actualizarContador(carrito);

  // Obtener el contenedor donde se mostrarán los productos del carrito
  const contenedor = document.getElementById("contenedor-carrito");
  // Obtener el contenedor donde se colocarán los botones de acción
  const divAcciones = document.getElementById("acciones-carrito");

  // Limpiar el contenido actual del contenedor de productos
  contenedor.innerHTML = "";
  // Limpiar el contenido actual del contenedor de acciones
  divAcciones.innerHTML = "";

  // Si el carrito está vacío, mostrar un mensaje y terminar la función
  if (!carrito.length) {
    const mensaje = document.createElement("p");
    mensaje.classList.add("mensaje-carrito-vacio");
    mensaje.textContent = "Tu carrito esta vacio ";

    contenedor.appendChild(mensaje);
    return;
  }

  // Si hay productos, recorrer cada uno y crear su tarjeta en el DOM
  carrito.forEach((producto, index) => {
    // Crear la tarjeta que agrupa la información del producto
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("card");

    // Crear la imagen del producto y asignarle su ruta y texto alternativo
    const img = document.createElement("img");
    img.src = `../${producto.image}`;
    img.alt = producto.title;

    // Crear el título del producto
    const titulo = document.createElement("h3");
    titulo.textContent = producto.title;

    // Crear el párrafo que muestra el precio del producto
    const precio = document.createElement("p");
    precio.textContent = `$${producto.price}`;

    // Crear el botón que eliminará este producto del carrito
    const btnEliminar = document.createElement("button");
    btnEliminar.classList.add("btn");
    btnEliminar.classList.add("btn-eliminar-carrito");
    btnEliminar.textContent = "Eliminar producto";

    // Añadir el evento click al botón de eliminar
    btnEliminar.addEventListener("click", () => {
      eliminarProducto(index);
      renderizarCarrito();
    });

    // Agregar los elementos creados a la tarjeta
    tarjeta.appendChild(img);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(precio);
    tarjeta.appendChild(btnEliminar);

    // Insertar la tarjeta en el contenedor principal del carrito
    contenedor.appendChild(tarjeta);
  });

  // Crear el botón para vaciar todo el carrito
  const btnVaciar = document.createElement("button");
  btnVaciar.classList.add("btn");
  btnVaciar.classList.add("btn-vaciar-carrito");
  btnVaciar.textContent = "Vaciar carrito";

  // Añadir evento click al botón de vaciar carrito
  btnVaciar.addEventListener("click", () => {
    vaciarCarrito();
    renderizarCarrito();
  });

  // Agregar el botón de vaciar carrito al contenedor de acciones
  divAcciones.appendChild(btnVaciar);
};

// Ejecutar renderizarCarrito cuando el DOM ya esté cargado
document.addEventListener("DOMContentLoaded", () => {
  renderizarCarrito();
});
