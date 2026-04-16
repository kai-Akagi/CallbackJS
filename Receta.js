function cortarIngredientes(ingredientes, callback){
    setTimeout(()=>{
        console.log(`cortando: ${ingredientes}`);
        callback();
    }, 2000)
}

function cocinar(accion, callback){
    setTimeout(()=>{
        console.log(`cocinando: ${accion}`);
        callback();
    }, 3000)
}

function servirPlato(plato){
    setTimeout(()=>{
        console.log(`plato servido ${plato}`);
        callback();
    }, 3000)
}

function prepararReceta(plato, callback){
    console.log(`Comenzando a preparar ${plato}`);
    cortarIngrendientes("Vegetales", ()=>{
        cocinar("saltear", ()=> {
            cortarIngredientes("Pollo", ()=>{
                cocinar("Freír", ()=>{
                    cocinar("Mezclar todo", ()=>{
                        servirPlato(plato)
                        callback();
                    })
                })
            })
        })
    })
}

prepararReceta("pollo a la wok", ()=>{
    console.log("Receta completa")
})