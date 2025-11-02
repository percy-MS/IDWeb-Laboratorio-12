function descargarArchivo(url, callback) {
    console.log("Descargando...");
    
    setTimeout(function() {
        callback(url);
    }, 2000); 
}

const mostrarCompletado = (url) => {
    console.log(`Descarga completa de ${url}`);
};

descargarArchivo("https://ejemplo.com/archivo1.pdf", mostrarCompletado);

setTimeout(() => {
    descargarArchivo("https://ejemplo.com/archivo2.zip", mostrarCompletado);
}, 3000);

setTimeout(() => {
    descargarArchivo("https://ejemplo.com/imagen.jpg", mostrarCompletado);
}, 6000);