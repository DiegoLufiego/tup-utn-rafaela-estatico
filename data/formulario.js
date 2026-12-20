// Menú Más Info > Formulario / Consultas (Google Forms integrado)
window.TUP_DATA = window.TUP_DATA || {};

window.TUP_DATA.FORMULARIO = {
  titulo: "Formulario de Contacto y Consultas",
  subtitulo:
    "Completá tus datos (Legajo, Apellido, Nombre y Email) para enviarnos tu consulta o comentario.",
  // Opción A (recomendada): envío directo desde el formulario del sitio hacia Google Forms.
  // Pegá la URL ".../formResponse" de tu Google Form y los códigos "entry.XXXX" de cada campo.
  formActionUrl: "",
  entries: {
    legajo: "",
    apellido: "",
    nombre: "",
    email: "",
    comentario: ""
  },
  // Opción B (alternativa): si preferís incrustar el iframe oficial de Google Forms,
  // pegá acá la URL ".../viewform?embedded=true".
  embedUrl: ""
};
