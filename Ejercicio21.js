function filtrarArreglo(arr, callback) {
    const resultado = [];
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i])) {
            resultado.push(arr[i]);
        }
    }
    return resultado;
}
const esPar = num => num % 2 === 0;
const esPositivo = num => num > 0;
const esMayorQueDiez = num => num > 10;
const esTextoLargo = texto => texto.length > 5;

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(`Números pares de ${numeros}:`);
console.log(filtrarArreglo(numeros, esPar)); 

const numeros2 = [-5, -2, 0, 3, 7, -1, 10];
console.log(`\nNúmeros positivos de ${numeros2}:`);
console.log(filtrarArreglo(numeros2, esPositivo)); 

console.log(`\nNúmeros mayores que 10 de ${numeros}:`);
console.log(filtrarArreglo(numeros, esMayorQueDiez)); 

const palabras = ["hola", "javascript", "código", "programación", "web"];
console.log(`\nPalabras con más de 5 caracteres de ${palabras}:`);
console.log(filtrarArreglo(palabras, esTextoLargo)); 