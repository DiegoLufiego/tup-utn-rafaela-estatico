// Menú Horarios > Submenú Horarios de Cursado
window.TUP_DATA = window.TUP_DATA || {};

window.TUP_DATA.COMMISSIONS = [
  {
    "id": "com-1-1-a",
    "anio": 1,
    "cuatrimestre": 1,
    "nombre": "Comisión A (Rafaela)",
    "localidad": "Rafaela",
    "aula": "Aula 1 Planta Alta"
  },
  {
    "id": "com-1-1-b",
    "anio": 1,
    "cuatrimestre": 1,
    "nombre": "Comisión B (Rafaela)",
    "localidad": "Rafaela",
    "aula": "Aula 11 Planta Baja"
  },
  {
    "id": "com-1-1-ceres",
    "anio": 1,
    "cuatrimestre": 1,
    "nombre": "Comisión Única (Ceres)",
    "localidad": "Ceres",
    "aula": ""
  },
  {
    "id": "com-1-2-a",
    "anio": 1,
    "cuatrimestre": 2,
    "nombre": "Comisión A (Rafaela)",
    "localidad": "Rafaela",
    "aula": "Aula 1 Planta Alta"
  },
  {
    "id": "com-1-2-b",
    "anio": 1,
    "cuatrimestre": 2,
    "nombre": "Comisión B (Rafaela)",
    "localidad": "Rafaela",
    "aula": "Aula 11 Planta Baja"
  },
  {
    "id": "com-1-2-ceres",
    "anio": 1,
    "cuatrimestre": 2,
    "nombre": "Comisión Única (Ceres)",
    "localidad": "Ceres",
    "aula": ""
  },
  {
    "id": "com-2-1-a",
    "anio": 2,
    "cuatrimestre": 1,
    "nombre": "Comisión Única (Rafaela)",
    "localidad": "Rafaela",
    "aula": "Aula 6 Planta Baja"
  },
  {
    "id": "com-2-1-ceres",
    "anio": 2,
    "cuatrimestre": 1,
    "nombre": "Comisión Única (Ceres)",
    "localidad": "Ceres",
    "aula": ""
  },
  {
    "id": "com-2-2-a",
    "anio": 2,
    "cuatrimestre": 2,
    "nombre": "Comisión Única (Rafaela)",
    "localidad": "Rafaela",
    "aula": "Aula 6 Planta Baja"
  },
  {
    "id": "com-2-2-ceres",
    "anio": 2,
    "cuatrimestre": 2,
    "nombre": "Comisión Única (Ceres)",
    "localidad": "Ceres",
    "aula": ""
  }
];

window.TUP_DATA.SCHEDULES = [
  {
    "id": "h-1-1-a-1",
    "comisionId": "com-1-1-a",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "19:00 - 21:00",
    "subjectId": 4,
    "materia": "Organización Empresarial",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-7"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-a-2",
    "comisionId": "com-1-1-a",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "21:15 - 23:15",
    "subjectId": 1,
    "materia": "Programación I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-11"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-a-3",
    "comisionId": "com-1-1-a",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "19:00 - 21:00",
    "subjectId": 2,
    "materia": "Arquitectura y Sistemas Operativos",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-3"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-a-4",
    "comisionId": "com-1-1-a",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "21:15 - 23:15",
    "subjectId": 1,
    "materia": "Programación I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-13"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-a-5",
    "comisionId": "com-1-1-a",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "19:00 - 21:00",
    "subjectId": 1,
    "materia": "Programación I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-13"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-a-6",
    "comisionId": "com-1-1-a",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "21:15 - 23:15",
    "subjectId": 3,
    "materia": "Matemática",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-9"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-a-7",
    "comisionId": "com-1-1-a",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "19:00 - 21:00",
    "subjectId": 2,
    "materia": "Arquitectura y Sistemas Operativos",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-3"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-a-8",
    "comisionId": "com-1-1-a",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "21:15 - 23:15",
    "subjectId": 1,
    "materia": "Programación I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-11"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-a-9",
    "comisionId": "com-1-1-a",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "19:00 - 21:00",
    "subjectId": 3,
    "materia": "Matemática",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-9"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-a-10",
    "comisionId": "com-1-1-a",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "21:15 - 23:15",
    "subjectId": 4,
    "materia": "Organización Empresarial",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-7"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-b-1",
    "comisionId": "com-1-1-b",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "19:00 - 21:00",
    "subjectId": 4,
    "materia": "Organización Empresarial",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-1"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-b-2",
    "comisionId": "com-1-1-b",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "21:15 - 23:15",
    "subjectId": 2,
    "materia": "Arquitectura y Sistemas Operativos",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-14"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-b-3",
    "comisionId": "com-1-1-b",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "19:00 - 21:00",
    "subjectId": 1,
    "materia": "Programación I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-13"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-b-4",
    "comisionId": "com-1-1-b",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "21:15 - 23:15",
    "subjectId": 1,
    "materia": "Programación I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-4"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-b-5",
    "comisionId": "com-1-1-b",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "19:00 - 21:00",
    "subjectId": 3,
    "materia": "Matemática",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-8"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-b-6",
    "comisionId": "com-1-1-b",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "21:15 - 23:15",
    "subjectId": 1,
    "materia": "Programación I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-13"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-b-7",
    "comisionId": "com-1-1-b",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "19:00 - 21:00",
    "subjectId": 1,
    "materia": "Programación I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-4"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-b-8",
    "comisionId": "com-1-1-b",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "21:15 - 23:15",
    "subjectId": 4,
    "materia": "Organización Empresarial",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-1"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-b-9",
    "comisionId": "com-1-1-b",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "19:00 - 21:00",
    "subjectId": 2,
    "materia": "Arquitectura y Sistemas Operativos",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-14"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-b-10",
    "comisionId": "com-1-1-b",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "21:15 - 23:15",
    "subjectId": 3,
    "materia": "Matemática",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-8"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-a-1",
    "comisionId": "com-1-2-a",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "19:00 - 21:00",
    "subjectId": 5,
    "materia": "Programación II",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-16"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-a-2",
    "comisionId": "com-1-2-a",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "21:15 - 23:15",
    "subjectId": 7,
    "materia": "Base de Datos I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-12"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-a-3",
    "comisionId": "com-1-2-a",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "19:00 - 21:00",
    "subjectId": 7,
    "materia": "Base de Datos I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-12"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-a-4",
    "comisionId": "com-1-2-a",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "21:15 - 23:15",
    "subjectId": 5,
    "materia": "Programación II",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-4"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-a-5",
    "comisionId": "com-1-2-a",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "19:00 - 21:00",
    "subjectId": 6,
    "materia": "Probabilidad y Estadística",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-5",
      "prof-9"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-a-6",
    "comisionId": "com-1-2-a",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "21:15 - 23:15",
    "subjectId": 8,
    "materia": "Inglés I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-6"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-a-7",
    "comisionId": "com-1-2-a",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "19:00 - 21:00",
    "subjectId": 8,
    "materia": "Inglés I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-6"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-a-8",
    "comisionId": "com-1-2-a",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "21:15 - 23:15",
    "subjectId": 6,
    "materia": "Probabilidad y Estadística",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-5",
      "prof-9"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-a-9",
    "comisionId": "com-1-2-a",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "19:00 - 21:00",
    "subjectId": 5,
    "materia": "Programación II",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-16"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-a-10",
    "comisionId": "com-1-2-a",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "21:15 - 23:15",
    "subjectId": 5,
    "materia": "Programación II",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-4"
    ],
    "aula": "Aula 1 Planta Alta",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-b-1",
    "comisionId": "com-1-2-b",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "19:00 - 21:00",
    "subjectId": 7,
    "materia": "Base de Datos I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-12"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-b-2",
    "comisionId": "com-1-2-b",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "21:15 - 23:15",
    "subjectId": 5,
    "materia": "Programación II",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-16"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-b-3",
    "comisionId": "com-1-2-b",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "19:00 - 21:00",
    "subjectId": 5,
    "materia": "Programación II",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-4"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-b-4",
    "comisionId": "com-1-2-b",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "21:15 - 23:15",
    "subjectId": 7,
    "materia": "Base de Datos I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-12"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-b-5",
    "comisionId": "com-1-2-b",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "19:00 - 21:00",
    "subjectId": 8,
    "materia": "Inglés I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-6"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-b-6",
    "comisionId": "com-1-2-b",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "21:15 - 23:15",
    "subjectId": 6,
    "materia": "Probabilidad y Estadística",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-5",
      "prof-9"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-b-7",
    "comisionId": "com-1-2-b",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "19:00 - 21:00",
    "subjectId": 6,
    "materia": "Probabilidad y Estadística",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-5",
      "prof-9"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-b-8",
    "comisionId": "com-1-2-b",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "21:15 - 23:15",
    "subjectId": 8,
    "materia": "Inglés I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-6"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-b-9",
    "comisionId": "com-1-2-b",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "19:00 - 21:00",
    "subjectId": 5,
    "materia": "Programación II",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-4"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-b-10",
    "comisionId": "com-1-2-b",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "21:15 - 23:15",
    "subjectId": 5,
    "materia": "Programación II",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-16"
    ],
    "aula": "Aula 11 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-a-1",
    "comisionId": "com-2-1-a",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "19:00 - 21:00",
    "subjectId": 9,
    "materia": "Programación III",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-17"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-a-2",
    "comisionId": "com-2-1-a",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "21:15 - 23:15",
    "subjectId": 10,
    "materia": "Base de Datos II",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-17"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-a-3",
    "comisionId": "com-2-1-a",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "19:00 - 21:00",
    "subjectId": 10,
    "materia": "Base de Datos II",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-17"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-a-4",
    "comisionId": "com-2-1-a",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "21:15 - 23:15",
    "subjectId": 9,
    "materia": "Programación III",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-10"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-a-5",
    "comisionId": "com-2-1-a",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "19:00 - 21:00",
    "subjectId": 11,
    "materia": "Metodología de Sistemas I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-15"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-a-6",
    "comisionId": "com-2-1-a",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "21:15 - 23:15",
    "subjectId": 12,
    "materia": "Inglés II",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-6"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-a-7",
    "comisionId": "com-2-1-a",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "19:00 - 21:00",
    "subjectId": 12,
    "materia": "Inglés II",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-6"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-a-8",
    "comisionId": "com-2-1-a",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "21:15 - 23:15",
    "subjectId": 9,
    "materia": "Programación III",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-17"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-a-9",
    "comisionId": "com-2-1-a",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "19:00 - 21:00",
    "subjectId": 11,
    "materia": "Metodología de Sistemas I",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-15"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-a-10",
    "comisionId": "com-2-1-a",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "21:15 - 23:15",
    "subjectId": 9,
    "materia": "Programación III",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-10"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-a-1",
    "comisionId": "com-2-2-a",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "19:00 - 21:00",
    "subjectId": 16,
    "materia": "Legislación",
    "localidad": "Rafaela",
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-a-2",
    "comisionId": "com-2-2-a",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "21:15 - 23:15",
    "subjectId": 13,
    "materia": "Programación IV",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-10"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-a-3",
    "comisionId": "com-2-2-a",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "19:00 - 21:00",
    "subjectId": 14,
    "materia": "Metodología de Sistemas II",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-2"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-a-4",
    "comisionId": "com-2-2-a",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "21:15 - 23:15",
    "subjectId": 13,
    "materia": "Programación IV",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-10"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-a-5",
    "comisionId": "com-2-2-a",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "19:00 - 21:00",
    "subjectId": 17,
    "materia": "Gestión de Desarrollo de Software",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-12"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-a-6",
    "comisionId": "com-2-2-a",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "21:15 - 23:15",
    "subjectId": 13,
    "materia": "Programación IV",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-10"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-a-7",
    "comisionId": "com-2-2-a",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "19:00 - 21:00",
    "subjectId": 14,
    "materia": "Metodología de Sistemas II",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-2"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-a-8",
    "comisionId": "com-2-2-a",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "21:15 - 23:15",
    "subjectId": 13,
    "materia": "Programación IV",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-10"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-a-9",
    "comisionId": "com-2-2-a",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "19:00 - 21:00",
    "subjectId": 15,
    "materia": "Introducción al Análisis de Datos",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-12"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-a-10",
    "comisionId": "com-2-2-a",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "21:15 - 23:15",
    "subjectId": 17,
    "materia": "Gestión de Desarrollo de Software",
    "localidad": "Rafaela",
    "professorIds": [
      "prof-12"
    ],
    "aula": "Aula 6 Planta Baja",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-ceres-1",
    "comisionId": "com-1-1-ceres",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "19:15 - 21:15",
    "subjectId": 4,
    "materia": "Organización Empresarial",
    "localidad": "Ceres",
    "professorIds": [
      "prof-18"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-ceres-2",
    "comisionId": "com-1-1-ceres",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "21:30 - 23:30",
    "subjectId": 4,
    "materia": "Organización Empresarial",
    "localidad": "Ceres",
    "professorIds": [
      "prof-18"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-ceres-3",
    "comisionId": "com-1-1-ceres",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "19:15 - 21:15",
    "subjectId": 1,
    "materia": "Programación I",
    "localidad": "Ceres",
    "professorIds": [
      "prof-19"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-ceres-4",
    "comisionId": "com-1-1-ceres",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "21:30 - 23:30",
    "subjectId": 1,
    "materia": "Programación I",
    "localidad": "Ceres",
    "professorIds": [
      "prof-19"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-ceres-5",
    "comisionId": "com-1-1-ceres",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "19:15 - 21:15",
    "subjectId": 2,
    "materia": "Arquitectura y Sistemas Operativos",
    "localidad": "Ceres",
    "professorIds": [
      "prof-20"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-ceres-6",
    "comisionId": "com-1-1-ceres",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "21:30 - 23:30",
    "subjectId": 1,
    "materia": "Programación I",
    "localidad": "Ceres",
    "professorIds": [
      "prof-19"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-ceres-7",
    "comisionId": "com-1-1-ceres",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "19:15 - 21:15",
    "subjectId": 2,
    "materia": "Arquitectura y Sistemas Operativos",
    "localidad": "Ceres",
    "professorIds": [
      "prof-20"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-ceres-8",
    "comisionId": "com-1-1-ceres",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "21:30 - 23:30",
    "subjectId": 1,
    "materia": "Programación I",
    "localidad": "Ceres",
    "professorIds": [
      "prof-19"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-ceres-9",
    "comisionId": "com-1-1-ceres",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "19:15 - 21:15",
    "subjectId": 3,
    "materia": "Matemática",
    "localidad": "Ceres",
    "professorIds": [
      "prof-21"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-1-ceres-10",
    "comisionId": "com-1-1-ceres",
    "anio": 1,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "21:30 - 23:30",
    "subjectId": 3,
    "materia": "Matemática",
    "localidad": "Ceres",
    "professorIds": [
      "prof-21"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-ceres-1",
    "comisionId": "com-2-1-ceres",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "19:15 - 21:15",
    "subjectId": 12,
    "materia": "Inglés II",
    "localidad": "Ceres",
    "professorIds": [
      "prof-22"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-ceres-2",
    "comisionId": "com-2-1-ceres",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "21:30 - 23:30",
    "subjectId": 9,
    "materia": "Programación III",
    "localidad": "Ceres",
    "professorIds": [
      "prof-23"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-ceres-3",
    "comisionId": "com-2-1-ceres",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "19:15 - 21:15",
    "subjectId": 12,
    "materia": "Inglés II",
    "localidad": "Ceres",
    "professorIds": [
      "prof-22"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-ceres-4",
    "comisionId": "com-2-1-ceres",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "21:30 - 23:30",
    "subjectId": 9,
    "materia": "Programación III",
    "localidad": "Ceres",
    "professorIds": [
      "prof-23"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-ceres-5",
    "comisionId": "com-2-1-ceres",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "19:15 - 21:15",
    "subjectId": 11,
    "materia": "Metodología de Sistemas I",
    "localidad": "Ceres",
    "professorIds": [
      "prof-19"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-ceres-6",
    "comisionId": "com-2-1-ceres",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "21:30 - 23:30",
    "subjectId": 10,
    "materia": "Base de Datos II",
    "localidad": "Ceres",
    "professorIds": [
      "prof-23"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-ceres-7",
    "comisionId": "com-2-1-ceres",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "19:15 - 21:15",
    "subjectId": 11,
    "materia": "Metodología de Sistemas I",
    "localidad": "Ceres",
    "professorIds": [
      "prof-19"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-ceres-8",
    "comisionId": "com-2-1-ceres",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "21:30 - 23:30",
    "subjectId": 10,
    "materia": "Base de Datos II",
    "localidad": "Ceres",
    "professorIds": [
      "prof-23"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-ceres-9",
    "comisionId": "com-2-1-ceres",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "19:15 - 21:15",
    "subjectId": 9,
    "materia": "Programación III",
    "localidad": "Ceres",
    "professorIds": [
      "prof-23"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-1-ceres-10",
    "comisionId": "com-2-1-ceres",
    "anio": 2,
    "cuatrimestre": 1,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "21:30 - 23:30",
    "subjectId": 9,
    "materia": "Programación III",
    "localidad": "Ceres",
    "professorIds": [
      "prof-23"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-ceres-1",
    "comisionId": "com-1-2-ceres",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "19:15 - 21:15",
    "subjectId": 8,
    "materia": "Inglés I",
    "localidad": "Ceres",
    "professorIds": [
      "prof-22"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-ceres-2",
    "comisionId": "com-1-2-ceres",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "21:30 - 23:30",
    "subjectId": 5,
    "materia": "Programación II",
    "localidad": "Ceres",
    "professorIds": [
      "prof-24"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-ceres-3",
    "comisionId": "com-1-2-ceres",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "19:15 - 21:15",
    "subjectId": 8,
    "materia": "Inglés I",
    "localidad": "Ceres",
    "professorIds": [
      "prof-22"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-ceres-4",
    "comisionId": "com-1-2-ceres",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "21:30 - 23:30",
    "subjectId": 7,
    "materia": "Base de Datos I",
    "localidad": "Ceres",
    "professorIds": [
      "prof-23"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-ceres-5",
    "comisionId": "com-1-2-ceres",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "19:15 - 21:15",
    "subjectId": 7,
    "materia": "Base de Datos I",
    "localidad": "Ceres",
    "professorIds": [
      "prof-23"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-ceres-6",
    "comisionId": "com-1-2-ceres",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "21:30 - 23:30",
    "subjectId": 5,
    "materia": "Programación II",
    "localidad": "Ceres",
    "professorIds": [
      "prof-24"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-ceres-7",
    "comisionId": "com-1-2-ceres",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "19:15 - 21:15",
    "subjectId": 5,
    "materia": "Programación II",
    "localidad": "Ceres",
    "professorIds": [
      "prof-24"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-ceres-8",
    "comisionId": "com-1-2-ceres",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "21:30 - 23:30",
    "subjectId": 5,
    "materia": "Programación II",
    "localidad": "Ceres",
    "professorIds": [
      "prof-24"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-ceres-9",
    "comisionId": "com-1-2-ceres",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "19:15 - 21:15",
    "subjectId": 6,
    "materia": "Probabilidad y Estadística",
    "localidad": "Ceres",
    "professorIds": [
      "prof-21"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-1-2-ceres-10",
    "comisionId": "com-1-2-ceres",
    "anio": 1,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "21:30 - 23:30",
    "subjectId": 6,
    "materia": "Probabilidad y Estadística",
    "localidad": "Ceres",
    "professorIds": [
      "prof-21"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-ceres-1",
    "comisionId": "com-2-2-ceres",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "19:15 - 21:15",
    "subjectId": 13,
    "materia": "Programación IV",
    "localidad": "Ceres",
    "professorIds": [
      "prof-23"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-ceres-2",
    "comisionId": "com-2-2-ceres",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Lunes",
    "horario": "21:30 - 23:30",
    "subjectId": 13,
    "materia": "Programación IV",
    "localidad": "Ceres",
    "professorIds": [
      "prof-23"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-ceres-3",
    "comisionId": "com-2-2-ceres",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "19:15 - 21:15",
    "subjectId": 16,
    "materia": "Legislación",
    "localidad": "Ceres",
    "professorIds": [
      "prof-25"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-ceres-4",
    "comisionId": "com-2-2-ceres",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Martes",
    "horario": "21:30 - 23:30",
    "subjectId": 14,
    "materia": "Metodología de Sistemas II",
    "localidad": "Ceres",
    "professorIds": [
      "prof-24"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-ceres-5",
    "comisionId": "com-2-2-ceres",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "19:15 - 21:15",
    "subjectId": 14,
    "materia": "Metodología de Sistemas II",
    "localidad": "Ceres",
    "professorIds": [
      "prof-24"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-ceres-6",
    "comisionId": "com-2-2-ceres",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Miércoles",
    "horario": "21:30 - 23:30",
    "subjectId": 17,
    "materia": "Gestión de Desarrollo de Software",
    "localidad": "Ceres",
    "professorIds": [
      "prof-12"
    ],
    "aula": "",
    "modalidad": "Virtual"
  },
  {
    "id": "h-2-2-ceres-7",
    "comisionId": "com-2-2-ceres",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "19:15 - 21:15",
    "subjectId": 17,
    "materia": "Gestión de Desarrollo de Software",
    "localidad": "Ceres",
    "professorIds": [
      "prof-12"
    ],
    "aula": "",
    "modalidad": "Virtual"
  },
  {
    "id": "h-2-2-ceres-8",
    "comisionId": "com-2-2-ceres",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Jueves",
    "horario": "21:30 - 23:30",
    "subjectId": 15,
    "materia": "Introducción al Análisis de Datos",
    "localidad": "Ceres",
    "professorIds": [
      "prof-12"
    ],
    "aula": "",
    "modalidad": "Virtual"
  },
  {
    "id": "h-2-2-ceres-9",
    "comisionId": "com-2-2-ceres",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "19:15 - 21:15",
    "subjectId": 13,
    "materia": "Programación IV",
    "localidad": "Ceres",
    "professorIds": [
      "prof-23"
    ],
    "aula": "",
    "modalidad": "Presencial"
  },
  {
    "id": "h-2-2-ceres-10",
    "comisionId": "com-2-2-ceres",
    "anio": 2,
    "cuatrimestre": 2,
    "turno": "Noche",
    "dia": "Viernes",
    "horario": "21:30 - 23:30",
    "subjectId": 13,
    "materia": "Programación IV",
    "localidad": "Ceres",
    "professorIds": [
      "prof-23"
    ],
    "aula": "",
    "modalidad": "Presencial"
  }
];
