function esPar(num) {
    return num % 2 === 0;
}
const numero = prompt("Ingresa un número:");

if (numero === null) {
    console.log("Operación cancelada");
} else if (numero.trim() === "") {
    console.log("Por favor ingresa un número válido");
} else {
    const num = parseInt(numero);
    
    if (isNaN(num)) {
        console.log("Error: Debes ingresar un número válido");
    } else {
        const resultado = esPar(num);
        console.log("=== Ejercicio 03: esPar ===");
        console.log(`Número: ${num}`);
        console.log(`¿Es par? ${resultado}`);
        console.log(resultado ? ` ${num} es PAR` : ` ${num} es IMPAR`);
    }
}   