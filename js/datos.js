/* ALBORA · datos de la tienda
   ---------------------------------------------------------------
   Este es el único archivo que hay que tocar para poner precios,
   formas de pago o cambiar un texto. Guarda y vuelve a abrir
   index.html: no hace falta nada más.

   PRECIOS: en cada vela, cambia  precio: null  por el número,
   por ejemplo  precio: 45  o  precio: 45.9  (sin "S/").
   Mientras alguna vela siga en null, la tienda no muestra precios
   ni total y avisa que el total se confirma por WhatsApp.          */

var ALBORA = {
  marca: "ALBORA",
  whatsapp: "51968271656",          // código de país + número, sin + ni espacios
  telefono: "968 271 656",
  web: "alboravelas.com",
  moneda: "S/",
  entrega: "Hacemos delivery donde tú nos digas.",
  pagos: [],                        // ejemplo: ["Yape", "Plin", "Transferencia"]. Vacío = no se muestra.
  cuarzo: "3 piedras naturales, de colores distintos.",   // sale en la ficha de cada vela

  velas: [
    {
      id: "pide_un_deseo",
      nombre: "Pide un Deseo",
      intencion: "Alegría y Felicidad",
      frase: "El regalo para celebrar una nueva vuelta al sol.",
      ideal: "Cumpleaños, logros y nuevos comienzos.",
      notas: ["prosecco rosado", "peonía", "ámbar", "naranja"],
      tono: "#C87A65",
      precio: null
    },
    {
      id: "deseo_divino",
      nombre: "Deseo Divino",
      intencion: "Amor y Sensualidad",
      frase: "Un ritual de amor propio y magnetismo.",
      ideal: "Tu rutina nocturna, escribir en tu diario o una cena especial.",
      notas: ["granada", "maracuyá", "vainilla", "orquídea"],
      tono: "#B87A82",
      precio: null
    },
    {
      id: "lazos_de_amor",
      nombre: "Lazos de Amor",
      intencion: "Unión Familiar",
      frase: "Para armonizar el hogar y reunir a quienes más quieres.",
      ideal: "Reuniones familiares, cenas de Navidad y regalo para anfitriones.",
      notas: ["bayas rojas", "canela", "manzana"],
      tono: "#BA96B0",
      precio: null
    },
    {
      id: "serenidad_del_alma",
      nombre: "Serenidad del Alma",
      intencion: "Paz y Armonía",
      frase: "Tu pausa para volver a la calma.",
      ideal: "Autocuidado, noches de descanso y rincones de lectura.",
      notas: ["lavanda", "tilo", "té blanco", "sándalo"],
      tono: "#8E8CA3",
      precio: null
    },
    {
      id: "abundancia_infinita",
      nombre: "Abundancia Infinita",
      intencion: "Prosperidad y Éxito",
      frase: "Claridad y enfoque para lo que eliges crear.",
      ideal: "Emprendedores, nuevos proyectos e inauguraciones.",
      notas: ["champán", "nectarina", "naranja", "canela"],
      tono: "#7E9785",
      precio: null
    },
    {
      id: "conexion",
      nombre: "Conexión",
      intencion: "Elevación Espiritual",
      frase: "Un momento de silencio para escucharte.",
      ideal: "Meditación, yoga y momentos de introspección.",
      notas: ["sándalo", "cedro", "pachulí", "mirra", "palo santo"],
      tono: "#7792A5",
      precio: null
    }
  ]
};
