function leerDatos(callback) {
    FileSystem.readAsync('datos.txt', function(bytes) {

    })
}

leerDatos(function(datos) {
    // Este código será presentado después de la linea del console.log del final
    console.log(datos);
})

// Este dato se mostrará antes de que se lean los datos
console.log('-------------')