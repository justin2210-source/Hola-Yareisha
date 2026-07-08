const fondo = document.getElementById("estrellas");

function crearEstrella(){

    const estrella = document.createElement("div");
    estrella.classList.add("estrella");

    estrella.style.left = Math.random() * window.innerWidth + "px";

    const tamaño = Math.random() * 4 + 2;
    estrella.style.width = tamaño + "px";
    estrella.style.height = tamaño + "px";

    estrella.style.animationDuration = (Math.random() * 3 + 2) + "s";

    fondo.appendChild(estrella);

    setTimeout(() => {
        estrella.remove();
    },5000);

}

setInterval(crearEstrella,100);