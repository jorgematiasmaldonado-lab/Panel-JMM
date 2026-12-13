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
    "pictorescate":       { nombre: "PictoRescate",              cliente: "Bomberos Bialet Massé" },
    "etac-personal":      { nombre: "ETAC · Gestión de Personal", cliente: "Guardias A/B/C" },
    "mesa-comando":       { nombre: "Mesa de Comando",           cliente: "Registro de operativos" },
    "tarjeta-sellos":     { nombre: "Tarjeta de Sellos",         cliente: "MAXIKIOSCO IMÁGENES" },
    "guardias-nocturnas": { nombre: "Guardias Nocturnas",        cliente: "Guardia A · ETAC" },
    "bomberos-bialet":    { nombre: "Sistema Bomberos",          cliente: "BBVV Bialet Massé" },
    "jarvis":             { nombre: "J.A.R.V.I.S.",              cliente: "Asistente personal" },
  },
};
