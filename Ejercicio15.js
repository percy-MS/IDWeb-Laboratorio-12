function crearContador() {
    let valor = 0;

    const incrementar = () => ++valor;
    const resetear = () => valor = 0;
    const obtener = () => valor;

    return {
        incrementar,
        resetear,
        obtener
    };
}
const contador = crearContador();

console.log(`Valor inicial: ${contador.obtener()}`);
console.log(`Incrementar: ${contador.incrementar()}`); 
console.log(`Incrementar: ${contador.incrementar()}`);
console.log(`Valor actual: ${contador.obtener()}`);
console.log(`Resetear`)
contador.resetear();
console.log(`Valor después de resetear: ${contador.obtener()}`);
console.log(`Incrementar: ${contador.incrementar()}`);