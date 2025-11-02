const convertirMayusc = texto => texto.toUpperCase();
const agregarSigno = texto => texto + "!";

const componerTransformaciones = (fn1, fn2) => texto => fn1(fn2(texto));
const transformar = componerTransformaciones(convertirMayusc,agregarSigno);

console.log(transformar("hola"));
console.log(transformar("javascript"));
console.log(transformar("función flecha"));