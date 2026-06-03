// Validar nombre
let nombre = "";
while (nombre === "" || nombre === null) {
    nombre = prompt("Ingresa tu nombre:");
    if (nombre === "" || nombre === null) {
        alert("❌ Error: Debes ingresar un nombre válido.");
    }
}

// Validar edad (incluye que no sea negativa)
let edad = "";
while (isNaN(edad) || edad === "" || edad === null || Number(edad) < 0) {
    edad = prompt("Ingresa tu edad:");
    
    if (edad === "" || edad === null) {
        alert("❌ Error: Debes ingresar una edad.");
    } else if (isNaN(edad)) {
        alert("❌ Error: La edad debe ser un número.");
    } else if (Number(edad) < 0) {
        alert("❌ Error: La edad no puede ser negativa.");
    }
}

edad = Number(edad);

// Condicionales y mensajes dinámicos
if (edad < 18) {
    alert("Hola " + nombre + ", eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!");
} else {
    alert("Hola " + nombre + ", eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!");
}