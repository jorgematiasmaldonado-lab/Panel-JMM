# Panel JMM · Uso de mis apps

Autor: Maldonado Jorge Matias · JMM Gestiones & Tecnología

Para ver cómo queda sin configurar nada, abrí `index.html` en el navegador: arranca solo en **modo demo**, con datos de muestra.

## Qué hay en la carpeta

| Archivo | Para qué sirve |
|---|---|
| `index.html` | El panel (visitas, usuarios, errores, dispositivos, horarios) |
| `config.js` | Tus datos de Firebase, tu correo y los nombres de las apps |
| `jmm-tracker.js` | El script que pegás en cada app para que mande sus datos |
| `firestore.rules` | Reglas de seguridad: cualquiera puede registrar visitas, solo vos podés leerlas |
| `logo-jmm.png` | Tu logo |

## Puesta en marcha (unos 15 minutos)

1. **Creá un proyecto nuevo de Firebase**, por ejemplo `jmm-panel`, en console.firebase.google.com.
   Conviene que sea uno nuevo y no el de la tarjeta de sellos: si pegás estas reglas en ese proyecto, **borrás las reglas que ya tiene**.
2. **Firestore Database** → Crear base de datos → modo producción, ubicación `southamerica-east1` (São Paulo).
3. **Firestore → pestaña Reglas** → pegá el contenido de `firestore.rules` → Publicar.
4. **Authentication** → Comenzar → Método de acceso → activá **Google**.
   En **Configuración → Dominios autorizados**, agregá `jorgematiasmaldonado-lab.github.io`.
5. **Configuración del proyecto** (el engranaje) → Tus apps → ícono `</>` (Web) → registrá la app.
   Copiá `apiKey`, `authDomain` y `projectId`:
   - pegalos en `config.js`;
   - pegá `apiKey` y `projectId` también arriba de todo en `jmm-tracker.js`.
6. Creá un repositorio llamado `jmm-panel`, subí la carpeta con GitHub Desktop y activá GitHub Pages.
   El panel queda en `https://jorgematiasmaldonado-lab.github.io/Panel-JMM/`
   (con `?demo` al final lo ves con datos de muestra).

## Conectar cada app

Pegá esta línea antes de `</body>` en cada app, cambiando el `data-app`:

```html
<script src="https://jorgematiasmaldonado-lab.github.io/Panel-JMM/jmm-tracker.js" data-app="pictorescate" defer></script>
```

Los `data-app` que ya están cargados en `config.js` son:
`pictorescate`, `etac-personal`, `mesa-comando`, `tarjeta-sellos`, `guardias-nocturnas`, `bomberos-bialet`, `jarvis`.
Si agregás una app nueva, sumala en `NOMBRES_APPS` con su nombre y su cliente.

- Las visitas se cuentan **una por sesión**, así que recargar la página no infla los números.
- Las pruebas en `localhost` o abriendo el archivo directo **no se cuentan**.
- Para el modo offline (PWA): si no hay internet, esa visita simplemente no se registra y la app funciona igual.
- Si querés registrar una acción puntual, llamá desde tu código `JMM.evento("sello cargado")`.

## Privacidad

No se guardan nombres, correos ni ubicación. Solo se guarda: un código al azar por dispositivo, si es celular, PC o tablet, el navegador, la hora y los mensajes de error.

## Costo

Es gratis mientras te mantengas en el plan gratuito de Firebase (unas 20.000 escrituras y 50.000 lecturas por día). Cada vez que abrís el panel se lee todo el último mes. Mientras tus apps sumen menos de unas 10.000 visitas por mes, podés abrirlo varias veces por día sin pasarte.
