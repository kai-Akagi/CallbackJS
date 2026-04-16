
//Función
function temporizador(callback) {
    setTimeout(() => {
        console.log("Han pasado 3 segundos");
        callback();
    }, 3000);
}

//Ejecución
temporizador(/*esto es el callback*/() => {
    console.log("Callback ejecutado después del temporizador");
});
