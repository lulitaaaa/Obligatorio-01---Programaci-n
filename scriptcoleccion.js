/* //me ayudo chatgpt a que funcionen simultaneamente, pero los filtrados te juro que los programe 90% yo/*/


//Para que funcione todo lo q se añada y elimine

let hallazgosGuardados = localStorage.getItem("hallazgos");

if (hallazgosGuardados !== null) {

    let hallazgosParseados = JSON.parse(hallazgosGuardados);

hallazgos.length = 0;

for(let i = 0; i < hallazgosParseados.length; i++){

    hallazgosParseados[i].fecha_de_encuentro =
        new Date(hallazgosParseados[i].fecha_de_encuentro);

    hallazgos.push(hallazgosParseados[i]);
}
    for (let i = 0; i < hallazgos.length; i++) {

        hallazgos[i].fecha_de_encuentro =
            new Date(hallazgos[i].fecha_de_encuentro);

    }

} else {

    localStorage.setItem(
        "hallazgos",
        JSON.stringify(hallazgos)
    );

}

// Elementos
const inpBuscador = document.querySelector("#inpBuscador");
const SelectdeCategorias = document.querySelector("#selectCategoria");
const SelectdeFechas = document.querySelector("#selectDate");
const SelectdeFavoritos = document.querySelector("#selectFavoritos");
const contenedor_hallazgos = document.querySelector("#contenedor_hallazgos");

// Inicio
cargarHallazgos(hallazgos);
cargarSelectdeCategorias();
cargarSelectdeFecha();
cargarSelectdeFavoritos();

// Eventos
inpBuscador.addEventListener("keyup", aplicarFiltros);
SelectdeCategorias.addEventListener("change", aplicarFiltros);
SelectdeFechas.addEventListener("change", aplicarFiltros);
SelectdeFavoritos.addEventListener("change", aplicarFiltros);

// Funciones
function cargarHallazgos(arrayARecorrer) {
    contenedor_hallazgos.innerHTML = "";

    for (let i = 0; i < arrayARecorrer.length; i++) {
        let hallazgoActual = arrayARecorrer[i];

        contenedor_hallazgos.innerHTML += `
            <a href="./detalle.html?id=${hallazgoActual.id}" id="Hallazgos">
             <div class="contenedorImagenHallazgo">
                 <img height="400px" src="${hallazgoActual.img[0]}" alt="${hallazgoActual.nombre}">
             </div>
             <h2>${hallazgoActual.nombre}</h2>
             <span>Categoría: ${hallazgoActual.categoria}</span>
            </a>
        `;
    }

    if (arrayARecorrer.length === 0) {
        contenedor_hallazgos.innerHTML = `<p id="alert">No se encontraron hallazgos.</p>`;
    }
}

function cargarSelectdeCategorias() {
    const categoriasunicas = [];

    SelectdeCategorias.innerHTML = `<option value="todas">Todas las categorías</option>`;

    for (let i = 0; i < hallazgos.length; i++) {
        const categoriaActual = hallazgos[i].categoria;

        if (!categoriasunicas.includes(categoriaActual)) {
            categoriasunicas.push(categoriaActual);
        }
    }

    for (let i = 0; i < categoriasunicas.length; i++) {
        SelectdeCategorias.innerHTML += `
            <option value="${categoriasunicas[i]}">${categoriasunicas[i]}</option>
        `;
    }
}

function cargarSelectdeFecha() {
    SelectdeFechas.innerHTML = `
        <option value="todas">Todas las fechas</option>
        <option value="mes">Añadidos en el último mes</option>
        <option value="seisMeses">Añadidos en los últimos 6 meses</option>
        <option value="medioAnio">Añadidos hace más de 6 meses</option>
        <option value="anioOMas">Añadidos hace un año o más</option>
    `;
}

function cargarSelectdeFavoritos() {
    SelectdeFavoritos.innerHTML = `
        <option value="todos">Todos</option>
        <option value="favoritos">Favoritos</option>
    `;
}

function aplicarFiltros() {
    const textoBuscado = inpBuscador.value.toLowerCase();
    const categoriaSeleccionada = SelectdeCategorias.value;
    const fechaSeleccionada = SelectdeFechas.value;
    const favoritoSeleccionado = SelectdeFavoritos.value;
    const fechaActual = new Date();

    let arrayFiltrado = [];

    for (let i = 0; i < hallazgos.length; i++) {
        const hallazgoActual = hallazgos[i];

        let cumpleTexto = true;
        let cumpleCategoria = true;
        let cumpleFecha = true;
        let cumpleFavorito = true;

        if (!hallazgoActual.nombre.toLowerCase().includes(textoBuscado)) {
            cumpleTexto = false;
        }

        if (categoriaSeleccionada !== "todas" && hallazgoActual.categoria !== categoriaSeleccionada) {
            cumpleCategoria = false;
        }

        if (favoritoSeleccionado === "favoritos" && hallazgoActual.favoritos !== true) {
            cumpleFavorito = false;
        }

        const diferenciaMilisegundos = fechaActual - hallazgoActual.fecha_de_encuentro;
        const diferenciaDias = diferenciaMilisegundos / 1000 / 60 / 60 / 24;

        if (fechaSeleccionada === "mes" && diferenciaDias > 31) {
            cumpleFecha = false;
        }

        if (fechaSeleccionada === "seisMeses" && (diferenciaDias <= 31 || diferenciaDias > 186)) {
            cumpleFecha = false;
        }

        if (fechaSeleccionada === "medioAnio" && (diferenciaDias <= 186 || diferenciaDias >= 365)) {
            cumpleFecha = false;
        }

        if (fechaSeleccionada === "anioOMas" && diferenciaDias < 365) {
            cumpleFecha = false;
        }

        if (cumpleTexto && cumpleCategoria && cumpleFecha && cumpleFavorito) {
            arrayFiltrado.push(hallazgoActual);
        }
    }

    cargarHallazgos(arrayFiltrado);
}




//FORMULARIO Pop Up

//Abrir y cerrar pop up

const btnAbrirGestor = document.querySelector("#btnAbrirGestor");
const btnCerrarGestor = document.querySelector("#btnCerrarGestor");
const modalGestor = document.querySelector("#modalGestor");

btnAbrirGestor.addEventListener("click", abrirGestor);
btnCerrarGestor.addEventListener("click", cerrarGestor);

function abrirGestor() {
    modalGestor.classList.add("activo");
}

function cerrarGestor() {
    modalGestor.classList.remove("activo");
}

//Funciones de Formulario


//Cargar Categorías automaticamente del array
const selectCategoriaFormulario = document.querySelector("#categoriaHallazgo");

cargarCategoriasFormulario();

function cargarCategoriasFormulario() {

    const categoriasUnicas = [];

    selectCategoriaFormulario.innerHTML = `
        <option value="">Seleccionar categoría</option>
    `;

    for (let i = 0; i < hallazgos.length; i++) {

        const categoriaActual = hallazgos[i].categoria;

        if (!categoriasUnicas.includes(categoriaActual)) {
            categoriasUnicas.push(categoriaActual);
        }
    }

    for (let i = 0; i < categoriasUnicas.length; i++) {

        selectCategoriaFormulario.innerHTML += `
            <option value="${categoriasUnicas[i]}">
                ${categoriasUnicas[i]}
            </option>
        `;
    }
}

//Campos obligatorios de completar en formulario

const formulario = document.querySelector("#formAgregarHallazgo");
const erroresFormulario = document.querySelector("#erroresFormulario");
const confirmacionFormulario = document.querySelector("#confirmacionFormulario");

formulario.addEventListener("submit", validarFormulario);

function validarFormulario(evento) {

    evento.preventDefault();

    erroresFormulario.innerHTML = "";
    confirmacionFormulario.innerHTML = "";

    const nombre = document.querySelector("#nombreHallazgo").value;
    const descripcion = document.querySelector("#descripcionHallazgo").value;
    const imagen = document.querySelector("#imagenHallazgo").value;
    const categoria = document.querySelector("#categoriaHallazgo").value;
    const fecha = document.querySelector("#fechaHallazgo").value;
    const lugar = document.querySelector("#lugarHallazgo").value;
    const material = document.querySelector("#materialHallazgo").value;
    const color = document.querySelector("#colorHallazgo").value;
    const estado = document.querySelector("#estadoHallazgo").value;
    const motivo = document.querySelector("#motivoHallazgo").value;
    const precio = document.querySelector("#precioHallazgo").value;
    const marca = document.querySelector("#marcaHallazgo").value;
    const notas = document.querySelector("#notasHallazgo").value;

    let errores = [];

    if (nombre.trim() === "") {
        errores.push("Es necesario que nombres tu hallazgo.");
    }

    if (descripcion.trim() === "") {
        errores.push("¿Por qué no describís tu hallazgo?");
    }

    if (imagen.trim() === "") {
        errores.push("Debes ingresar una imagen válida.");
    }

    if (precio !== "" && Number(precio) < 0) {
        errores.push("El precio no puede ser negativo.");
    }

    if (errores.length > 0) {

        for (let i = 0; i < errores.length; i++) {

            erroresFormulario.innerHTML += `
                <li>${errores[i]}</li>
            `;

        }

    } else {
        const nuevoHallazgo = {
            id: Date.now(),
            nombre: nombre,
            categoria: categoria,
            img: [imagen],
            descripcion: descripcion,
            favoritos: false,
            fecha_de_encuentro: fecha === "" ? new Date() : new Date(fecha),
            lugar_de_encuentro: lugar,
            material: material,
            color_principal: color,
            estado: estado,
            motivo_de_interes: motivo,
            precio: Number(precio),
            marca: marca,
            notas: notas,
            tags: []
        };

        hallazgos.push(nuevoHallazgo);

        localStorage.setItem("hallazgos", JSON.stringify(hallazgos));

        cargarHallazgos(hallazgos);
        cargarHallazgosenGestor(hallazgos);
        activarBotonesEliminar();

        confirmacionFormulario.innerHTML =
            "✨ Hallazgo registrado correctamente ✨";

        formulario.reset();

    }
}



// Eliminar hallazgos desde el gestor

const divGestor = document.querySelector("#listaGestor")

cargarHallazgosenGestor(hallazgos);

function cargarHallazgosenGestor(arrayARecorrer) {
    divGestor.innerHTML = "";

    for (let i = 0; i < arrayARecorrer.length; i++) {
        const hallazgoActual = arrayARecorrer[i];

        divGestor.innerHTML += `
             <article class="gestor-item">
             <div class="gestor-img">
        <img src="${hallazgoActual.img[0]}" alt="${hallazgoActual.nombre}">
</div>
        <div class="gestor-info">
            <h3>${hallazgoActual.nombre}</h3>
            <p>${hallazgoActual.categoria}</p>
        </div>
        <button class="btnEliminar" data-id="${hallazgoActual.id}">
            <img src="img/extras/eliminar.png" alt="boton eliminar">
        </button>
    </article>
        `;
    }
}

function activarBotonesEliminar() {

    const botonesEliminar = document.querySelectorAll(".btnEliminar");

    for (let i = 0; i < botonesEliminar.length; i++) {
        botonesEliminar[i].addEventListener("click", eliminarHallazgo);
    }
}

activarBotonesEliminar();

function eliminarHallazgo(evento) {

    evento.preventDefault();

    const idEliminado = Number(this.dataset.id);
    let nombreEliminado = "";

    for (let i = 0; i < hallazgos.length; i++) {
        if (hallazgos[i].id === idEliminado) {
            nombreEliminado = hallazgos[i].nombre;
        }
    }

    const confirmacion = confirm(
        `¿Estás segura de que querés eliminar "${nombreEliminado}" de tu colección de hallazgos?`
    );

    if (confirmacion === true) {

        for (let i = 0; i < hallazgos.length; i++) {
            if (hallazgos[i].id === idEliminado) {
                hallazgos.splice(i, 1);
            }
        }

        localStorage.setItem("hallazgos", JSON.stringify(hallazgos));

        cargarHallazgos(hallazgos);
        cargarHallazgosenGestor(hallazgos);
        activarBotonesEliminar();
    }
}