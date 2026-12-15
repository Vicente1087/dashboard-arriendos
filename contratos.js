// Estado de cada propiedad para la pestaña Propiedades/Contratos, a mano
// (ya no se adivina del Sheet - daba problemas con tildes/espacios/palabras
// nuevas). Si una propiedad NO aparece acá, se asume "arrendada" por defecto
// (es el caso más común) - solo hay que listar las que NO son "arrendada".
// Valores válidos: "uso-interno", "remodelacion", "vacante".
const ESTADOS = {
  "Versalles 3036, Bodega 19": "uso-interno",
  "Presidente Riesco 4123 Dpto 72, Estacionamiento 24, Bodega ..": "uso-interno",
  "Ahumada 312,  Of.720": "vacante",
  "Augusto Ovalle 1360 Dpto 801, Estacionamiento, Bodega": "uso-interno",
  "6 Norte": "uso-interno",
};

// Datos de contratos mantenidos A MANO (no vienen del Google Sheet, no se
// borran cuando se actualizan los datos de arriendo). Se combinan con la lista
// de propiedades por el nombre EXACTO de la propiedad.
//
// Para agregar una propiedad nueva, cópiate el bloque de abajo y complétalo.
const CONTRATOS = {
  "Carmén Sylva 2315, Dpto 507": {
    arrendatario: "Felipe Eduardo Bustos Avila",
    aliasCuenta: "FELIPE EDUARDO BUST", // como aparece en la cuenta del banco al depositar
    telefono: "+56 9 6908 3773",
    correo: "felipebustosa@gmail.com",
    vencimientoContrato: "2027-03-30",
    montoUF: 13,
    notaMontoUF: "13,5 UF si se paga después del día 5 de cada mes",
    garantia: 520000,
    driveContrato: "https://drive.google.com/file/d/1h-OngSQVezdVXpyTUWywkfFdIU8u8HcD/view?usp=drive_link",
  },
  "Callao 3600 Dpto 305 (Hendaya)": {
    arrendatario: "Lucas Vicente Ibacache Puelpan",
    aliasCuenta: "LUCAS VICENTE IBACA",
    telefono: "+56 9 6727 8295",
    correo: "lucasvicente.ibacache@gmail.com",
    aval: "Pablo Nicolás Ibacache Puelpan",
    vencimientoContrato: "2027-10-30",
    montoUF: 12,
    notaMontoUF: "13 UF si se paga después del día 5 de cada mes",
    garantia: 493178,
    driveContrato: "https://drive.google.com/file/d/1FuE4crRd_M0iQ4IePgQmLs41kbgq1_Kj/view?usp=sharing",
  },
  "Callao/Vecinal 2970, Of. 903 + Estacionamiento 120": {
    arrendatario: "Patricio Rojas Rosales",
    // A veces transfiere desde otra cuenta/banco y sale con el nombre completo -
    // dejamos ambas variantes juntas para que Ctrl+F encuentre la fila con cualquiera.
    aliasCuenta: "Patricio Eugenio Rojas Ro / PATRICIO EUGENIO ROJAS ROSALES",
    telefono: "+56 9 6728 1633",
    correo: "recta_provincia@hotmail.com",
    vencimientoContrato: "2027-03-30",
    montoUF: 13,
    notaMontoUF: "14 UF si se paga después del día 5 de cada mes",
    garantia: 520000,
    driveContrato: "https://drive.google.com/file/d/1UyQiJpJbfdl8yWqxiYCV8paq8zvB2acL/view?usp=sharing",
  },
  "Dante 4200, Dpto 707, Estacionamiento 12, Bodega 9": {
    arrendatario: "Consultora Geotech SpA",
    contactoNombre: "Contacto: Fredy Bustos Mendoza",
    aliasCuenta: "CONSULTORA GEOTECH SPA",
    vencimientoContrato: "2026-08-01",
    montoUF: 20,
    garantia: "20 UF",
    driveContrato: "https://drive.google.com/file/d/1UbtN8mCjm99UvHyR4X2HzVy8mqjOBP5w/view?usp=sharing",
  },
  "Málaga 115. Estacionamiento 143": {
    arrendatario: "Carlos Alberto Contreras Oyarce",
    aliasCuenta: "CONTRERAS OYARCE CARLOS ALBERTO",
    telefono: "+56 9 8147 7264",
    correo: "carloscontrerasoyarce@gmail.com",
    vencimientoContrato: "2026-12-30",
    noRenueva: "Avisó el 17/11/2026 que no renueva; entrega a más tardar el 30/12",
    desocupadaDesde: "2027-01-01",
    montoUF: 2.02,
    garantia: 80000,
    driveContrato: "https://drive.google.com/file/d/13-DwCTBzIfM7PyugN_4A1KPo8hu3DWgR/view?usp=sharing",
  },
  "Málaga 115, Of. 605": {
    arrendatario: "Paulina Andrea Acevedo Meza",
    aliasCuenta: "PAULINA ANDREA ACEV",
    telefono: "+56 9 3957 7350",
    correo: "p.acevedomeza@gmail.com",
    aval: "Angela Beatriz Meza Concha",
    vencimientoContrato: "2027-07-30",
    montoUF: 7.5,
    notaMontoUF: "9,0 UF si se paga después del día 5 de cada mes",
    garantia: 300000,
    driveContrato: "https://drive.google.com/file/d/1bQjm4224KtDTZJZEjxO05ryFxxFdHBDe/view?usp=sharing",
  },
  "Málaga 115, Of 710, Estacionamiento 31": {
    arrendatario: "Estudio Fer Quiroz SpA",
    contactoNombre: "Contacto: Fernanda Macarena Quiróz Osorio",
    aliasCuenta: "ESTUDIO FER QUIROZ",
    telefono: "+56 9 7238 2038",
    correo: "ferquiroz.o@hotmail.com",
    vencimientoContrato: "2027-02-28",
    montoUF: 9.75,
    notaMontoUF: "11 UF si se paga después del día 5 de cada mes",
    garantia: 330000,
    driveContrato: "https://drive.google.com/file/d/1Y2E2Y_qDPsBeIGSR2rWhm7kesuRJp6L4/view?usp=sharing",
  },
  "Las Condes 13800 - San José 23, Dpto 1504, Estacionamiento 155-156, Bodega 16": {
    arrendatario: "Spiess Abogados SpA",
    contactoNombre: "Contacto: Max Spiess Henríquez",
    aliasCuenta: "SPIESS ABOGADOS SPA",
    telefono: "+56 9 8888 3660",
    correo: "mspiess@spiess-abogados.cl",
    vencimientoContrato: "2027-10-30",
    montoUF: 30.5,
    notaMontoUF: "34 UF/mes desde abril 2027 si no paga por adelantado. Oct 2026 a mar 2027 ya pagado: $7.330.358",
    garantia: "30,5 UF",
    driveContrato: "https://drive.google.com/file/d/1uVoU3d4aADLq4heeQ57y_zJ2kiKO_tYr/view?usp=drive_link",
  },
  "Bodega 4 Carmen Sylva 2315": {
    arrendatario: "Jose Alfredo Ortega Jiménez",
    aliasCuenta: "DE JOSE ALFREDO ORTEGA",
    telefono: "+56 9 5837 7932",
    correo: "josealf.ortega32@gmail.com",
    vencimientoContrato: "2026-09-30",
    montoUF: 1.3,
    notaMontoUF: "1,5 UF si se paga después del día 5 de cada mes",
    garantia: 50000,
    driveContrato: "https://drive.google.com/file/d/1EQE4_R0mhOsuzuNaQsO5IeBAL_kMoCpM/view?usp=sharing",
  },
  "San Sebastian 2967, Dpto 1202 (Bd55 y Bx18)": {
    arrendatario: "Sofia Maria Donoso Toro",
    aliasCuenta: "SOFIA MARIA DONOSO TORO",
    telefono: "+56 9 7452 2663",
    correo: "sofiadonoso96@gmail.com",
    vencimientoContrato: "2028-08-31",
    montoUF: 21,
    notaMontoUF: "22 UF si se paga después del día 5 de cada mes",
    garantia: 858060,
    driveContrato: "https://drive.google.com/file/d/1h-ue1ZVEkhlVLs6x72f3DX2JZiufHixC/view?usp=drive_link",
  },
  "11 de Septiembre 2909, Dpto 810": {
    // Ficha a medio llenar a propósito - falta vencimiento, UF y garantía,
    // así que sigue en rojo hasta completarla.
    aliasCuenta: "PAULA MACARENA VALENZUELA RAMIREZ",
  },
  "Callao 3600 Dpto 405 (Hendaya)": {
    // Igual que la anterior: ficha a medio llenar, sigue en rojo.
    aliasCuenta: "ARMIJO TALCAN MANUEL ANDRES ANTONIO",
  },
  "Estacionamiento 6 Carmen Sylva": {
    // Ficha a medio llenar - falta vencimiento, UF y garantía, sigue en rojo.
    aliasCuenta: "OSVALDO IGNACIO GAR",
  },
  "Madison Vitacura 2909, Of. 815 Estacionamiento 201": {
    // Ficha a medio llenar - falta vencimiento, UF y garantía, sigue en rojo.
    aliasCuenta: "BENJAMIN LETELIER",
  },
  "Carmén Sylva 2850, Of. 3": {
    // Ficha a medio llenar - falta vencimiento, UF y garantía, sigue en rojo.
    // El "?" viene tal cual del banco (probablemente un caracter especial mal mostrado).
    aliasCuenta: "REINOSO ? VIVANCO LIMITADA",
  },
  "Callao/Vecinal 2970, Of. 318 + Estacionamiento 161": {
    // Ficha a medio llenar - falta vencimiento, UF y garantía, sigue en rojo.
    aliasCuenta: "SERVICIOS ODONTOLOGICOS SPA",
  },
  "Bodega 46 de Málaga 115": {
    // Ficha a medio llenar - falta vencimiento, UF y garantía, sigue en rojo.
    aliasCuenta: "BUSTOS HEVIA MARIA IGNACIA",
  },
  "Presidente Riesco 4123 Dpto 78, Estacionamiento 39 Bodega 76": {
    arrendatario: "Francisco José Larios Goldenberg",
    aliasCuenta: "FRANCISCO JOSE LARI",
    telefono: "+56 9 9293 8389",
    correo: "fjlarios@uc.cl",
    vencimientoContrato: "2027-09-30",
    montoUF: 42,
    notaMontoUF: "43 UF si se paga después del día 5 de cada mes",
    garantia: 1719000,
    driveContrato: "https://drive.google.com/file/d/1tUSmhTi7GSkLzueKaGtOmu7AfPlTL211/view?usp=drive_link",
  },
};

// ESTADOS + las propiedades cuya ficha trae "desocupadaDesde" y esa fecha ya llegó.
function estadosVigentes(hoy = new Date()) {
  const estados = { ...ESTADOS };
  for (const [propiedad, c] of Object.entries(CONTRATOS)) {
    if (c.desocupadaDesde && hoy >= new Date(c.desocupadaDesde + "T00:00:00")) estados[propiedad] = "vacante";
  }
  return estados;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { CONTRATOS, ESTADOS, estadosVigentes };
}
