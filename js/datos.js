/* ALBORA · datos de la tienda
   ---------------------------------------------------------------
   Este es el único archivo que hay que tocar para poner precios,
   formas de pago o cambiar un texto de las velas. Guarda y vuelve
   a abrir la página: no hace falta nada más.

   PRECIOS: en cada vela, cambia  precio: null  por el número,
   por ejemplo  precio: 45  o  precio: 45.9  (sin "S/").
   Mientras alguna vela siga en null, la tienda no muestra precios
   ni total y avisa que el precio se confirma por WhatsApp.

   CADA VELA TIENE SU PÁGINA (pide-un-deseo.html, deseo-divino.html…).
   Sus textos salen en la tienda y en su página:
     intencion    el rótulo de color ("Alegría y felicidad")
     frase        el primer párrafo
     fragancia    el segundo párrafo: cómo es su aroma
     notas        las notas aromáticas, en minúscula y por separado
     ideal        "Ideal para": cada momento por separado, en minúscula
     afirmacion   lo que va después de "Al encender, intenciona:",
                  sin comillas ni punto final (los pone la tienda)
   foco = qué parte del video se ve en el celular (0 izquierda,
          100 derecha); solo se toca si se cambia el video.          */

var ALBORA = {
  marca: "ALBORA",
  whatsapp: "51968271656",          // código de país + número, sin + ni espacios
  telefono: "968 271 656",
  web: "alboravelas.com",
  moneda: "S/",
  entrega: "Envíos previa coordinación.",
  pagos: [],                        // ejemplo: ["Yape", "Plin", "Transferencia"]. Vacío = no se muestra.
  cuarzo: "Tres cuarzos naturales", // sale en cada tarjeta y en la ficha de cada vela

  velas: [
    {
      id: "pide_un_deseo",
      nombre: "Pide un Deseo",
      intencion: "Alegría y felicidad",
      frase: "Celebra la magia de vivir, la ilusión de los nuevos comienzos y la emoción de soñar.",
      fragancia: "Una fragancia luminosa y festiva que invita a celebrar cada vuelta al sol, agradecer lo vivido y brindar por todo lo que está por venir.",
      notas: ["prosecco rosado", "peonía", "ámbar", "naranja"],
      ideal: ["cumpleaños", "logros", "celebraciones", "nuevos ciclos"],
      afirmacion: "Recibo la alegría y las oportunidades con ilusión y gratitud",
      tono: "#C87A65",
      precio: null,
      foco: 74
    },
    {
      id: "deseo_divino",
      nombre: "Deseo Divino",
      intencion: "Amor y sensualidad",
      frase: "Honra tu esencia, despierta tu sensualidad y celebra el amor que nace en ti.",
      fragancia: "Una fragancia envolvente y seductora que acompaña momentos de intimidad, magnetismo personal y conexión afectiva.",
      notas: ["granada", "maracuyá", "vainilla", "orquídea"],
      ideal: ["amor propio", "encuentros románticos", "aniversarios", "rituales de autocuidado"],
      afirmacion: "Honro mi valor y me abro al amor sincero, libre y recíproco",
      tono: "#B87A82",
      precio: null,
      foco: 100
    },
    {
      id: "lazos_de_amor",
      nombre: "Lazos de Amor",
      intencion: "Unión familiar",
      frase: "Ilumina tu hogar y celebra los vínculos que le dan sentido a tu vida.",
      fragancia: "Una fragancia cálida y acogedora que evoca recuerdos entrañables, abrazos sinceros y la alegría de compartir con quienes amas.",
      notas: ["bayas rojas", "canela", "manzana"],
      ideal: ["encuentros familiares", "celebraciones", "regalos para el hogar"],
      afirmacion: "El amor, la escucha y el respeto fortalecen nuestros lazos",
      tono: "#BA96B0",
      precio: null,
      foco: 85
    },
    {
      id: "serenidad_del_alma",
      nombre: "Serenidad del Alma",
      intencion: "Paz y armonía",
      frase: "Regálate una pausa, respira y vuelve a tu centro.",
      fragancia: "Una delicada composición floral, herbal y amaderada que invita a disfrutar momentos de tranquilidad, equilibrio y conexión interior.",
      notas: ["lavanda", "tilo", "té blanco", "sándalo"],
      ideal: ["autocuidado", "lectura", "meditación", "momentos de descanso"],
      afirmacion: "Mi mente se aquieta, mi corazón se suaviza y descanso en paz",
      tono: "#8E8CA3",
      precio: null,
      foco: 78
    },
    {
      id: "abundancia_infinita",
      nombre: "Abundancia Infinita",
      intencion: "Prosperidad y éxito",
      frase: "Agradece lo que tienes, reconoce tus posibilidades y enciende tus nuevos propósitos.",
      fragancia: "Una fragancia vibrante y sofisticada, inspirada en la prosperidad, la expansión y la celebración de tus logros.",
      notas: ["champán", "nectarina", "naranja", "canela"],
      ideal: ["emprendimientos", "nuevos proyectos", "inauguraciones", "rituales de prosperidad"],
      afirmacion: "Cultivo la prosperidad con gratitud, confianza y acción",
      tono: "#7E9785",
      precio: null,
      foco: 98
    },
    {
      id: "conexion",
      nombre: "Conexión",
      intencion: "Elevación espiritual",
      frase: "Enciende tu luz interior, escucha tu intuición y reconecta con tu esencia.",
      fragancia: "Una profunda composición de maderas y resinas aromáticas que evoca introspección, serenidad y espiritualidad.",
      notas: ["sándalo", "cedro", "pachulí", "mirra", "palo santo"],
      ideal: ["meditación", "oración", "gratitud", "prácticas espirituales"],
      afirmacion: "Confío en mi voz interior y camino con serenidad y claridad",
      tono: "#7792A5",
      precio: null,
      foco: 88
    }
  ]
};
