// Menú Ingreso Alumnos > Formulario
window.TUP_DATA = window.TUP_DATA || {};

window.TUP_DATA.FORMULARIO = {
  titulo: "Formulario de Registro",
  subtitulo: "Completá tus datos: Legajo, Apellido, Nombre y Email.",
  // Planilla destino:
  // https://docs.google.com/spreadsheets/d/11dyTG13Y2uf4BnDe8wmwinw1DoYv8LCHgL1-C98ZqXo/edit?gid=0#gid=0
  // Pegá acá la URL /exec de Google Apps Script (Extensiones > Apps Script > Implementar):
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbxgMg9YyC4gCPFOeL03HYF2zY2R_Zx5AWyOPVg44NrL0CyxCnRFCuijG31OQvMvCoLt3w/exec",
  // Opcional (si usás Google Forms): URL ".../formResponse" y códigos "entry.XXXX"
  formActionUrl: "",
  entries: {
    legajo: "",
    apellido: "",
    nombre: "",
    email: ""
  },
  embedUrl: ""
};
