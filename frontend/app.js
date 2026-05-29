let listaCarrito = document.getElementById("lista-carrito");
let totalTexto = document.getElementById("total");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function actualizarCarrito(){

    listaCarrito.innerHTML = "";

    let total = 0;

    carrito.forEach((item, index) => {

        let li = document.createElement("li");

        li.innerHTML = `
            ${item.nombre} - ₡${item.precio}
            <button class="eliminar" onclick="eliminarProducto(${index})">X</button>
        `;

        listaCarrito.appendChild(li);

        total += item.precio;
    });

    totalTexto.textContent = `Total: ₡${total}`;

    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarCarrito(nombre, precio){
    carrito.push({nombre, precio});
    actualizarCarrito();
}

function eliminarProducto(index){
    carrito.splice(index, 1);
    actualizarCarrito();
}

function vaciarCarrito(){
    carrito = [];
    actualizarCarrito();
}

actualizarCarrito();


const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
        }
    });
});

document.querySelectorAll(".card, .titulo, .contacto").forEach(el => {
    el.style.opacity = 0;
    el.style.transform = "translateY(50px)";
    el.style.transition = "0.6s";
    observer.observe(el);
});

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

    document.querySelectorAll(".card").forEach((card, i) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(50px)";

        setTimeout(() => {
            card.style.transition = "0.6s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, 200 * i);
    });

});

function comprar(){

    const mensaje = document.getElementById("mensaje-compra");

    if(carrito.length === 0){
        mensaje.style.opacity = "1";
        mensaje.style.color = "red";
        mensaje.textContent = "🛒 El carrito está vacío";
        return;
    }

    // limpiar carrito
    carrito = [];
    actualizarCarrito();

    // mostrar mensaje éxito
    mensaje.style.opacity = "1";
    mensaje.style.color = "#2ecc71";
    mensaje.textContent = "✅ ¡Compra realizada exitosamente!";

    // ocultar después de 3 segundos
    setTimeout(() => {
        mensaje.style.opacity = "0";
    }, 3000);
}