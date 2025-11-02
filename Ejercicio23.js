function potencia(base, exponente) {
    if (exponente === 0) {
        return 1;
    }
    
    if (exponente < 0) {
        return 1 / potencia(base, -exponente);
    }
    
    return base * potencia(base, exponente - 1);
}

console.log("=== Ejercicio 23: potencia recursiva ===");
console.log(`potencia(2, 3): ${potencia(2, 3)}`);       
console.log(`potencia(5, 2): ${potencia(5, 2)}`);        
console.log(`potencia(3, 4): ${potencia(3, 4)}`);      
console.log(`potencia(10, 0): ${potencia(10, 0)}`);    
console.log(`potencia(2, 5): ${potencia(2, 5)}`);        
console.log(`potencia(7, 2): ${potencia(7, 2)}`);       
console.log(`potencia(2, -2): ${potencia(2, -2)}`);      