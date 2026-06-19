/** @format */

// Importar la función para agregar productos al carrito desde funcionesCarrito.js
import { agregarAlCarrito } from "./funcionesCarrito.js";

// Importar la función para obtener el carrito del almacenamiento local
import { obtenerCarrito } from "./storage.js";

// Importar la función para actualizar el contador del carrito en la interfaz
import { actualizarContador } from "./ui.js";

//  Función que se encarga de renderizar (mostrar) todas las tarjetas de productos en la página
const renderizarProductos = () => {
  // Obtener el elemento del DOM donde se mostrarán las tarjetas de productos
  const contenedor = document.getElementById("contenedor-tarjetas");

  // Hacer una petición fetch al archivo JSON con los datos de productos
  fetch("./datos/productos.json")
    // Convertir la respuesta a formato JSON
    .then((response) => response.json())
    // Una vez obtenidos los datos, recorrer cada producto del array
    .then((data) =>
      data.forEach((producto) => {
        // Crear un elemento article para cada tarjeta de producto
        const tarjeta = document.createElement("article");
        // Agregar las clases de Bootstrap 'card' y 'text-dark' para estilar la tarjeta
        tarjeta.classList.add("card", "text-dark");

        // Crear un elemento img para mostrar la imagen del producto
        const img = document.createElement("img");
        // Establecer la ruta de la imagen del producto (img property del JSON)
        img.src = `./${producto.image}`;
        // Establecer texto alternativo para la imagen (accesibilidad)
        img.alt = producto.title;

        // Crear un elemento h3 para el título del producto
        const titulo = document.createElement("h3");
        // Insertar el nombre del producto como contenido del h3
        titulo.textContent = producto.title;

        // Crear un elemento p para mostrar la descripción del producto
        const descripcion = document.createElement("p");
        // Insertar la descripción que viene del JSON
        descripcion.textContent = producto.description;
        descripcion.classList.add("descripcion-producto");

        // Crear un elemento p (párrafo) para mostrar el precio
        const precio = document.createElement("p");
        // Insertar el precio formateado con símbolo de dólar
        precio.textContent = `$${producto.price}`;

        // Crear un elemento button para agregar el producto al carrito
        const boton = document.createElement("button");
        // Agregar clases de Bootstrap para estilar el botón (btn, fondo secundario, texto oscuro)
        boton.classList.add("btn", "bg-secondary", "text-dark");
        // Establecer el texto que se mostrará en el botón
        boton.textContent = "Agregar al carrito";

        // Añadir un evento click al botón que ejecutará la función agregarAlCarrito cuando se haga clic
        boton.addEventListener("click", () => {
          // Pasar el objeto producto completo a la función agregarAlCarrito
          agregarAlCarrito(producto);
        });

        // Agregar la imagen como primer hijo de la tarjeta
        tarjeta.appendChild(img);
        // Agregar el título como segundo hijo de la tarjeta
        tarjeta.appendChild(titulo);
        // Agregar la descripción como tercer hijo de la tarjeta
        tarjeta.appendChild(descripcion);
        // Agregar el precio como cuarto hijo de la tarjeta
        tarjeta.appendChild(precio);
        // Agregar el botón como quinto hijo de la tarjeta
        tarjeta.appendChild(boton);

        // Insertar la tarjeta completa en el contenedor del DOM
        contenedor.appendChild(tarjeta);
      }),
    )
    // Si hay un error en la petición fetch, capturarlo e imprimirlo en la consola
    .catch((error) => console.log(error));
};

// Escuchar el evento DOMContentLoaded que se ejecuta cuando el HTML se carga completamente
document.addEventListener("DOMContentLoaded", () => {
  // Obtener el carrito guardado en el almacenamiento local
  const carrito = obtenerCarrito();
  // Actualizar el contador en la interfaz con la cantidad de productos del carrito
  actualizarContador(carrito);
  // Llamar a la función para renderizar todas las tarjetas de productos
  renderizarProductos();
});
