// Menú Ingreso Alumnos > Formulario / Consultas
window.TUP_DATA = window.TUP_DATA || {};

window.TUP_DATA.FORMULARIO = {
  titulo: "Formulario de Contacto y Consultas",
  subtitulo:
    "Completá tus datos (Legajo, Apellido, Nombre y Email) para enviarnos tu consulta o comentario.",
  // Planilla destino:
  // https://docs.google.com/spreadsheets/d/11dyTG13Y2uf4BnDe8wmwinw1DoYv8LCHgL1-C98ZqXo/edit?gid=0#gid=0
  // Opción 1 (directo a la planilla): pegá acá la URL /exec de Google Apps Script.
  appsScriptUrl: "",
  // Opción 2 (Google Forms): pegá la URL ".../formResponse" y los códigos "entry.XXXX".
  formActionUrl: "",
  entries: {
    legajo: "",
    apellido: "",
    nombre: "",
    email: "",
    comentario: ""
  },
  // Opción 3 (iframe oficial de Google Forms): URL ".../viewform?embedded=true".
  embedUrl: ""
};
