function acumulador(valorInicial) {
    let total = valorInicial;

    return function(valor) {
        total += valor;
        return total;
    };
}

const acum1 = acumulador(0);
const acum2 = acumulador(100);

console.log(`Acumulador 1 - Valor inicial: 0`);
console.log(`Sumar 5: ${acum1(5)}`);     
console.log(`Sumar 10: ${acum1(10)}`);  
console.log(`Sumar 3: ${acum1(3)}`);      

console.log(`\nAcumulador 2 - Valor inicial: 100`);
console.log(`Sumar 20: ${acum2(20)}`);   
console.log(`Sumar 30: ${acum2(30)}`);  
console.log(`Sumar 50: ${acum2(50)}`);  