// ================================
// TASK 1 — Variables globales
// ================================

const API_URL = "https://jsonplaceholder.typicode.com/posts";

// Arreglo donde guardamos los productos en memoria
let productos = [];

// ID que se incrementa con cada producto nuevo
let nextId = 1;


// ================================
// TASK 4 — Local Storage
// ================================

// Guarda el arreglo en el navegador
function guardarStorage() {
  localStorage.setItem("productos", JSON.stringify(productos));
}

// Carga los productos guardados (o devuelve un arreglo vacío)
function cargarStorage() {
  const datos = localStorage.getItem("productos");
  return datos ? JSON.parse(datos) : [];
}


// ================================
// TASK 2 — Validación y mensajes
// ================================

// Muestra un mensaje debajo del formulario
function mostrarMensaje(texto, color) {
  const mensaje = document.getElementById("mensaje");
  mensaje.textContent = texto;
  mensaje.style.color = color;
}

// Revisa que el nombre y precio no estén vacíos
function validar(nombre, precio) {
  if (!nombre) {
    mostrarMensaje("⚠️ Escribe el nombre del producto.", "red");
    return false;
  }
  if (!precio || isNaN(precio) || Number(precio) < 0) {
    mostrarMensaje("⚠️ Escribe un precio válido.", "red");
    return false;
  }
  return true;
}


// ================================
// TASK 3 — Manipulación del DOM
// ================================

// Crea y agrega un <li> a la lista
function agregarAlDOM(producto) {
  const lista = document.getElementById("listaProductos");

  const li = document.createElement("li");
  li.setAttribute("data-id", producto.id);

  // Parte izquierda: info del producto
  const info = document.createElement("div");
  info.className = "info";
  info.innerHTML = `
    <div class="nombre">${producto.nombre}</div>
    <div class="precio">$${Number(producto.precio).toFixed(2)}</div>
    <div class="descripcion">${producto.descripcion}</div>
  `;

  // Botón eliminar
  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "🗑️ Eliminar";
  btnEliminar.addEventListener("click", function () {
    eliminarProducto(producto.id, li);
  });

  li.appendChild(info);
  li.appendChild(btnEliminar);
  lista.appendChild(li); // appendChild para agregar al DOM
}

// Elimina el producto del arreglo, del DOM y del storage
function eliminarProducto(id, li) {
  // Quitar del arreglo
  productos = productos.filter(function (p) {
    return p.id !== id;
  });

  // Quitar del DOM con removeChild
  document.getElementById("listaProductos").removeChild(li);

  // Actualizar storage
  guardarStorage();

  mostrarMensaje("🗑️ Producto eliminado.", "gray");

  // Task 5 — DELETE a la API
  apiDelete(id);
}


// ================================
// TASK 5 — Fetch API (CRUD)
// ================================

// GET — obtener datos del servidor
async function apiGet() {
  const caja = document.getElementById("respuestaApi");
  caja.textContent = "Cargando...";

  try {
    const respuesta = await fetch(API_URL + "?_limit=3");
    const datos = await respuesta.json();

    caja.textContent = "GET ✓ — Datos recibidos:\n" + JSON.stringify(datos, null, 2);
    console.log("GET:", datos);

  } catch (error) {
    caja.textContent = "GET ✗ — Error: " + error.message;
    console.error("Error GET:", error);
  }
}

// POST — enviar un producto nuevo al servidor
async function apiPost(producto) {
  try {
    const respuesta = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: producto.nombre, body: producto.descripcion, userId: 1 })
    });

    const datos = await respuesta.json();
    console.log("POST ✓:", datos);

  } catch (error) {
    console.error("Error POST:", error);
  }
}

// DELETE — eliminar un producto del servidor
async function apiDelete(id) {
  try {
    // JSONPlaceholder solo tiene IDs del 1 al 100
    const idApi = (id % 100) || 1;

    const respuesta = await fetch(API_URL + "/" + idApi, {
      method: "DELETE"
    });

    console.log("DELETE ✓ — id:", id, "| Status:", respuesta.status);

  } catch (error) {
    console.error("Error DELETE:", error);
  }
}


// ================================
// EVENTO — Botón Agregar
// ================================

document.getElementById("btnAgregar").addEventListener("click", async function () {
  const nombre      = document.getElementById("inputNombre").value.trim();
  const precio      = document.getElementById("inputPrecio").value.trim();
  const descripcion = document.getElementById("inputDescripcion").value.trim();

  // Task 2 — Validar antes de continuar
  if (!validar(nombre, precio)) return;

  // Crear objeto producto
  const producto = {
    id: nextId++,
    nombre: nombre,
    precio: Number(precio),
    descripcion: descripcion
  };

  // Task 3 — Agregar al DOM
  productos.push(producto);
  agregarAlDOM(producto);

  // Task 4 — Guardar en localStorage
  guardarStorage();

  // Mensaje de éxito y limpiar formulario
  mostrarMensaje("✅ Producto agregado correctamente.", "green");
  document.getElementById("inputNombre").value      = "";
  document.getElementById("inputPrecio").value      = "";
  document.getElementById("inputDescripcion").value = "";

  // Task 5 — POST a la API
  await apiPost(producto);
});


// ================================
// EVENTO — Botón Sincronizar
// ================================

document.getElementById("btnSincronizar").addEventListener("click", function () {
  apiGet();
});


// ================================
// TASK 4 — Cargar al iniciar
// ================================

// Al abrir la página, recuperar productos guardados y mostrarlos
productos = cargarStorage();

if (productos.length > 0) {
  // Ajustar el nextId para no repetir IDs
  nextId = Math.max(...productos.map(function (p) { return p.id; })) + 1;

  // Renderizar cada producto guardado
  productos.forEach(function (p) {
    agregarAlDOM(p);
  });
}