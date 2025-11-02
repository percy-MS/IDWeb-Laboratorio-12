function crearSecuencia(inicio, paso) {
    let actual = inicio - paso;
    
    return function() {
        actual += paso;
        return actual;
    };
}

const secuencia1 = crearSecuencia(2, 3);
const secuencia2 = crearSecuencia(10, 5);
const secuencia3 = crearSecuencia(1, 1);

console.log("Secuencia 1: inicio=2, paso=3");
console.log(secuencia1());  
console.log(secuencia1());  
console.log(secuencia1());  
console.log(secuencia1());  

console.log("\nSecuencia 2: inicio=10, paso=5");
console.log(secuencia2());  
console.log(secuencia2());  
console.log(secuencia2());  
console.log(secuencia2()); 

console.log("\nSecuencia 3: inicio=1, paso=1");
console.log(secuencia3());  
console.log(secuencia3()); 
console.log(secuencia3());  
console.log(secuencia3());  
console.log(secuencia3());  