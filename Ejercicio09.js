const calcularDescuento = function(precio,porcentaje){
    return precio*(porcentaje/100);
}

console.log("El descuento del 20% de 100 es: "+calcularDescuento(100, 20));
console.log("El descuento del 15% de 2500 es: "+calcularDescuento(2500,15));