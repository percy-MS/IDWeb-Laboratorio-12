function ejecutarOperacion(fn, x, y) {
    return fn(x, y);
}

const sumar = (a, b) => a + b;
const restar = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => b !== 0 ? a / b : "Error: no se puede dividir por 0";
const potencia = (a, b) => a ** b;

console.log(`Sumar: ${ejecutarOperacion(sumar, 10, 5)}`);             
console.log(`Restar: ${ejecutarOperacion(restar, 10, 5)}`);            
console.log(`Multiplicar: ${ejecutarOperacion(multiplicar, 10, 5)}`); 
console.log(`Dividir: ${ejecutarOperacion(dividir, 10, 5)}`);      
console.log(`Potencia: ${ejecutarOperacion(potencia, 2, 8)}`);       
console.log(`Dividir por 0: ${ejecutarOperacion(dividir, 10, 0)}`);   