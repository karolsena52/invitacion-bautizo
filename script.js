const musica = document.getElementById("musicaFondo");
const botonMusica = document.getElementById("btnMusica");

botonMusica.addEventListener("click", function () {
    
    if (musica.paused) {
        musica.play();
        botonMusica.textContent = "Desactivar música";
    } else {
        musica.pause();
        botonMusica.textContent = "Activar música";
    }
});