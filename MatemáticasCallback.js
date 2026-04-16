//Función
function operar(num1, num2, operacion, callback) {
    let resultado;
    switch (operacion) {
        case "suma":
            resultado = num1 + num2;
            break;
        case "resta":
            resultado = num1 - num2;
            break;
        case "multiplicacion":
            resultado = num1 * num2;
            break;
        case "division":
            resultado = num1 / num2;
            break;
        default:
            resultado = "Operación no válida";
    }
    callback(resultado);
}

// Ejecución
operar(10, 5, "suma", /*Este es el callback como una función flecha que usa el parámetro resultado*/ (res) => {
    console.log("El resultado de la suma es: " + res);
});

operar(20, 4, "division", (res) => {
    console.log("El resultado de la división es: " + res);
});
