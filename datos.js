

let hallazgos = [
  {
    id: 0,
    nombre: "Lámpara de caracol",
    categoria: "Lamparas",
    img: [
        "./img/lamparas/lamparacaracol/lamparacaracol.jpg",
        "./img/lamparas/lamparacaracol/lamparacaracol2.webp",
        "./img/lamparas/lamparacaracol/lamparacaracol3.webp",
        "./img/lamparas/lamparacaracol/lamparacaracol4.webp"
    ],
    descripcion: "Inspirada en la tradición de las lámparas Tiffany de finales del siglo XIX, esta pieza combina la técnica del vitral emplomado con una forma inesperada y encantadora. Su caparazón, construido a partir de pequeños fragmentos de vidrio coloreado, filtra la luz en tonos cálidos de ámbar, naranja y rojo, creando una atmósfera acogedora y nostálgica. Más que una lámpara, funciona como una pequeña escultura luminosa que celebra la fascinación del movimiento Art Nouveau por las formas orgánicas de la naturaleza.",
    favoritos: false,
    fecha_de_encuentro: new Date(2024, 5, 9),
    lugar_de_encuentro: "Feria Vintage",
    material: "Vidrio y metal",
    color_principal: "Multicolor",
    estado: "",
    motivo_de_interes: "Me gustan los objetos con formas de animales.",
    precio: 450,
    marca: "",
    notas: ""
  },
  {
    id: 1,
    nombre: "Lámpara mariposa",
    categoria: "Lamparas",
    img: [
        "./img/lamparas/lamparamariposa/lamparamariposa.jpg",
        "./img/lamparas/lamparamariposa/lamparamariposa2.png"
    ],
    descripcion: "La mariposa ha sido uno de los símbolos más representativos del Art Nouveau gracias a su asociación con la transformación y la belleza efímera. Sus alas de vidrio coloreado capturan la luz y generan reflejos cálidos que recuerdan los tonos del atardecer. Una pieza delicada que parece suspendida entre la decoración y la fantasía.",
    favoritos: true,
    fecha_de_encuentro: new Date(2026, 5, 30),
    lugar_de_encuentro: "",
    material: "Vidrio",
    color_principal: "Naranja",
    estado: "",
    motivo_de_interes: "Me gustan las piezas que parecen insectos decorativos.",
    precio: 640,
    marca: "",
    notas: ""
  },
  {
    id: 2,
    nombre: "Televisión retro",
    categoria: "Muebles",
    img: [
        "./img/muebles/tv.JPG"
    ],
    descripcion: "La hice una casita para gatos, inspirada en los televisores de mediados del siglo XX, esta pieza recupera las líneas curvas, las patas cónicas y las terminaciones de madera características del diseño Mid-Century Modern. Adaptada como refugio para mascotas, combina nostalgia tecnológica y funcionalidad contemporánea en un objeto tan divertido como acogedor.",
    favoritos: false,
    fecha_de_encuentro: new Date(2025, 10, 22),
    lugar_de_encuentro: "",
    material: "Madera",
    color_principal: "Marrón",
    estado: "Nuevo",
    motivo_de_interes: "Me gusta cuando los objetos para mascotas parecen muebles reales.",
    precio: "",
    marca: "",
    notas: "No es antigua, pero imita muy bien la estética retro."
  },
  {
    id: 3,
    nombre: "Campera aviador",
    categoria: "Indumentaria",
    img: [
        "./img/ropa/camperon/camperon.jpg",
        "./img/ropa/camperon/camperon2.png",
        "./img/ropa/camperon/camperon3.png",
        "./img/ropa/camperon/camperon4.jpg"
    ],
    descripcion: "Las chaquetas de aviador surgieron a comienzos del siglo XX para proteger a los pilotos de las bajas temperaturas en cabinas abiertas. Con el tiempo se transformaron en un ícono de estilo asociado a la exploración, la libertad y los viajes. Esta pieza, marcada por el uso y decorada con parches, conserva esa sensación de historia acumulada que solo poseen las prendas verdaderamente vividas.",
    favoritos: false,
    fecha_de_encuentro: new Date(2025, 4, 23),
    lugar_de_encuentro: "",
    material: "Cuero",
    color_principal: "Marrón",
    estado: "",
    motivo_de_interes: "Parece tener recuerdos de viajes pegados encima.",
    precio: "",
    marca: "",
    notas: "Los parches son lo mejor de la pieza."
  },
{
    id: 4,
    nombre: "Anillo hora del té",
    categoria: "Joyeria",
    img: [
        "./img/joyeria/anillotazita/anillotazita.jpg.webp",
         "./img/joyeria/anillotazita/anillotazita2.jpg.webp",
         "./img/joyeria/anillotazita/anillotazita3.jpg.webp"
    ],
    descripcion: "Las miniaturas han fascinado a coleccionistas y joyeros durante siglos. Este anillo transforma una tetera y una taza en una pieza portátil llena de humor y detalle. Una celebración de los pequeños rituales cotidianos convertidos en objeto de fantasía.",
    favoritos: true,
    fecha_de_encuentro: new Date(2025, 11, 4),
    lugar_de_encuentro: "Etsy",
    material: "Plata",
    color_principal: "Plateado",
    estado: "Nuevo",
    motivo_de_interes: "Parece un accesorio de Alicia en el País de las Maravillas.",
    precio: 310,
    marca: "",
    notas: ""
  },
{
    id: 5,
    nombre: "Alhajero libélula",
    categoria: "Decoración",
    img: [
        "./img/baratijas/alajerolibelula/alajerolibelula.jpg",
        "./img/baratijas/alajerolibelula/alajerolibelula2.JPG",
        "./img/baratijas/alajerolibelula/alajerolibelula3.jpeg.webp"
    ],
    descripcion: "Decorado con flores de loto y una elegante libélula, este pequeño recipiente parece inspirado en un estanque tranquilo al atardecer. Las libélulas fueron uno de los símbolos favoritos del Art Nouveau, asociadas a la transformación, la belleza efímera y la naturaleza observada con fascinación.",
    favoritos: true,
    fecha_de_encuentro: new Date(2025, 10, 2),
    lugar_de_encuentro: "Anticuario",
    material: "Metal esmaltado",
    color_principal: "Dorado",
    estado: "Muy bueno",
    motivo_de_interes: "Me gustan los objetos que parecen esconder algo adentro.",
    precio: 410,
    marca: "",
    notas: ""
  },
  {
    id: 6,
    nombre: "Broche golondrina",
    categoria: "Joyeria",
    img: [
        "./img/joyeria/relicario.jpg"
    ],
    descripcion: "Los broches son una de las formas más antiguas de joyería decorativa, utilizados durante siglos tanto como adorno como para sujetar prendas. Las golondrinas poseen un fuerte simbolismo asociado al regreso al hogar, la esperanza y los viajes seguros. Este delicado broche convierte ese símbolo en una pieza elegante que parece suspendida en pleno vuelo.",
    favoritos: false,
    fecha_de_encuentro: new Date(2026, 3, 6),
    lugar_de_encuentro: "Feria Vintage",
    material: "",
    color_principal: "Negro",
    estado: "Muy bueno",
    motivo_de_interes: "Me gustan las joyas con aves.",
    precio: 210,
    marca: "",
    notas: ""
  },
{
    id: 7,
    nombre: "Mini cómoda para joyas",
    categoria: "Muebles",
    img: [
        "./img/muebles/comoda.JPG"
    ],
    descripcion: "Inspirada en los muebles tradicionales de dormitorio, esta pequeña cómoda reproduce en miniatura cajones, tiradores y puertas acristaladas. Diseñada originalmente para guardar joyas o pequeños recuerdos, posee el encanto de los objetos que imitan la arquitectura doméstica. Cada compartimento invita a conservar tesoros personales y secretos cotidianos.",
    favoritos: true,
    fecha_de_encuentro: new Date(2025, 2, 6),
    lugar_de_encuentro: "Tienda de segunda mano",
    material: "Madera",
    color_principal: "Marrón",
    estado: "Bueno",
    motivo_de_interes: "Parece un mueble de casa de muñecas.",
    precio: 300,
    marca: "",
    notas: ""
  },
{
    id: 8,
    nombre: "Sandalias Dior fantasía",
    categoria: "Indumentaria",
    img: [
        "./img/ropa/tacosdior/tacosdior.jpg",
        "./img/ropa/tacosdior/tacosdior2.jpg"
    ],
    descripcion: "Más cercanas a una ilustración que a un calzado convencional, estas sandalias reúnen criaturas marinas, estrellas y colores vibrantes en una composición llena de imaginación. Son un ejemplo de cómo la moda puede convertirse en una extensión del arte, transformando cada paso en una pequeña declaración creativa.",
    favoritos: true,
    fecha_de_encuentro: new Date(2025, 2, 27),
    lugar_de_encuentro: "",
    material: "",
    color_principal: "Multicolor",
    estado: "Excelente",
    motivo_de_interes: "Parecen una ilustración convertida en zapato.",
    precio: "",
    marca: "Dior",
    notas: ""
  },
{
    id: 9,
    nombre: "Alhajero sillita",
    categoria: "Decoración",
    img: [
        "./img/baratijas/sillita/sillita.jpeg",
        "./img/baratijas/sillita/sillita2.jpg.webp"
    ],
    descripcion: "Mitad joyero, mitad mueble de fantasía. Su forma recuerda a las delicadas sillas rococó del siglo XVIII, famosas por sus curvas ornamentales y decoraciones florales. Una pieza diminuta que parece pertenecer a una casa de muñecas aristocrática.",
    favoritos: true,
    fecha_de_encuentro: new Date(2024, 2, 20),
    lugar_de_encuentro: "",
    material: "Porcelana",
    color_principal: "Verde",
    estado: "Excelente",
    motivo_de_interes: "Parece una silla diminuta con un secreto escondido.",
    precio: 290,
    marca: "",
    notas: ""
  },
  {
    id: 10,
    nombre: "Reloj Maneki-neko",
    categoria: "Decoración",
    img: [
        "./img/muebles/reloj/reloj.jpg",
        "./img/muebles/reloj/reloj2.jpg",
        "./img/muebles/reloj/reloj3.jpg"
    ],
    descripcion: "Un pequeño guardián del tiempo. Inspirado en los tradicionales gatos de la suerte japoneses, combina funcionalidad y superstición con un toque juguetón. Su figura sonriente y sus detalles decorativos lo convierten en un objeto cotidiano cargado de simpatía, ideal para quienes creen que la suerte también puede medirse en minutos.",
    favoritos: true,
    fecha_de_encuentro: new Date(2025, 11, 8),
    lugar_de_encuentro: "Tienda vintage online",
    material: "Plástico",
    color_principal: "Blanco",
    estado: "",
    motivo_de_interes: "Me encantan los objetos inspirados en gatos de la suerte.",
    precio: 280,
    marca: "",
    notas: ""
  },
{
    id: 11,
    nombre: "Medallón corazón del bosque",
    categoria: "Joyeria",
    img: [
        "./img/joyeria/locket.jpg"
    ],
    descripcion: "La naturaleza ocupó un lugar central en gran parte de la joyería del siglo XIX. Este medallón presenta una escena de ciervos rodeados de vegetación, evocando la fascinación romántica por los paisajes silvestres y la vida animal. Una pieza que parece conservar un fragmento de bosque en miniatura.",
    favoritos: true,
    fecha_de_encuentro: new Date(2025, 7, 8),
    lugar_de_encuentro: "Anticuario",
    material: "Metal grabado",
    color_principal: "Plateado",
    estado: "",
    motivo_de_interes: "Tiene una escena natural muy delicada.",
    precio: 430,
    marca: "",
    notas: ""
  },
  {
    id: 12,
    nombre: "Mesa trébol de madera",
    categoria: "Muebles",
    img: [
        "./img/muebles/mesaflor/mesaflor.jpg",
        "./img/muebles/mesaflor/mesaflor2.jpg",
        "./img/muebles/mesaflor/mesaflor3.jpg"
    ],
    descripcion: "Con una silueta inspirada en una flor y detalles de rejilla, esta mesa combina funcionalidad y fantasía. Su forma suave y orgánica la transforma en una pieza decorativa que aporta calidez y personalidad a cualquier espacio. Parece pensada para sostener una taza de té, un libro pequeño o un florero antiguo.",
    favoritos: false,
    fecha_de_encuentro: new Date(2025, 9, 11),
    lugar_de_encuentro: "",
    material: "Madera y esterilla",
    color_principal: "Marrón",
    estado: "",
    motivo_de_interes: "Me gustó su forma orgánica.",
    precio: "",
    marca: "",
    notas: ""
  },
  {
    id: 13,
    nombre: "Set de lámparas de gatos",
    categoria: "Lamparas",
    img: [
        "./img/lamparas/lamparadegato.jpg"
    ],
    descripcion: "Durante la época victoriana los gatos se convirtieron en protagonistas frecuentes de objetos decorativos, reflejando el creciente interés por las mascotas dentro del hogar. Estas lámparas recuperan ese espíritu mediante figuras felinas acompañadas de pantallas con flecos y detalles ornamentales. Entre lo elegante y lo extravagante, parecen pertenecer a una antigua sala de estar donde cada objeto tenía personalidad propia.",
    favoritos: true,
    fecha_de_encuentro: new Date(2025, 3, 12),
    lugar_de_encuentro: "",
    material: "",
    color_principal: "Negro",
    estado: "Bueno",
    motivo_de_interes: "Parecen guardianes de una casa antigua.",
    precio: "",
    marca: "",
    notas: "No sé si son realmente antiguas, pero tienen mucha personalidad."
  },
  {
    id: 14,
    nombre: "Silla corazón",
    categoria: "Muebles",
    img: [
        "./img/muebles/silla.JPG"
    ],
    descripcion: "Los muebles románticos de finales del siglo XIX y principios del XX solían incorporar formas florales, curvas pronunciadas y referencias al amor. Esta silla lleva esa idea al extremo mediante un respaldo en forma de corazón tapizado en terciopelo rosa. Más que un asiento, funciona como una pieza decorativa capaz de transformar cualquier rincón en un escenario de cuento.",
    favoritos: true,
    fecha_de_encuentro: new Date(2025, 1, 14),
    lugar_de_encuentro: "Marketplace",
    material: "Madera y terciopelo",
    color_principal: "Rosa",
    estado: "Muy bueno",
    motivo_de_interes: "Tiene una estética romántica y exagerada.",
    precio: 950,
    marca: "",
    notas: ""
  },
  {
    id: 15,
    nombre: "Revistero ornamental",
    categoria: "Muebles",
    img: [
        "./img/muebles/portarevistas/portarevistas.JPG",
        "./img/muebles/portarevistas/portarevistas2.webp"
    ],
    descripcion: "Con curvas inspiradas en el hierro forjado y detalles clásicos, este revistero convierte algo tan simple como guardar libros o revistas en un gesto decorativo. Una pieza elegante que aporta carácter sin robar protagonismo, como si hubiera sido diseñada para acompañar una sala de lectura antigua.",
    favoritos: false,
    fecha_de_encuentro: new Date(2025, 5, 2),
    lugar_de_encuentro: "Feria barrial",
    material: "Metal",
    color_principal: "Negro",
    estado: "Bueno",
    motivo_de_interes: "Me gustó que un objeto funcional tuviera tanta ornamentación.",
    precio: 240,
    marca: "",
    notas: ""
  },
  {
    id: 16,
    nombre: "Espejito floral",
    categoria: "Joyeria",
    img: [
        "./img/joyeria/espejito/espejito.jpg",
         "./img/joyeria/espejito/espejito2.JPG"
    ],
    descripcion: "Los relicarios alcanzaron gran popularidad durante la época victoriana, cuando se utilizaban para guardar fotografías, mechones de cabello o recuerdos personales. Este ejemplar decorado con flores grabadas conserva ese carácter íntimo y sentimental, convirtiéndose en una pequeña cápsula destinada a preservar memorias importantes.",
    favoritos: false,
    fecha_de_encuentro: new Date(2025, 5, 18),
    lugar_de_encuentro: "",
    material: "Metal",
    color_principal: "Dorado",
    estado: "Bueno",
    motivo_de_interes: "Me gusta la idea de una joya que pueda guardar algo secreto.",
    precio: "",
    marca: "",
    notas: ""
  },
  {
    id: 17,
    nombre: "Cardigan patchwork",
    categoria: "Indumentaria",
    img: [
        "./img/ropa/jumper/jumper.jpg",
        "./img/ropa/jumper/jumper2.jpg",
        "./img/ropa/jumper/jumper3.jpg.webp",
        "./img/ropa/jumper/jumper4.jpeg.webp"
    ],
    descripcion: "El patchwork nació como una técnica de aprovechamiento textil, pero con el tiempo se convirtió en una forma de narrar historias a través de telas y patrones. Este cardigan reúne escenas, colores y texturas aparentemente inconexas que, juntas, construyen una pieza cálida y profundamente nostálgica. Como una manta heredada convertida en prenda.",
    favoritos: false,
    fecha_de_encuentro: new Date(2025, 6, 18),
    lugar_de_encuentro: "Feria americana",
    material: "Lana",
    color_principal: "Multicolor",
    estado: "",
    motivo_de_interes: "Cada parte parece contar una historia distinta.",
    precio: 480,
    marca: "",
    notas: "Tiene aspecto de prenda heredada."
  },
  {
    id: 18,
    nombre: "Teléfono Garfield",
    categoria: "Tecnologia",
    img: [
        "./img/baratijas/telefonogarfield/telefonogarfield.jpg",
        "./img/baratijas/telefonogarfield/telefonogarfield2.jpg.webp",
        "./img/baratijas/telefonogarfield/telefonogarfield3.jpeg"
    ],
    descripcion: "Uno de los objetos más icónicos de la cultura pop de los años ochenta. Convertir al famoso gato creado por Jim Davis en un teléfono funcional fue una idea tan absurda como brillante. Décadas después sigue despertando nostalgia y ocupando un lugar especial entre los coleccionistas de objetos retro.",
    favoritos: true,
    fecha_de_encuentro: new Date(2025, 9, 3),
    lugar_de_encuentro: "Marketplace",
    material: "Plástico",
    color_principal: "Naranja",
    estado: "Usado",
    motivo_de_interes: "Es tan absurdo que termina siendo perfecto.",
    precio: 850,
    marca: "Tyco",
    notas: "Funciona."
  },
  {
    id: 19,
    nombre: "Lámpara tortuga",
    categoria: "Lamparas",
    img: [
        "./img/lamparas/lamparatortuga/lamparatortuga.jpg",
        "./img/lamparas/lamparatortuga/lamparatortuga2.jpg"
    ],
    descripcion: "La tortuga ha sido durante siglos un símbolo de longevidad, estabilidad y protección. En esta versión, su caparazón se convierte en una pantalla de vidrio emplomado compuesta por pequeñas piezas de colores que brillan cuando la lámpara se enciende. Su tamaño compacto y su carácter escultórico la convierten en un objeto decorativo que atrae la mirada incluso cuando permanece apagada.",
    favoritos: false,
    fecha_de_encuentro: new Date(2024, 4, 17),
    lugar_de_encuentro: "Remate barrial",
    material: "",
    color_principal: "Verde",
    estado: "Usado",
    motivo_de_interes: "Me parece tierna y misteriosa al mismo tiempo.",
    precio: 390,
    marca: "",
    notas: "Tiene un aire de objeto de abuela."
  },
  {
    id: 20,
    nombre: "Caja musical conejo",
    categoria: "Decoración",
    img: [
        "./img/baratijas/cajitaconejo.jpg"
    ],
    descripcion: "Al abrir la tapa aparece un pequeño conejo rodeado de flores delicadamente pintadas. Las cajas musicales se popularizaron en Europa durante los siglos XVIII y XIX como objetos de lujo y entretenimiento. Incluso hoy conservan la capacidad de sorprender y despertar una sensación de maravilla infantil.",
    favoritos: true,
    fecha_de_encuentro: new Date(2024, 10, 12),
    lugar_de_encuentro: "",
    material: "Porcelana",
    color_principal: "Rosa",
    estado: "Excelente",
    motivo_de_interes: "Me recordó a una habitación infantil antigua.",
    precio: "",
    marca: "",
    notas: "La melodía todavía funciona."
  },
  {
    id: 21,
    nombre: "Tacones Coach monogram",
    categoria: "Indumentaria",
    img: [
        "./img/ropa/tacocoach/tacosvintage.JPG",
        "./img/ropa/tacocoach/tacosvintage2.jpg"
    ],
    descripcion: "Una pieza representativa de la moda de principios de los años 2000. El clásico monograma de Coach se combina con detalles de cuero y una silueta elegante, evocando una época en la que los accesorios de diseñador se convertían en protagonistas del atuendo. Sofisticados sin perder su aire casual, mantienen intacto su encanto dosmilero.",
    favoritos: false,
    fecha_de_encuentro: new Date(2025, 7, 3),
    lugar_de_encuentro: "Tienda de segunda mano",
    material: "",
    color_principal: "Beige",
    estado: "Muy bueno",
    motivo_de_interes: "Tienen una vibra muy dosmilera.",
    precio: 690,
    marca: "Coach",
    notas: ""
  },
  {
    id: 22,
    nombre: "Gramófono decorativo",
    categoria: "Decoración",
    img: [
        "./img/muebles/tocadiscos/tocadiscos.JPG",
        "./img/muebles/tocadiscos/tocadiscos2.jpg"
    ],
    descripcion: "Inventado a finales del siglo XIX, el gramófono revolucionó la manera en que las personas escuchaban música en sus hogares. Su característica bocina amplificaba mecánicamente el sonido sin necesidad de electricidad. Hoy continúa siendo uno de los objetos más reconocibles de la historia del diseño, símbolo de una época en la que escuchar un disco era una experiencia compartida y ceremonial.",
    favoritos: true,
    fecha_de_encuentro: new Date(2024, 1, 28),
    lugar_de_encuentro: "Casa de antigüedades",
    material: "Madera y latón",
    color_principal: "Dorado",
    estado: "",
    motivo_de_interes: "Me encanta imaginar la música que habrá reproducido.",
    precio: 1200,
    marca: "",
    notas: ""
  },
  {
    id: 23,
    nombre: "Lámpara floral Art Nouveau",
    categoria: "Lamparas",
    img: [
        "./img/lamparas/lamparafloral/lamparafloral.jpg",
        "./img/lamparas/lamparafloral/lamparafloral2.jpg"
        ],
    descripcion: "Las curvas fluidas y los motivos botánicos remiten directamente al movimiento Art Nouveau, surgido a fines del siglo XIX como reacción a las formas rígidas de la industrialización. La pantalla reproduce la delicadeza de una flor abierta, mientras la base incorpora líneas sinuosas inspiradas en tallos y hojas. Una pieza que transforma la iluminación cotidiana en una celebración de la naturaleza.",
    favoritos: false,
    fecha_de_encuentro: new Date(2025, 7, 21),
    lugar_de_encuentro: "Anticuario",
    material: "Vidrio y bronce",
    color_principal: "Crema",
    estado: "",
    motivo_de_interes: "Me recordó a una ilustración botánica antigua.",
    precio: 520,
    marca: "",
    notas: ""
  },
  {
    id: 24,
    nombre: "Top brocado oriental",
    categoria: "Indumentaria",
    img: [
        "./img/ropa/topchino.jpg"
    ],
    descripcion: "Inspirado en los tradicionales qipao chinos, este top destaca por sus delicados motivos florales y sus característicos cierres decorativos. Los tejidos brocados han sido apreciados durante siglos por la complejidad de sus patrones y el brillo sutil de sus hilos. Una prenda que combina tradición, elegancia y una belleza atemporal.",
    favoritos: true,
    fecha_de_encuentro: new Date(2025, 8, 13),
    lugar_de_encuentro: "Mercado de pulgas",
    material: "Brocado",
    color_principal: "Cyan y rojo",
    estado: "",
    motivo_de_interes: "Me llamó la atención el brillo del tejido y los cierres.",
    precio: 320,
    marca: "",
    notas: ""
  },
  {
    id: 25,
    nombre: "Top mesh artístico",
    categoria: "Indumentaria",
    img: [
        "./img/ropa/topmesh/topmesh1.heic.webp",
        "./img/ropa/topmesh/topmesh2.heic.webp"
    ],
    descripcion: "Una prenda que parece extraída directamente de una galería de arte. Las transparencias permiten que las ilustraciones y colores floten sobre el cuerpo como si fueran pinceladas suspendidas en el aire. Expresivo, experimental y absolutamente único.",
    favoritos: true,
    fecha_de_encuentro: new Date(2025, 9, 7),
    lugar_de_encuentro: "Tienda online",
    material: "Mesh",
    color_principal: "Multicolor",
    estado: "Nuevo",
    motivo_de_interes: "Parece un collage para usar.",
    precio: 260,
    marca: "",
    notas: ""
  },
   {
   id: 26,
    nombre: "Reloj mariquita",
    categoria: "Joyeria",
    img: [
        "./img/joyeria/relojmariquita.JPG"
    ],
    descripcion: "Oculto bajo unas alas rojas brillantes, este diminuto reloj combina ingeniería y juego visual. Las mariquitas han sido consideradas símbolos de buena suerte en numerosas culturas, convirtiendo esta pieza en un accesorio tan funcional como encantador.",
    favoritos: true,
    fecha_de_encuentro: new Date(2025, 8, 5),
    lugar_de_encuentro: "",
    material: "Metal esmaltado",
    color_principal: "Rojo",
    estado: "",
    motivo_de_interes: "Me encanta que esconda un reloj bajo las alas.",
    precio: "",
    marca: "",
    notas: "No sé si funciona."
  },
   {
    id: 27,
    nombre: "Paastillero floral",
    categoria: "Decoración",
    img: [
        "./img/baratijas/pastillero/pastillero1.jpg",
        "./img/baratijas/pastillero/pastillero2.jpg.webp"
    ],
    descripcion: "Con flores en tonos pastel y delicados detalles dorados, este pequeño objeto parece sacado de un tocador antiguo. Su superficie decorada transforma una pieza funcional en una reliquia cotidiana, de esas que parecen haber pertenecido a alguien que cuidaba cada detalle.",
    favoritos: false,
    fecha_de_encuentro: new Date(2025, 8, 19),
    lugar_de_encuentro: "Feria americana",
    material: "",
    color_principal: "Blanco",
    estado: "",
    motivo_de_interes: "Me gustó que un objeto tan simple tuviera una decoración tan delicada.",
    precio: 160,
    marca: "",
    notas: ""
  },
  {
    id: 28,
    nombre: "Botas western con corazones",
    categoria: "Indumentaria",
    img: [
        "./img/ropa/botas/botas.jpg",
        "./img/ropa/botas/botas2.jpg",
        "./img/ropa/botas/botas3.jpg"
    ],
    descripcion: "Inspiradas en la tradición de las botas vaqueras norteamericanas, estas botas combinan la estética utilitaria del oeste con detalles inesperadamente románticos. Los bordados ondulantes, las hebillas metálicas y los pequeños corazones grabados suavizan su carácter robusto, creando una pieza que parece haber recorrido caminos polvorientos y bailes de salón por igual. Una mezcla encantadora entre aventura y nostalgia.",
    favoritos: true,
    fecha_de_encuentro: new Date(2024, 0, 19),
    lugar_de_encuentro: "Feria Vintage",
    material: "Cuero",
    color_principal: "Marrón",
    estado: "Usado",
    motivo_de_interes: "Me gustó la mezcla entre cowboy y romántico.",
    precio: 760,
    marca: "",
    notas: ""
  },
  {
    id: 29,
    nombre: "Bolsito de tapicería floral",
    categoria: "Accesorios",
    img: [
        "./img/ropa/bolsito.jpg"
    ],
    descripcion: "Los tejidos de tapicería decorados con flores fueron extremadamente populares en interiores europeos durante los siglos XVIII y XIX. Este bolso recupera esos motivos ornamentales y los adapta a un accesorio portátil, creando una pieza que parece rescatada de un antiguo salón aristocrático.",
    favoritos: true,
    fecha_de_encuentro: new Date(2026, 5, 26),
    lugar_de_encuentro: "Feria Vintage",
    material: "Jacquard",
    color_principal: "Rosa",
    estado: "",
    motivo_de_interes: "Parece hecho con la tela de un sillón antiguo.",
    precio: 340,
    marca: "",
    notas: ""
  },
  {
    id: 30,
    nombre: "Monedero efecto cervatillo",
    categoria: "Accesorios",
    img: [
        "./img/ropa/carteraciervo.JPG"
    ],
    descripcion: "Su textura y estampado evocan el pelaje moteado de un cervatillo escondido entre la vegetación. Pequeño y discreto, posee el encanto de los objetos inspirados en la naturaleza, donde lo cotidiano se transforma en algo ligeramente mágico.",
    favoritos: false,
    fecha_de_encuentro: new Date(2025, 3, 29),
    lugar_de_encuentro: "",
    material: "Pelo sintético",
    color_principal: "Marrón",
    estado: "Bueno",
    motivo_de_interes: "Me pareció tierno y campestre.",
    precio: 190,
    marca: "",
    notas: ""
  },
  {
    id: 31,
    nombre: "Cuchara celestial",
    categoria: "Decoración",
    img: [
        "./img/baratijas/cuchara/cuchara.jpg",
        "./img/baratijas/cuchara/cuchara2.jpg"
    ],
    descripcion: "Decorada con estrellas, lunas y pequeños detalles grabados, esta cuchara convierte un utensilio común en algo extraordinario. Parece pertenecer a una mesa preparada para viajeros nocturnos, astrónomos soñadores o personajes de cuentos fantásticos.",
    favoritos: false,
    fecha_de_encuentro: new Date(2025, 4, 1),
    lugar_de_encuentro: "",
    material: "Metal",
    color_principal: "Plateado",
    estado: "Bueno",
    motivo_de_interes: "Me gusta cuando los objetos cotidianos tienen detalles mágicos.",
    precio: "",
    marca: "",
    notas: ""
  },
  {
    id: 32,
    nombre: "Libro miniatura",
    categoria: "Decoración",
    img: [
        "./img/baratijas/libromini.JPG"
    ],
    descripcion: "Una prueba de que el tamaño no determina la importancia. Estos diminutos libros fueron populares entre coleccionistas durante siglos y a menudo contenían textos religiosos, poemas o citas memorables. Sostener uno es como descubrir una biblioteca secreta reducida a la palma de la mano.",
    favoritos: true,
    fecha_de_encuentro: new Date(2026, 0, 25),
    lugar_de_encuentro: "",
    material: "Papel y tela",
    color_principal: "Azul",
    estado: "",
    motivo_de_interes: "Me fascinan los objetos en miniatura.",
    precio: "",
    marca: "",
    notas: "Es más decorativo que legible."
  },
   {
    id: 33,
    nombre: "Anillo camafeo de conejo",
    categoria: "Joyeria",
    img: [
        "./img/joyeria/anilloconejo/anilloconejo.jpg",
         "./img/joyeria/anilloconejo/anilloconejo2.jpg.webp",
         "./img/joyeria/anilloconejo/anilloconejo3.jpg.webp"
    ],
    descripcion: "Los camafeos existen desde la antigüedad clásica, aunque alcanzaron enorme popularidad durante el siglo XIX. Tradicionalmente representaban perfiles humanos tallados sobre concha o piedra. Este delicado conejo reemplaza esos retratos convencionales por una figura tierna y fantástica, creando una versión más lúdica de una tradición centenaria.",
    favoritos: true,
    fecha_de_encuentro: new Date(2026, 4, 29),
    lugar_de_encuentro: "Tienda vintage online",
    material: "",
    color_principal: "Dorado",
    estado: "",
    motivo_de_interes: "Parece una joya salida de un cuento ilustrado.",
    precio: 260,
    marca: "",
    notas: ""
  },
  {
    id: 34,
    nombre: "Lámpara gato estirándose",
    categoria: "Lamparas",
    img: [
        "./img/lamparas/lamparagato/lamparagato.jpg",
        "./img/lamparas/lamparagato/lamparagato2.jpg.webp"
    ],
    descripcion: "Una pieza tan funcional como divertida. La silueta del gato sirve de soporte para una pantalla de vitral colorido, logrando un equilibrio perfecto entre artesanía, humor y decoración vintage. Parece capturar ese instante exacto en el que un gato se estira con total tranquilidad, convirtiendo un gesto cotidiano en una pequeña escena luminosa.",
    favoritos: true,
    fecha_de_encuentro: new Date(2025, 6, 4),
    lugar_de_encuentro: "Mercado de pulgas",
    material: "Vidrio y metal",
    color_principal: "Verde",
    estado: "Muy bueno",
    motivo_de_interes: "Tiene una postura muy graciosa y elegante a la vez.",
    precio: 610,
    marca: "",
    notas: ""
  },
  {
    id: 35,
    nombre: "Campana cangrejo",
    categoria: "Decoración",
    img: [
        "./img/baratijas/campanacangrejo/campanacangrejo.JPG",
        "./img/baratijas/campanacangrejo/campanacangrejo2.png.webp"
        ],
    descripcion: "Un objeto cotidiano convertido en escultura. La forma de cangrejo transforma una simple campana en una pieza humorística y llamativa, demostrando cómo incluso los elementos más funcionales pueden convertirse en pequeñas obras de diseño.",
    favoritos: false,
    fecha_de_encuentro: new Date(2025, 1, 9),
    lugar_de_encuentro: "Mercado de pulgas",
    material: "Metal",
    color_principal: "Plateado",
    estado: "",
    motivo_de_interes: "Me hizo gracia que una campana tuviera forma de cangrejo.",
    precio: 230,
    marca: "",
    notas: ""
  },
  {
    id: 36,
    nombre: "Caja escarabajo",
    categoria: "Decoración",
    img: [
        "./img/baratijas/insecto/insecto.jpg",
        "./img/baratijas/insecto/insecto2.webp",
        "./img/baratijas/insecto/insecto3.webp"
    ],
    descripcion: "A primera vista parece una criatura metálica, pero en realidad esconde un pequeño compartimento secreto. Los insectos han sido una fuente constante de inspiración para artistas y diseñadores, especialmente durante el Art Nouveau, cuando sus formas complejas comenzaron a aparecer en joyería y objetos decorativos.",
    favoritos: true,
    fecha_de_encuentro: new Date(2025, 7, 15),
    lugar_de_encuentro: "Anticuario",
    material: "Metal",
    color_principal: "Dorado",
    estado: "Muy bueno",
    motivo_de_interes: "Me gustan los objetos que parecen insectos y guardan secretos.",
    precio: 370,
    marca: "",
    notas: ""
  },
  {
    id: 37,
    nombre: "Monedero golondrina",
    categoria: "Accesorios",
    img: [
        "./img/baratijas/monedero.jpg"
    ],
    descripcion: "Bordado sobre terciopelo azul profundo, este monedero representa una golondrina en pleno vuelo. Tradicionalmente asociadas al regreso al hogar y a los viajes seguros, estas aves han sido símbolos de esperanza y buena fortuna en numerosas culturas.",
    favoritos: false,
    fecha_de_encuentro: new Date(2025, 6, 15),
    lugar_de_encuentro: "Tienda de segunda mano",
    material: "Terciopelo",
    color_principal: "Azul",
    estado: "Muy bueno",
    motivo_de_interes: "Siempre me gustó el simbolismo de las golondrinas.",
    precio: 220,
    marca: "",
    notas: ""
  },
  {
    id: 38,
    nombre: "Pomo decorativo",
    categoria: "Decoración",
    img: [
        "./img/baratijas/pestillo/pestillo.jpg",
        "./img/baratijas/pestillo/pestillo2.jpg.avif"
    ],
    descripcion: "Mucho antes de que existieran los interiores minimalistas, los detalles arquitectónicos eran una oportunidad para demostrar habilidad artesanal. Este pomo ornamentado transforma una puerta común en algo especial, aportando color, textura y carácter a un elemento que suele pasar desapercibido.",
    favoritos: true,
    fecha_de_encuentro: new Date(2025, 11, 1),
    lugar_de_encuentro: "Feria de antigüedades",
    material: "Cerámica y metal",
    color_principal: "Multicolor",
    estado: "",
    motivo_de_interes: "Me gusta que un detalle tan chico pueda cambiar un mueble entero.",
    precio: "",
    marca: "",
    notas: ""
  }  
]