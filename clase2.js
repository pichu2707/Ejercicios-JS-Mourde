function prometeUnSaludo() {
    return Promise.resolve('Hola, mundo!');
}

function noPrometeNada() {
    return Promise.resolve('No prometo nada');
}

function promesaVacia() {
    return new Promise( () => {
        // No hacemos nada, la promesa se resuelve sin valor
    });
}