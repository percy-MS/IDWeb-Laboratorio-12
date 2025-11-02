function mostrarDatos(nombre, edad, ...hobbies) {
    console.log(`Nombre: ${nombre}`);
    console.log(`Edad: ${edad}`);
    console.log(`Hobbies: ${hobbies.length > 0 ? hobbies.join(", ") : "Sin hobbies"}`);
}

console.log("--- Persona 1 ---");
mostrarDatos("Juan", 25, "programar", "leer", "videojuegos");

console.log("\n--- Persona 2 ---");
mostrarDatos("María", 30, "pintar", "viajar");

console.log("\n--- Persona 3 ---");
mostrarDatos("Carlos", 28, "música", "deporte", "cocinar", "fotografía");

console.log("\n--- Persona 4 ---");
mostrarDatos("Ana", 22);