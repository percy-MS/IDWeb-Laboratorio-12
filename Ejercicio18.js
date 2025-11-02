function media(...numeros) {
    if (numeros.length === 0) return 0;
    
    const suma = numeros.reduce((acc, num) => acc + num, 0);
    return suma / numeros.length;
}

console.log(`media(10, 20, 30): ${media(10, 20, 30)}`);               
console.log(`media(5, 15, 10, 20): ${media(5, 15, 10, 20)}`);       
console.log(`media(100): ${media(100)}`);                                 
console.log(`media(7, 8, 9, 10, 6): ${media(7, 8, 9, 10, 6)}`);            
console.log(`media(50, 60, 70, 80, 90): ${media(50, 60, 70, 80, 90)}`);       