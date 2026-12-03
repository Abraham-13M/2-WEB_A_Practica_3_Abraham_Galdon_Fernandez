// Selecciono el botón y la navegación
var boton = document.getElementById("nav-icon");
var menu = document.getElementById("primary-navigation");

// Abrimos o cerramos el menú cuando pulsamos el botón
boton.addEventListener("click", function () {
    document.body.classList.toggle("menu-open");

    // Comprobamos si el body tiene la clase menu-open
    var abierto = document.body.classList.contains("menu-open");

    boton.setAttribute("aria-expanded", abierto);
    boton.setAttribute("aria-label", abierto ? "Close menu" : "Open menu");
});

// Cerramos el menú al pulsar uno de sus enlaces
menu.addEventListener("click", function (evento) {
    if (evento.target.tagName === "A") {
        document.body.classList.remove("menu-open");
        boton.setAttribute("aria-expanded", "false");
        boton.setAttribute("aria-label", "Open menu");
    }
});

// cerrarlo con Escape
document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
        document.body.classList.remove("menu-open");
        boton.setAttribute("aria-expanded", "false");
        boton.setAttribute("aria-label", "Open menu");
    }
});