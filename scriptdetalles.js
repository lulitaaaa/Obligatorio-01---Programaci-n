//Para que funcione todo lo q se añada y elimine

let hallazgosGuardados = localStorage.getItem("hallazgos");

if(hallazgosGuardados !== null){

    let hallazgosParseados = JSON.parse(hallazgosGuardados);

    hallazgos.length = 0;

    for(let i = 0; i < hallazgosParseados.length; i++){

        hallazgosParseados[i].fecha_de_encuentro =
            new Date(hallazgosParseados[i].fecha_de_encuentro);

        hallazgos.push(hallazgosParseados[i]);
    }
}

//Elementos para entrar a detalle
const parametros = new URLSearchParams(window.location.search);
const id = Number(parametros.get("id"));

let miHallazgo;

for (let i = 0; i < hallazgos.length; i++) {

    if (hallazgos[i].id === id) {
        miHallazgo = hallazgos[i];
    }

}


//Sobre la ventana Detalles

// Elementos
const divDetalles = document.querySelector("#DivDetalles");

// Cargar elementos
divDetalles.innerHTML = `
    <h1>${miHallazgo.nombre}</h1>
<div id="imagenDetalle">
    <img id="sliderDetalles" width="400px"
         src="${miHallazgo.img[0]}"
         alt="${miHallazgo.nombre}">

    <div id="botones"></div>
    </div>
<div id="textoDetalle">
    <p>${miHallazgo.descripcion}</p>
    
    <ul>
    <li><strong>Categoría:</strong> ${miHallazgo.categoria}</li>
<li><strong>Cuándo lo encontraste:</strong> ${miHallazgo.fecha_de_encuentro.toLocaleDateString("es-UY")}</li> 
    <li><strong>Dónde lo conseguiste:</strong> ${miHallazgo.lugar_de_encuentro}</li>
    <li><strong>Materiales:</strong> ${miHallazgo.material}</li>
    <li><strong>Colores principales:</strong> ${miHallazgo.color_principal}</li>
    <li><strong>Marca:</strong> ${miHallazgo.marca}</li>
    <li><strong>Estado:</strong> ${miHallazgo.estado}</li>
    <li><strong>¿Por qué te interesó?</strong> ${miHallazgo.motivo_de_interes}</li>
    <li><strong>Notas:</strong> ${miHallazgo.notas}</li>
</ul>
    </div>
`;

// Slider de detalle

//Elementos
const imagenes = miHallazgo.img;
const slider = document.querySelector("#sliderDetalles");
const contenedorBotones = document.querySelector("#botones");

let indiceActual = 0;

for (let i = 0; i < imagenes.length; i++) {

    contenedorBotones.innerHTML += `
        <button
            data-indice="${i}"
            class="botonCambiarSlide"
            type="button">
        </button>
    `;
}

const botones = document.querySelectorAll(".botonCambiarSlide");

// Eventos
for (let i = 0; i < botones.length; i++) {

    botones[i].addEventListener("click", cambiarSlide);

}

// Función cambiar slide
function cambiarSlide() {

    indiceActual = Number(this.dataset.indice);

    slider.src = imagenes[indiceActual];

    slider.classList.remove("animar");

    void slider.offsetWidth; // reinicia la animación

    slider.classList.add("animar");
}



// Funcion oobtener sugerencias recomendadas según misma categoría del hallazgo actual

function obtenerTresSugerencias() {

    const mismaCategoria = [];

    for (let i = 0; i < hallazgos.length; i++) {

        const hallazgoActual = hallazgos[i];

        if (
            hallazgoActual.categoria === miHallazgo.categoria &&
            hallazgoActual.id !== miHallazgo.id
        ) {
            mismaCategoria.push(hallazgoActual);
        }
    }

    const sugerencias = [];

    while (
        sugerencias.length < 3 &&
        sugerencias.length < mismaCategoria.length
    ) {

        let indiceRandom = Math.floor(
            Math.random() * mismaCategoria.length
        );

        let hallazgoRandom = mismaCategoria[indiceRandom];

        if (!sugerencias.includes(hallazgoRandom)) {
            sugerencias.push(hallazgoRandom);
        }
    }

    return sugerencias;
}

function mostrarSugerencias() {
    const sugerencias = obtenerTresSugerencias();

    let contenido = "";

    for (let i = 0; i < sugerencias.length; i++) {
        contenido += `
            <a href="./detalle.html?id=${sugerencias[i].id}" class="sugerencia sug${i + 1}">
                <img src="${sugerencias[i].img[0]}" alt="${sugerencias[i].nombre}">
            </a>
        `;
    }

    contenido += `
        <img src="img/extras/cintaocre.png" class="cinta cinta1">
        <img src="img/extras/cintaverde.png" class="cinta cinta2">
        <img src="img/extras/cintarosa.png" class="cinta cinta3">
    `;

    document.querySelector(".sugerenciasrandom").innerHTML = contenido;
}

mostrarSugerencias();