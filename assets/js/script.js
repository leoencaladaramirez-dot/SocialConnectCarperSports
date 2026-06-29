
const precio = 35000;
let cantidad = 0;


const precioSpan = document.querySelector(".precio-inicial");
const cantidadSpan = document.querySelector(".cantidad");
const valorTotalSpan = document.querySelector(".valor-total");


precioSpan.innerHTML = precio;
cantidadSpan.innerHTML = cantidad;
valorTotalSpan.innerHTML = cantidad * precio;


function actualizarInterfaz() {
    cantidadSpan.innerHTML = cantidad;
    valorTotalSpan.innerHTML = cantidad * precio; 
}


function incrementar() {
    cantidad = cantidad + 1; 
    actualizarInterfaz();
}


function disminuir() {
    
    if (cantidad > 0) {
        cantidad = cantidad - 1; 
        actualizarInterfaz();
    }
}