//Slider Hero

const slider01 = [
    "./img/slider_automatico/slide01.jpg",
    "./img/slider_automatico/slide02.jpg",
    "./img/slider_automatico/slide03.jpg",
    "./img/slider_automatico/slide04.jpg",
    "./img/slider_automatico/slide05.jpg",
    "./img/slider_automatico/slide06.jpg",
]

const slider1 = document.querySelector("#slider_hero")

let i = 0;

slider1.src = slider01[0]

setInterval(cambiarSlide, 4000);



function cambiarSlide() {

    i++;

    if (i >= slider01.length) {
        i = 0;
    }

    slider1.style.opacity = 0;

    setTimeout(() => {
        slider1.src = slider01[i];
        slider1.style.opacity = 1;
    }, 850);
}



//Objetos del día random


function obtenerTresHallazgosRandom() {

    const hallazgosRecomendados = [];

    while (hallazgosRecomendados.length < 3) {

        let indiceRandom = Math.floor(
            Math.random() * hallazgos.length
        );

        let hallazgoRandom = hallazgos[indiceRandom];

        if (!hallazgosRecomendados.includes(hallazgoRandom)) {
            hallazgosRecomendados.push(hallazgoRandom);
        }
    }

    return hallazgosRecomendados;
}

function mostrarHallazgosRandom() {

    const hallazgosRecomendados = obtenerTresHallazgosRandom();

    let preview = "";

    for (let i = 0; i < hallazgosRecomendados.length; i++) {

     preview += `
    <a href="detalle.html?id=${hallazgosRecomendados[i].id}">
        <img
            src="${hallazgosRecomendados[i].img[0]}"
            alt="${hallazgosRecomendados[i].nombre}"
            class="imagenesrandom img${i + 1}"
        >
    </a>
`
    }
    preview += `
        <img src="img/extras/cintaocre.png" class="cinta cinta1">
        <img src="img/extras/cintaverde.png" class="cinta cinta2">
        <img src="img/extras/cintarosa.png" class="cinta cinta3">
    `;

    

    document.querySelector("#previewrandom").innerHTML = preview;
}

mostrarHallazgosRandom();