# S&P 500 — Presentación web

14 escenas · 10 minutos · 4 ponentes. HTML, CSS y JavaScript sin dependencias externas.
Diseño original inspirado en las explicaciones visuales de Dilum: fondo marfil, retícula, bloques isométricos, colores por función y revelación progresiva. No es una copia de su código o sus recursos.

## Arranque en Mac

1. Descomprime `sp500-presentacion.zip`.
2. Abre Terminal y escribe `cd ` (con un espacio). Arrastra la carpeta `sp500-presentacion` desde Finder a Terminal y pulsa Enter.
3. Ejecuta:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

4. Abre http://localhost:8080 en Chrome, Safari o Firefox.
5. Mantén Terminal abierto mientras presentas. Para detenerlo, pulsa Control+C.

Si la carpeta está en Descargas puedes utilizar:

```sh
cd ~/Downloads/sp500-presentacion
python3 -m http.server 8080 --bind 127.0.0.1
```

Si 8080 está ocupado, utiliza 8081 y abre http://localhost:8081.
Si `python3` no existe, también puedes abrir `index.html` con doble clic: la presentación funciona sin servidor, aunque la sincronización de ventanas puede variar. Para localhost instala Python desde https://www.python.org/downloads/macos/.

## Cómo presentar

- Cada escena tiene 3 estados. Flecha derecha o Espacio revela el siguiente; después pasa de diapositiva.
- El panel derecho explica el estado visible y añade por qué esa decisión importa dentro del proyecto.
- Flecha izquierda retrocede; R repite la escena.
- F activa pantalla completa (o utiliza el botón verde del navegador en macOS).
- P oculta el índice lateral para dar más espacio al diagrama.
- B abre el árbol visual de las 16 ramas. El gráfico diferencia el recorrido habitual por test de las integraciones directas en main.
- La barra lateral permite saltar a cualquier diapositiva; Inicio y Fin van a los extremos.
- Al terminar la escena 14 aparece un botón que abre la versión revisada del repositorio en GitHub.
- Con un proyector 16:9 usa zoom del navegador al 100 %. Si su resolución es baja, reduce el zoom a 90 %.

## Estructura visual

- Izquierda: índice de las 14 escenas y cambio de ponente.
- Centro: diagrama isométrico animado, indicación de qué debe mirarse y línea temporal de la parte actual.
- Derecha: explicación del elemento que aparece, contexto adicional e idea clave.

Los cuatro ponentes mantienen el mismo lenguaje visual. Cambia el color de acento para señalar el relevo, pero la posición de la arquitectura, los controles y la explicación permanece estable.

## Reparto

Marc Joan: escenas 1–5, 00:00–02:30.
Francisco: escenas 6–8, 02:30–05:00.
Álvaro: escenas 9–11, 05:00–07:30.
Francesc: escenas 12–14, 07:30–10:00.

## Contenido y rigor

Fuente: https://github.com/Proyectos-UE/Proyecto_IN_SP500/tree/5b39324b095b7ec23bd51ba6b55c62a702129bfc
Instantánea técnica: 14/12/2026. La presentación no consulta nuevas cotizaciones ni necesita ejecutar FastAPI. No requiere Internet durante la exposición.

La arquitectura actual usa ingesta por lotes, CSV, FastAPI, memoria por proceso y SQLite para eventos. La infraestructura cloud está marcada como propuesta. Los 112 tests corresponden a la revisión del commit indicado con sus dependencias. El ejemplo de cartera usa exclusivamente la muestra versionada: AAPL/MSFT 50/50, 25/11–09/12/2026, 10.000 USD de capital y 9.626,47 USD finales.

Los diagramas son esquemas explicativos, no mediciones de tráfico ni una representación de infraestructura desplegada. En la gráfica se muestran las diez sesiones en orden con espaciado uniforme; fines de semana y festivos no tienen un punto propio.

## Archivos

- index.html: estructura.
- style.css: estilo, isometría, adaptación y animaciones.
- app.js: diagramas SVG, navegación, árbol de ramas y controles.
- data.js: títulos, guiones, ramas y resultados de muestra.
- guion.md: guion completo, decisiones técnicas y fuentes.
- README.md: estas instrucciones.

Puedes editar los guiones y datos en data.js. No se incluyen credenciales, dependencias Python, ni los archivos completos del repositorio del proyecto.
