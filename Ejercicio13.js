function procesarTexto(texto) {
    function limpiarEspacios(txt) {
        return txt.trim().replace(/\s+/g, " ");
    }
    function contarPalabras(txt) {
        const textLimpio = limpiarEspacios(txt);
        return textLimpio.split(" ").length;
    }
    const textLimpio = limpiarEspacios(texto);
    const numPalabras = contarPalabras(texto);

    return {
        textOriginal: texto,
        textLimpio: textLimpio,
        cantidadPalabras: numPalabras
    };
}

console.log(procesarTexto("  hola   mundo  "));
console.log(procesarTexto("javascript es genial"));
