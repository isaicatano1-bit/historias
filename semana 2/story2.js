// =======================
// TASK 1: OBJETOS PRODUCTOS
// =======================

let productos = [
    { id: 1, nombre: "Laptop", precio: 2500 },
    { id: 2, nombre: "Mouse", precio: 50 },
    { id: 3, nombre: "Teclado", precio: 100 }
];

// =======================
// TASK 2: USO DE SET
// =======================

let numeros = new Set([1, 2, 2, 3, 4, 4, 5]);

console.log("Set sin duplicados:", numeros);

// Agregar número
numeros.add(6);

// Verificar si existe
console.log("¿Existe el 3?", numeros.has(3));

// Eliminar número
numeros.delete(2);

// Recorrer Set
console.log("Recorriendo Set:");
for (let num of numeros) {
    console.log(num);
}

// =======================
// TASK 3: CREACIÓN DE MAP
// =======================

let categorias = new Map();

categorias.set("Tecnología", "Laptop");
categorias.set("Accesorios", "Mouse");
categorias.set("Periféricos", "Teclado");

// =======================
// TASK 4: ITERACIONES
// =======================

// for...in (objetos)
console.log("Productos:");
for (let i in productos) {
    console.log(productos[i]);
}

// for...of (Set)
console.log("Set:");
for (let num of numeros) {
    console.log(num);
}

// forEach (Map)
console.log("Map:");
categorias.forEach((valor, clave) => {
    console.log(`Categoría: ${clave} - Producto: ${valor}`);
});

// =======================
// TASK 5: VALIDACIONES
// =======================

function validarProducto(producto) {
    if (
        typeof producto.id !== "number" ||
        typeof producto.nombre !== "string" ||
        typeof producto.precio !== "number" ||
        producto.nombre === "" ||
        producto.precio < 0
    ) {
        return false;
    }
    return true;
}

// Pruebas
console.log("Validación de productos:");

for (let producto of productos) {
    if (validarProducto(producto)) {
        console.log("✅ Producto válido:", producto);
    } else {
        console.log("❌ Producto inválido:", producto);
    }
}