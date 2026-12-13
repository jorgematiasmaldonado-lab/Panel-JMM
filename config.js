/*
  Configuración del Panel JMM
  Autor: Maldonado Jorge Matias · JMM Gestiones & Tecnología

  1) Pegá acá los datos de tu proyecto de Firebase
     (Consola de Firebase → Configuración del proyecto → Tus apps → Web).
  2) Poné tu correo en EMAIL_ADMIN: es el único que va a poder ver el panel.
  3) En NOMBRES_APPS ponés el nombre lindo de cada app (la clave es el data-app del script).
*/
window.JMM_CONFIG = {
  firebase: {
    apiKey: "AIzaSyC79tM76jctIG9dIGhCbz__oiNalwajQSY",
    authDomain: "jmm-panel.firebaseapp.com",
    projectId: "jmm-panel",
  },
  EMAIL_ADMIN: "jorgematiasmaldonado@gmail.com",
  DIAS: 30, // cuántos días hacia atrás mira el panel
  NOMBRES_APPS: {
    "pictorescate":            { nombre: "PictoRescate",               cliente: "Bomberos Bialet Massé" },
    "etac-personal":           { nombre: "ETAC · Gestión de Personal",  cliente: "Guardias A/B/C" },
    "registro-personal-etac":  { nombre: "ETAC · Registro de Personal", cliente: "Presentismo en operativos" },
    "mesa-comando":            { nombre: "Mesa de Comando",            cliente: "ETAC" },
    "registro-pacientes-etac": { nombre: "ETAC · Registro de Campo",    cliente: "Pacientes en operativos" },
    "guardias-nocturnas":      { nombre: "Guardias Nocturnas",         cliente: "Guardia A · ETAC" },
    "automotores-punilla":     { nombre: "Automotores Punilla",        cliente: "Control de móviles" },
    "bomberos-bialet":         { nombre: "Sistema Bomberos",           cliente: "BBVV Bialet Massé" },
    "bomberos-campo":          { nombre: "Bomberos · App de Campo",     cliente: "BBVV Bialet Massé" },
    "tesoreria-bomberos":      { nombre: "Tesorería Bomberos",         cliente: "BBVV Bialet Massé" },
    "hotdog369-ventas":        { nombre: "HOT DOG 369 · Ventas",        cliente: "Fabián Plaza" },
    "stock-cositas":           { nombre: "Stock Cositas",              cliente: "Cositas Tecno & Deco" },
    "lenceria":                { nombre: "Ropa Interior & Lencería",    cliente: "Emprendimiento de lencería" },
    "sr-gestoria-caja":        { nombre: "SR Gestoría · Caja",          cliente: "SR Gestoría" },
    "sr-gestoria-mesa":        { nombre: "SR Gestoría · Mesa",          cliente: "SR Gestoría" },
  },
};
