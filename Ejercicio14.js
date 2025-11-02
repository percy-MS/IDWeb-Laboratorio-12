function operacionesMatematicas() {
    const sumar = (a, b) => a + b;
    const restar = (a, b) => a - b;
    const multiplicar = (a, b) => a * b;
    const dividir = (a, b) => b !== 0 ? a / b : "Error: no se puede dividir por 0";

    return {
        sumar,
        restar,
        multiplicar,
        dividir
    };
}

const operaciones = operacionesMatematicas();
console.log(`Sumar: 10 + 5 = ${operaciones.sumar(10, 5)}`);
console.log(`Restar: 10 - 5 = ${operaciones.restar(10, 5)}`);
console.log(`Multiplicar: 10 * 5 = ${operaciones.multiplicar(10, 5)}`);
console.log(`Dividir: 10 / 5 = ${operaciones.dividir(10, 5)}`); 
console.log(`Dividir por 0: 10 / 0 = ${operaciones.dividir(10, 0)}`);