/* ALBORA · datos de la tienda
   ---------------------------------------------------------------
   Este es el único archivo que hay que tocar para poner precios,
   formas de pago o cambiar un texto. Guarda y vuelve a abrir
   la página: no hace falta nada más.

   PRECIOS: en cada vela, cambia  precio: null  por el número,
   por ejemplo  precio: 45  o  precio: 45.9  (sin "S/").
   Mientras alguna vela siga en null, la tienda no muestra precios
   ni total y avisa que el total se confirma por WhatsApp.

   CADA VELA TIENE SU PÁGINA (pide-un-deseo.html, deseo-divino.html…).
   Lo que sale en la tienda:   nombre, intencion, frase, ideal, notas.
   Lo que sale en su página:   además, huele, aroma, cita, historia,
                               momentos y ritual.
   foco = qué parte del video se ve en el celular (0 izquierda,
          100 derecha); solo se toca si se cambia el video.          */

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
      precio: null,

      huele: "brindis y flores",
      aroma: "Cálido y vibrante. El prosecco rosado y la naranja chispean, la peonía lo vuelve floral y el ámbar deja un fondo suave.",
      cita: "Un cumpleaños no es solo una fecha: es el inicio de tu año personal.",
      historia: "Pide un Deseo celebra cada nueva vuelta al sol. Al encenderla, su aroma acompaña la alegría, el agradecimiento y eso que eliges para tu nuevo año de vida.",
      momentos: ["Cumpleaños", "Logros", "Nuevos comienzos"],
      ritual: "Enciéndela el día de tu cumpleaños, antes de la torta, y pide tu deseo.",
      foco: 74
    },
    {
      id: "deseo_divino",
      nombre: "Deseo Divino",
      intencion: "Amor y Sensualidad",
      frase: "Un ritual de amor propio y magnetismo.",
      ideal: "Tu rutina nocturna, escribir en tu diario o una cena especial.",
      notas: ["granada", "maracuyá", "vainilla", "orquídea"],
      tono: "#B87A82",
      precio: null,

      huele: "fruta madura y vainilla",
      aroma: "Envolvente y frutal. Granada y maracuyá jugosos, vainilla cremosa y el toque floral de la orquídea.",
      cita: "El amor que manifiestas afuera es el reflejo de cómo habitas tu propio espacio.",
      historia: "Deseo Divino está pensada para despertar el magnetismo personal, la ternura y el amor propio. Su aroma convierte tu habitación en un refugio íntimo, donde volver a ti se vuelve un ritual diario.",
      momentos: ["Tu rutina nocturna", "Escribir en tu diario", "Una cena especial"],
      ritual: "Enciéndela al final del día, mientras escribes en tu diario o te preparas para una cena especial.",
      foco: 100
    },
    {
      id: "lazos_de_amor",
      nombre: "Lazos de Amor",
      intencion: "Unión Familiar",
      frase: "Para armonizar el hogar y reunir a quienes más quieres.",
      ideal: "Reuniones familiares, cenas de Navidad y regalo para anfitriones.",
      notas: ["bayas rojas", "canela", "manzana"],
      tono: "#BA96B0",
      precio: null,

      huele: "casa en fiestas",
      aroma: "Cálido y hogareño. Bayas rojas, manzana recién cortada y la canela que recuerda a la cocina de casa.",
      cita: "Lo que hace inolvidable una reunión es la energía que se siente alrededor de la mesa.",
      historia: "Lazos de Amor nació para armonizar el hogar, suavizar tensiones y fortalecer la unión en los momentos compartidos.",
      momentos: ["Reuniones familiares", "Cenas de Navidad", "Regalo para anfitriones"],
      ritual: "Enciéndela en el centro de la mesa antes de que lleguen tus invitados.",
      foco: 85
    },
    {
      id: "serenidad_del_alma",
      nombre: "Serenidad del Alma",
      intencion: "Paz y Armonía",
      frase: "Tu pausa para volver a la calma.",
      ideal: "Autocuidado, noches de descanso y rincones de lectura.",
      notas: ["lavanda", "tilo", "té blanco", "sándalo"],
      tono: "#8E8CA3",
      precio: null,

      huele: "lavanda y té blanco",
      aroma: "Limpio y herbal. Lavanda y tilo que invitan a soltar el día, té blanco y un fondo suave de sándalo.",
      cita: "La calma también se elige: empieza por regalarte un momento.",
      historia: "Serenidad del Alma está hecha para bajar el ritmo y recuperar la armonía. Su aroma convierte el final del día en un refugio.",
      momentos: ["Autocuidado", "Noches de descanso", "Rincones de lectura"],
      ritual: "Enciéndela mientras lees, tomas un baño o simplemente respiras.",
      foco: 78
    },
    {
      id: "abundancia_infinita",
      nombre: "Abundancia Infinita",
      intencion: "Prosperidad y Éxito",
      frase: "Claridad y enfoque para lo que eliges crear.",
      ideal: "Emprendedores, nuevos proyectos e inauguraciones.",
      notas: ["champán", "nectarina", "naranja", "canela"],
      tono: "#7E9785",
      precio: null,

      huele: "champán y cítricos",
      aroma: "Brillante y especiado. Champán y nectarina, naranja fresca y una pizca de canela.",
      cita: "La abundancia empieza con claridad sobre lo que eliges crear.",
      historia: "Abundancia Infinita acompaña tus metas con gratitud y expansión. Va bien en tu escritorio, junto a tu diario de metas o al empezar un proyecto.",
      momentos: ["Emprendedores", "Nuevos proyectos", "Inauguraciones"],
      ritual: "Enciéndela en tu escritorio cuando escribas tus metas o empieces algo nuevo.",
      foco: 98
    },
    {
      id: "conexion",
      nombre: "Conexión",
      intencion: "Elevación Espiritual",
      frase: "Un momento de silencio para escucharte.",
      ideal: "Meditación, yoga y momentos de introspección.",
      notas: ["sándalo", "cedro", "pachulí", "mirra", "palo santo"],
      tono: "#7792A5",
      precio: null,

      huele: "maderas y resinas",
      aroma: "Profundo y sereno. Sándalo, cedro y pachulí, con la mirra y el palo santo de los rituales.",
      cita: "En el silencio encuentras la frecuencia de lo que de verdad importa.",
      historia: "Conexión acompaña tu meditación y tus prácticas de gratitud. Su aroma de maderas y resinas invita a respirar más lento.",
      momentos: ["Meditación", "Yoga", "Momentos de introspección"],
      ritual: "Enciéndela antes de meditar o de tu práctica de yoga, y respira más lento.",
      foco: 88
    }
  ]
};
