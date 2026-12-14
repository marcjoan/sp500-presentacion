# Proyecto_IN_SP500 — Guion y storyboard de 10 minutos

**Asignatura:** Infraestructura y Computación en la Nube, 3.º de Ciencia de Datos.  
**Equipo:** Marc Joan, Francisco, Álvaro y Francesc.  
**Revisión:** 14 de diciembre de 2026.  
**Fuente técnica:** [repositorio oficial, versión revisada](https://github.com/Proyectos-UE/Proyecto_IN_SP500/tree/5b39324b095b7ec23bd51ba6b55c62a702129bfc).

## Qué estamos defendiendo

Una aplicación de datos financieros con ingesta por lotes, validación, publicación de versiones, API REST, registro de eventos y dos interfaces: explorador y simulador de cartera. El código acredita un prototipo ejecutable en una máquina. El despliegue cloud se presenta como evolución propuesta: el repositorio no contiene una configuración de proveedor, Dockerfile, Compose, Kubernetes, Terraform ni workflows de GitHub Actions.

La exposición tiene **14 diapositivas, 600 segundos y 150 segundos por persona**. Marc Joan presenta también las dos diapositivas comunes. El número de diapositivas varía para equilibrar el tiempo. Los nombres de las ramas indican la procedencia técnica de cada tema; asignar un tema a un ponente no equivale a atribuirle su autoría. El anexo recoge los autores que figuran en Git.

El texto oral está preparado para ensayar con pausas y revelaciones breves. Los tiempos son objetivos de ensayo, no una duración garantizada al leerlo. El anexo de ramas y las respuestas al tribunal quedan fuera de los diez minutos.

| Ponente | Diapositivas | Tiempo | Responsabilidad narrativa |
|---|---|---|---|
| Marc Joan | 1–5 | 00:00–02:30 | Apertura, Git, problema, arquitectura y origen |
| Francisco | 6–8 | 02:30–05:00 | Pipeline, servicio de API y propuesta de despliegue |
| Álvaro | 9–11 | 05:00–07:30 | Persistencia, seguridad y límites de escalado |
| Francesc | 12–14 | 07:30–10:00 | Interfaz, simulación, evidencia y cierre |

## Lectura de las referencias y dirección visual

Las referencias se han abierto y examinado visualmente; en System Design, Protocol Explorer y Algo Lab también se han avanzado pasos para observar el cambio de estado.

| Referencia | Recurso visual observado | Aplicación a nuestra presentación |
|---|---|---|
| [System Design](https://designed-to-scale.vercel.app/) | Escena isométrica central, fondo cálido, guía lateral, pasos numerados y métricas que cambian | Una arquitectura persistente; cada bloque ilumina los componentes que explica |
| [Protocol Explorer](https://protocol-explorer-alpha.vercel.app/) | Nodos isométricos, códigos de color, vista de red/secuencia y avance de paquetes | Seguir un dato y una petición; distinguir ingesta, consulta y escritura de eventos |
| [Electronics 101](https://electronics-101-six.vercel.app/) | Banco 3D con componentes reconocibles y esquema 2D equivalente | Emparejar el bloque de servicio con su función; mostrar el efecto de abrir o cerrar una condición |
| [Well-Kept Secrets](https://well-kept-secrets.vercel.app/) | Contexto cotidiano, revelación progresiva y metáforas de conexiones y candados | Introducir el problema antes de la solución; separar firma del webhook y permisos administrativos |
| [Algo Lab](https://byte-sized-algorithms.vercel.app/#/big-o/1) | Bloques isométricos, cambios de tamaño y contadores por paso | Hacer visible el coste de duplicar procesos: más copias en RAM y persistencia compartida pendiente |

**Ritmo:** pregunta concreta → recorrido visual → decisión técnica → límite comprobable. Una idea central por diapositiva. Los movimientos muestran relaciones o cambios de estado; no son decoración.

**Sistema gráfico propuesto:** formato 16:9; fondo marfil `#F5F2EA`; texto carbón `#25272B`; ingesta ámbar `#C78939`; cómputo azul `#4F7CAC`; almacenamiento violeta `#8871B5`; visualización verde `#478B77`; errores terracota `#B85F50`. Usar formas y etiquetas además del color. Isometría suave con una perspectiva consistente, contornos finos y sombra discreta. Títulos de 44–52 px y etiquetas de 24–28 px para proyección a 1280 × 720.

**Composición:** 70 % de la superficie para el esquema; 30 % para la idea clave. Cada transición dura unos 300–500 ms, activada por el ponente. Evitar menús de curso, pseudocódigo extenso y paneles laterales de lectura de las webs de referencia: aquí hay diez minutos y un público a distancia.

**Texto proyectado:** en cada ficha, el apartado 2 contiene título y categoría; el apartado 3 contiene todo el cuerpo y las etiquetas textuales del dibujo. No añadir párrafos del guion al diseño. El contenido de esos tres componentes se mantiene en 35 palabras o menos por diapositiva. Los nombres completos de ramas, tiempos y fuentes son notas del ponente, salvo cuando aparecen expresamente en el apartado 3.

---

## Diapositiva 1

### 1. Bloque y ponente asignado

**Apertura común — Marc Joan.** Rama: `main`. Tiempo: **00:00–00:20**.

### 2. Título y categoría en pantalla

**Título:** Proyecto_IN_SP500  
**Categoría:** Infraestructura y Computación en la Nube

### 3. Texto en pantalla

- Marc Joan / Francisco / Álvaro / Francesc
- S&P 500
- Ingesta → Validación → CSV → API → Web
- Eventos → SQLite

### 4. Propuesta visual 2D/3D y diagrama

Portada con título arriba a la izquierda y equipo debajo. La mitad inferior muestra una maqueta isométrica de la arquitectura: ingesta ámbar, validación azul, archivos violeta, servidor de API azul y pantalla verde. La API tiene una derivación inferior hacia SQLite para eventos. La animación recorre primero los datos financieros y después la derivación de eventos. Las etiquetas son únicamente las del apartado 3. Esta maqueta se reutiliza en la diapositiva 4; representa componentes lógicos, no cinco máquinas distintas.

Fuente: estructura del repositorio y `api/app.py`, `ingesta/publicacion.py`, `api/inbox.py`.

### 5. Guion oral del ponente

«Somos Marc Joan, Francisco, Álvaro y Francesc. Presentamos una aplicación que convierte datos financieros del S&P 500 en consultas y simulaciones. Vamos a seguir un dato desde su origen hasta la pantalla, explicando las decisiones que permiten validarlo, conservarlo y utilizarlo.»

## Diapositiva 2

### 1. Bloque y ponente asignado

**Apertura común — Marc Joan.** Ramas: las 16 actuales, detalladas en el anexo. Tiempo: **00:20–00:45**.

### 2. Título y categoría en pantalla

**Título:** Las ramas convergen en una versión  
**Categoría:** Git Workflow

### 3. Texto en pantalla

- 10 feature/*: funcionalidades
- 3 fix/*: correcciones
- 1 refactor/*: estructura
- PR → test → main
- 16 ramas integradas

### 4. Propuesta visual 2D/3D y diagrama

Diagrama 2D de tres carriles agrupados —funcionalidades, correcciones y estructura— que confluyen en `test` y después en `main`. Los grosores o pequeños nodos sin texto representan las 10, 3 y 1 ramas de trabajo. Revelar primero los grupos, después la integración. Es un resumen del flujo predominante, no una reconstrucción exacta de cada merge: hubo integraciones directas en `main`, como las PR 16 y 19. El mapa ampliado y los nombres completos están en el anexo, fuera de la proyección principal.

Fuente: referencias remotas, relaciones de ascendencia y merges del commit revisado.

### 5. Guion oral del ponente

«El repositorio conserva dieciséis ramas. Las funcionalidades, correcciones y reorganizaciones se integran principalmente en test y después en main mediante pull requests. También hay merges directos en main. Hoy todas las puntas de rama están integradas y main y test contienen los mismos archivos. El anexo explica cada rama.»

## Diapositiva 3

### 1. Bloque y ponente asignado

**Parte 1 — Marc Joan.** Ramas asociadas: `feature/EndpointsEmpresaPrecios`, `feature/interfaz`. Tiempo: **00:45–01:20**.

### 2. Título y categoría en pantalla

**Título:** Consultar sin depender de cada descarga  
**Categoría:** Problema

### 3. Texto en pantalla

- Fuente externa variable
- Datos históricos consistentes
- Consultas independientes
- Resultados reproducibles

### 4. Propuesta visual 2D/3D y diagrama

Dos recorridos sobre la misma escena. Arriba, una fuente externa con un indicador visual de espera; abajo, una copia publicada que sigue alimentando la pantalla. Los iconos de espera no contienen cifras. Al pausar la fuente, el trayecto entre datos publicados y API permanece activo. Las cuatro frases del apartado 3 aparecen como pequeños rótulos alrededor de la escena. El dibujo comunica desacoplamiento de la descarga respecto a las consultas, sin prometer disponibilidad ante cualquier fallo.

Fuente: separación entre `ingesta/sp500_yahoo.py` y `api/datos.py`.

### 5. Guion oral del ponente

«El problema es consultar empresas y precios sin que cada visita dependa de Yahoo Finance. Una fuente externa puede limitar peticiones o tardar en responder. Por eso separamos la descarga del servicio de consulta. Nuestros requisitos son disponer de datos históricos consistentes, comprobarlos antes de publicarlos y poder repetir una consulta o simulación sobre una versión conocida. La fuente puede detenerse y seguimos usando la última publicación válida.»

## Diapositiva 4

### 1. Bloque y ponente asignado

**Parte 1 — Marc Joan.** Ramas asociadas: `feature/IngestaValidada`, `refactor/EstructuraCarpetas`, `feature/GuardarEventosBD`. Tiempo: **01:20–01:55**.

### 2. Título y categoría en pantalla

**Título:** Dos recorridos dentro de la aplicación  
**Categoría:** Arquitectura actual

### 3. Texto en pantalla

- Yahoo → Ingesta → CSV publicados
- CSV → RAM → FastAPI ↔ Navegador
- FastAPI → SQLite
- Datos financieros / Eventos

### 4. Propuesta visual 2D/3D y diagrama

Ampliar la maqueta de portada y dividirla en dos alturas. La plataforma superior representa el proceso de ingesta; la inferior, la aplicación FastAPI, su memoria y el navegador. Los archivos publicados conectan ambas. SQLite queda a un lado con una flecha desde FastAPI. Animar un registro financiero por el camino principal y una ficha de evento hacia SQLite. La separación espacial debe dejar claro que los CSV guardan los precios y SQLite registra eventos. No colocar iconos de AWS, Azure o GCP en la arquitectura actual.

Fuente: `api/app.py`, `api/datos.py`, `api/inbox.py`, `ingesta/publicacion.py`.

### 5. Guion oral del ponente

«La arquitectura tiene dos recorridos. En el principal, la ingesta descarga, valida y publica CSV; FastAPI carga esos datos en memoria y los sirve al navegador. En paralelo, SQLite guarda eventos y llamadas. Los precios no están almacenados en esa base de datos. Son componentes separados dentro de un prototipo para una máquina, una distinción importante antes de plantear cómo llevarlo a la nube.»

## Diapositiva 5

### 1. Bloque y ponente asignado

**Parte 1 — Marc Joan.** Rama asociada: `feature/ObtenerDatos_YahooFinance`; apoyo: `feature/MuestraDatos`. Tiempo: **01:55–02:30**.

### 2. Título y categoría en pantalla

**Título:** Del índice a los precios ajustados  
**Categoría:** Origen e ingesta

### 3. Texto en pantalla

- Wikipedia: símbolos
- Yahoo Finance: precios y fundamentales
- yfinance
- Incremental desde 2015
- Muestra: 5 empresas, 50 precios

### 4. Propuesta visual 2D/3D y diagrama

Dos fuentes 2D alimentan un bloque isométrico de descarga. Wikipedia aporta una lista de símbolos y Yahoo los datos de cada símbolo. Dentro de la descarga, pequeños grupos de fichas muestran el trabajo por lotes. La salida se divide en precios y fundamentales, representados por dos archivos sin añadir etiquetas nuevas. Una bandeja pequeña destaca la muestra de cinco empresas y cincuenta filas de precios. No dibujar una cotización en tiempo real ni confundir esta muestra con la descarga completa.

Fuente: `ingesta/sp500_yahoo.py` y los dos CSV de `data/sample/`.

### 5. Guion oral del ponente

«La lista de símbolos se obtiene de Wikipedia y los precios y fundamentales, de Yahoo Finance mediante yfinance. Los precios se descargan ajustados y por lotes; las actualizaciones continúan desde las fechas guardadas. Se incorporan pausas y reintentos para gestionar los límites de la fuente. El repositorio incluye una muestra de cinco empresas y cincuenta precios para reproducir la demo. Francisco explicará cómo esa descarga se convierte en una publicación utilizable.»

## Diapositiva 6

### 1. Bloque y ponente asignado

**Parte 2 — Francisco.** Ramas asociadas: `feature/ObtenerDatos_YahooFinance`, `feature/IngestaValidada`. Tiempo: **02:30–03:20**.

### 2. Título y categoría en pantalla

**Título:** Publicar exige superar controles de calidad  
**Categoría:** Pipeline ETL

### 3. Texto en pantalla

- staging → Validación → published
- Cobertura de símbolos ≥95 %
- Rechazados con motivo
- current.json
- Última versión válida

### 4. Propuesta visual 2D/3D y diagrama

Flujo 2D con una bifurcación central: los registros válidos avanzan hacia una carpeta publicada; los rechazados bajan a una bandeja terracota. El umbral del 95 % se sitúa junto a la puerta de publicación y se identifica como cobertura de símbolos. Un puntero conecta `current.json` con la carpeta activa. En el primer clic se completa la validación; en el segundo, el puntero cambia a la nueva carpeta. Una descarga fallida deja el puntero en la versión anterior. Evitar representar el 95 % como integridad de todas las fechas o exactitud financiera.

Fuente: `validar_precios`, `validar_fundamentales`, `validar_y_publicar` y `publicar_version` en `ingesta/publicacion.py`.

### 5. Guion oral del ponente

«El pipeline utiliza una zona de staging para separar la descarga de los datos que ve el usuario. Después se comprueban símbolos, fechas, cierres positivos, volúmenes y duplicados. Los precios se validan con operaciones vectorizadas de pandas; los fundamentales, con Pydantic. La publicación exige una descarga completada y al menos un noventa y cinco por ciento de cobertura de símbolos en ambos conjuntos. Finalmente se cambia current.json. Si la publicación se rechaza, conservamos la anterior. Esto protege el servicio frente a descargas incompletas, aunque la cobertura no demuestra que estén presentes todas las sesiones.»

## Diapositiva 7

### 1. Bloque y ponente asignado

**Parte 2 — Francisco.** Ramas asociadas: `feature/GuardarEventosBD`, `fix/AplicandoGuardadoEventos`, `feature/EndpointsEmpresaPrecios`. Tiempo: **03:20–04:10**.

### 2. Título y categoría en pantalla

**Título:** Una API, contratos y eventos persistentes  
**Categoría:** Servicio

### 3. Texto en pantalla

- FastAPI + Uvicorn
- GET: empresas, sectores, precios
- POST: simulación
- Webhook → Validar → Guardar → 202
- Error de guardado → 503

### 4. Propuesta visual 2D/3D y diagrama

Servidor central isométrico con dos entradas visuales. A la izquierda, consultas del navegador hacia datos en RAM. A la derecha, el webhook atraviesa validación y una escritura en SQLite antes de que salga la confirmación 202. Tres pequeños pulsos marcan recibir, persistir y confirmar. En un estado alternativo, la escritura no termina y aparece 503. Este recorrido no representa un worker ni una cola de tareas: el código confirma después de guardar. La API y Uvicorn se dibujan como un servicio, no como dos máquinas.

Fuente: `create_app`, `verificacion`, `guardar_llamada` en `api/app.py`; `Inbox.store` en `api/inbox.py`.

### 5. Guion oral del ponente

«FastAPI define los contratos HTTP y Uvicorn ejecuta la aplicación. La API ofrece consultas de empresas, sectores y precios, además del endpoint de simulación. El webhook tiene otra responsabilidad: recibir un evento firmado y conservarlo. Primero valida la petición, después escribe en SQLite y solo entonces devuelve doscientos dos. Si la escritura falla, devuelve quinientos tres, de modo que el emisor puede reintentar. Este orden evita confirmar un evento que aún no está guardado. Las rutas de datos también registran sus llamadas, una decisión que aporta trazabilidad y tiene un coste de escritura.»

## Diapositiva 8

### 1. Bloque y ponente asignado

**Parte 2 — Francisco.** Rama asociada: `main`; no existe una rama de despliegue cloud entre las referencias actuales. Tiempo: **04:10–05:00**.

### 2. Título y categoría en pantalla

**Título:** El despliegue cloud es el siguiente paso  
**Categoría:** Propuesta

### 3. Texto en pantalla

- Actual: Python + Uvicorn local
- Propuesto: VM + HTTPS
- Disco persistente
- Ingesta programada
- Contenedor reproducible
- CI: pruebas antes de desplegar

### 4. Propuesta visual 2D/3D y diagrama

Dos escenas en paralelo: a la izquierda el servicio local actual, con borde continuo; a la derecha una única VM con borde discontinuo, marcada como propuesta. Dentro de la VM, un contenedor para el servicio y un disco externo a su ciclo de vida. Un reloj representa la ejecución programada de la ingesta; un escudo, HTTPS en el acceso. Una pequeña ruta desde Git y pruebas llega al despliegue como propuesta de CI/CD. La VM no se multiplica y no hay balanceador, Kubernetes ni servicios de proveedor implícitos.

Fuente para el estado actual: comandos de arranque del README y árbol de archivos. La escena derecha es diseño propuesto, no un despliegue verificado.

### 5. Guion oral del ponente

«El repositorio permite ejecutar el servicio localmente, pero no documenta un despliegue cloud operativo. Una evolución proporcionada sería utilizar una máquina virtual, HTTPS, un disco persistente y una tarea programada para la ingesta. El contenedor ayudaría a fijar el entorno; no eliminaría por sí mismo los límites de SQLite ni de la memoria. Antes del despliegue incorporaríamos pruebas automáticas en integración continua. Esta es una propuesta de evolución, no infraestructura ya construida. Álvaro explicará ahora qué debemos conservar y proteger antes de plantear más instancias.»

## Diapositiva 9

### 1. Bloque y ponente asignado

**Parte 3 — Álvaro.** Ramas asociadas: `feature/IngestaValidada`, `feature/GuardarEventosBD`, `fix/AplicandoGuardadoEventos`. Tiempo: **05:00–05:50**.

### 2. Título y categoría en pantalla

**Título:** Persistir datos y reconocer los reenvíos  
**Categoría:** Almacenamiento

### 3. Texto en pantalla

- CSV: 2 versiones retenidas
- SQLite: eventos
- Clave: origen + event_id
- Hash igual → duplicado
- Hash distinto → 409

### 4. Propuesta visual 2D/3D y diagrama

A la izquierda, dos carpetas apiladas representan las versiones retenidas de datos; una pestaña visual señala la activa. A la derecha, una base SQLite recibe dos fichas con la misma clave. Al comprobar que el hash coincide, ambas se superponen sobre una sola fila. Un segundo estado muestra un contenido distinto y la respuesta 409. Representar la clave como dos piezas encajadas, origen e identificador. No añadir flechas de replicación ni un icono de copia remota: retener versiones localmente no equivale a disponer de un backup externo.

Fuente: `VERSIONS_TO_KEEP`, `_limpiar_versiones` e `Inbox.store`.

### 5. Guion oral del ponente

«La persistencia responde a dos necesidades. Para los datos financieros conservamos las dos últimas versiones publicadas; para los eventos utilizamos SQLite. Cada evento se identifica mediante origen e identificador. Si llega de nuevo con el mismo contenido, el hash permite reconocerlo como duplicado y evitar otra fila. Si reutiliza la clave con contenido diferente, la capa de almacenamiento detecta el conflicto. La transacción bloquea otras escrituras mientras decide e inserta. Es idempotencia en esta bandeja local, no una garantía de ejecución exactamente una vez en un sistema distribuido.»

## Diapositiva 10

### 1. Bloque y ponente asignado

**Parte 3 — Álvaro.** Ramas asociadas: `feature/Autenticacion`, `feature/WebHookSecretParaIniciarApp`, `fix/x-Origen-Opcional`. Tiempo: **05:50–06:40**.

### 2. Título y categoría en pantalla

**Título:** Cada acceso tiene una protección distinta  
**Categoría:** Seguridad

### 3. Texto en pantalla

- Datos: públicos
- Administración: API key
- lector / admin
- Webhook: HMAC-SHA256
- Sin identidad válida: 401
- Sin permiso: 403

### 4. Propuesta visual 2D/3D y diagrama

Tres accesos al mismo servidor: entrada pública, puerta administrativa y entrada de webhook. La administrativa tiene una tarjeta de API key y bifurca los roles lector y admin. La del webhook utiliza un sello visual sobre el cuerpo del mensaje. Mostrar 401 y 403 exclusivamente al lado del acceso administrativo para no confundirlos con las respuestas del webhook. `x-origen` no se representa como contraseña. El gráfico no afirma que exista TLS configurado; esa protección pertenece a la propuesta de despliegue anterior.

Fuente: `usuario_actual`, `requiere_rol`, `valid_signature` y `validacionesBase` en `api/app.py`.

### 5. Guion oral del ponente

«Los datos de mercado son públicos; la administración requiere una API key. Autenticar consiste en comprobar la clave y autorizar, en comprobar su rol: lector puede consultar eventos e ingestas; admin también puede recargar datos. Por eso distinguimos cuatrocientos uno y cuatrocientos tres. El webhook utiliza HMAC-SHA256 sobre los bytes del cuerpo y limita el tamaño de la petición. Esta firma aporta autenticidad e integridad, pero no cifra el contenido. Además, x-origen es un origen declarado, no una identidad autenticada. En cloud tendríamos que configurar HTTPS y gestionar los secretos fuera del código.»

## Diapositiva 11

### 1. Bloque y ponente asignado

**Parte 3 — Álvaro.** Ramas asociadas: `feature/IngestaValidada`, `feature/Autenticacion`; evolución de infraestructura sin rama implementada. Tiempo: **06:40–07:30**.

### 2. Título y categoría en pantalla

**Título:** Escalar exige compartir el estado correctamente  
**Categoría:** Capacidad y fiabilidad

### 3. Texto en pantalla

- Actual: RAM por proceso
- SQLite: escrituras serializadas
- Un único servidor
- Propuesta: almacenamiento compartido
- PostgreSQL / objetos
- Medir antes de replicar

### 4. Propuesta visual 2D/3D y diagrama

Mostrar un proceso con su copia de datos en memoria. Al aparecer un segundo proceso, aparece otra copia: usar dos bloques de RAM del mismo tamaño, sin valores de consumo inventados. Debajo, ambas flechas convergen en SQLite y resaltan el punto de escritura. Después aparece, con borde discontinuo, una propuesta de persistencia compartida para eventos y objetos versionados para los CSV. Separar visualmente estado actual y evolución. La escena no debe sugerir que añadir réplicas resuelve automáticamente la consistencia.

Fuente: `DataStore` en `api/datos.py`, la transacción `BEGIN IMMEDIATE` de `api/inbox.py` y la selección de directorio de datos en `api/app.py`.

### 5. Guion oral del ponente

«Consultar datos ya cargados reduce trabajo de lectura, pero cada proceso mantiene su propia copia en RAM. Además, registrar cada consulta añade escrituras serializadas en SQLite. El servidor y su disco siguen siendo puntos únicos de fallo. Para aumentar capacidad primero mediríamos memoria, latencia y contención. Con varias instancias, estudiaríamos PostgreSQL para los eventos y almacenamiento de objetos para las versiones, adaptando también la forma de publicar el puntero. La protección frente a una ingesta fallida no equivale a alta disponibilidad. Francesc mostrará qué utilidad obtiene el usuario de esta arquitectura.»

## Diapositiva 12

### 1. Bloque y ponente asignado

**Parte 4 — Francesc.** Ramas asociadas: `feature/interfaz`, `feature/simulador-cartera`. Tiempo: **07:30–08:20**.

### 2. Título y categoría en pantalla

**Título:** Los datos se convierten en decisiones explorables  
**Categoría:** Explotación analítica

### 3. Texto en pantalla

- Empresas → Filtros → Gráficos
- Capital + pesos + fechas
- Buy and Hold
- Sesiones comunes
- Rentabilidad / Volatilidad / Drawdown
- Sin modelo predictivo

### 4. Propuesta visual 2D/3D y diagrama

Dos pantallas vectoriales: explorador a la izquierda y simulador a la derecha. El explorador muestra un selector de empresa y una serie temporal sin cifras decorativas. En el simulador, una distribución del capital se transforma en una curva y tres indicadores. Las cifras se reservan para la siguiente diapositiva, donde están calculadas. Revelar primero la exploración, después los parámetros y finalmente el resultado. No usar logos de IA ni flechas hacia un modelo entrenado: el cálculo implementado es determinista.

Fuente: `frontend/index.html`, `frontend/app.js`, `frontend/cartera.html`, `api/cartera.py`, `api/rutas_cartera.py`.

### 5. Guion oral del ponente

«El explorador permite buscar empresas, filtrar sectores, consultar indicadores y visualizar precios. El simulador, integrado hoy en main, añade una estrategia histórica de comprar y mantener. Recibe capital, pesos y fechas; exige que los pesos sumen cien y utiliza únicamente sesiones comunes. Calcula las acciones iniciales y mantiene esas cantidades durante el periodo. A partir del valor diario obtiene rentabilidad, volatilidad y máxima caída. Se trata de un cálculo determinista sobre datos históricos, no de un modelo predictivo. El resultado depende del periodo y de los datos realmente disponibles.»

## Diapositiva 13

### 1. Bloque y ponente asignado

**Parte 4 — Francesc.** Ramas asociadas: `feature/simulador-cartera`, `feature/MuestraDatos`. Tiempo: **08:20–09:10**.

### 2. Título y categoría en pantalla

**Título:** Una simulación que podemos reproducir  
**Categoría:** Resultado de muestra

### 3. Texto en pantalla

- AAPL 50 % / MSFT 50 %
- 25/11–09/12/2026
- 10.000 → 9.626,47 USD
- Rentabilidad −3,74 %
- Drawdown −6,11 %
- 10 sesiones

### 4. Propuesta visual 2D/3D y diagrama

Gráfico 2D de la evolución de la cartera, con puntos en las diez fechas de la muestra. Eje vertical de valor en USD y eje horizontal temporal: sus únicas etiquetas numéricas serán las fechas inicial/final y los importes inicial/final que ya aparecen en el apartado 3. La escala debe incluir el valle de 9.455,96 USD y el máximo de 10.071,42 USD, aunque esos dos importes no se rotulen. Una línea tenue marca el capital inicial; un sombreado indica la caída desde el máximo. A un lado, las dos métricas. El gráfico representa esta cartera, no el índice S&P 500.

Fuente: ejecución de `simular_cartera` con los CSV versionados, capital 10000, pesos AAPL/MSFT 50/50 y fechas 2026-11-25 a 2026-12-09. Valores y curva completos en el anexo.

### 5. Guion oral del ponente

«Este ejemplo se ha calculado con la muestra incluida en el repositorio. Repartimos diez mil dólares al cincuenta por ciento entre Apple y Microsoft, del veinticinco de noviembre al nueve de diciembre de dos mil veintiséis. El capital final es nueve mil seiscientos veintiséis dólares con cuarenta y siete centavos: una rentabilidad de menos tres coma setenta y cuatro por ciento. La máxima caída desde un máximo intermedio es del seis coma once por ciento. Son diez sesiones, sin comisiones ni impuestos, suficientes para demostrar el cálculo, pero insuficientes para concluir que una estrategia sea robusta.»

## Diapositiva 14

### 1. Bloque y ponente asignado

**Parte 4 — Francesc.** Ramas asociadas: `feature/TestsEndpoints`, `feature/Autenticacion`, `main`. Tiempo: **09:10–10:00**.

### 2. Título y categoría en pantalla

**Título:** Evidencia, límites y siguiente paso  
**Categoría:** Operación y cierre

### 3. Texto en pantalla

- 112 pruebas superadas
- /health + eventos + ingestas
- Coste: cómputo + disco + tráfico
- Latencia y coste reales: pendientes
- Desplegar, medir, mejorar

### 4. Propuesta visual 2D/3D y diagrama

Composición con tres zonas: evidencia de pruebas, señales de operación y componentes de coste. Usar un contador 112 fijo, no un medidor de rendimiento. Las señales de operación se representan como una lectura de estado y dos listados; no dibujar un panel de métricas en tiempo real inexistente. Para costes, tres bloques sin importes. Cerrar recuperando la maqueta de arquitectura de la portada, con cada componente iluminado una vez. No mostrar disponibilidad porcentual, latencia o factura inventadas.

Fuente: ejecución local de pytest sobre el commit revisado con sus dependencias, `/health`, `/admin/eventos`, `/admin/ingestas`; ausencia de mediciones cloud en los archivos revisados.

### 5. Guion oral del ponente

«En la verificación de esta versión pasan las ciento doce pruebas automatizadas. Disponemos de un endpoint de salud, un registro de eventos y un historial de ingestas, aunque todavía no de mediciones de latencia, carga o disponibilidad. Tampoco hay una factura cloud que permita afirmar un coste real: habría que medir cómputo, disco y tráfico según el despliegue elegido. Nuestra principal lección es separar descarga, publicación y consulta, y explicitar los límites del estado local. El siguiente paso es desplegar, observar el comportamiento y decidir las mejoras con esas mediciones. Gracias.»

---

## Anexo A. Mapa y explicación de las 16 ramas

**Estado comprobado:** las 16 referencias remotas actuales son antecesoras de `main`. No existe una rama actual llamada `master` ni `develop`. `test` es la rama de integración observada. `main` y `test` tienen árboles de archivos idénticos, aunque no el mismo historial ni el mismo SHA. Que una rama siga apareciendo en GitHub no significa que su trabajo esté pendiente.

**Instantánea:** `main` = `5b39324b095b7ec23bd51ba6b55c62a702129bfc`; `test` = `f2bad1f0a02d151a4be8670a9eec01304b87af24`. La última integración es la PR 23, del 14/12/2026. La PR 22 había incorporado el simulador a `test`.

### Flujo predominante

```mermaid
flowchart TD
  F["10 ramas feature: funcionalidades"] --> T["test: integración"]
  X["3 ramas fix: correcciones"] --> T
  R["1 rama refactor: estructura"] --> T
  T --> M["main: versión integrada"]
  F -. "También hubo merges directos" .-> M
```

Este diagrama resume el proceso; las aristas no sustituyen al historial exacto de Git. Las PR 16 y 19 son ejemplos de merges directos en `main`. El historial también conserva una antigua rama `prueba123` mediante la PR 1, pero ya no existe como referencia remota actual y no forma parte del total de 16.

### Inventario completo

Los autores son los nombres de usuario o nombres que figuran en los commits funcionales. No se asigna automáticamente un nombre de pila a un alias ambiguo. Las rutas de archivos que se indican son las actuales; varias ramas iniciales trabajaban con esos módulos en la raíz y después se reorganizaron.

| Rama actual | Función y decisión técnica | Archivos o evidencia principal | Autoría registrada / integración |
|---|---|---|---|
| `main` | Versión conjunta utilizada como fuente de esta presentación. Reúne ingesta, API, persistencia, seguridad, explorador y simulador. Su nombre no acredita por sí solo un despliegue en producción. | Árbol completo; punta `5b39324` | Integración del equipo. PR 23, 14/12/2026 |
| `test` | Rama de integración compartida. Recibe trabajo funcional y correcciones antes de varios merges a main. No es un servidor de staging ni un workflow automático de pruebas. | Punta `f2bad1f`; mismo árbol que main | Integración del equipo. PR 22 del simulador y posterior PR 23 hacia main |
| `feature/ObtenerDatos_YahooFinance` | Introduce descarga de precios y fundamentales con yfinance, listado de símbolos, lotes, pausas, reintentos y actualización incremental. Desacopla la obtención del dato de su consulta. | `ingesta/sp500_yahoo.py`; punta `010e95c` | `FranTorros`. PR 4 |
| `feature/WebHookSecretParaIniciarApp` | Exige un secreto al construir la app e incorpora validación de firma, tamaño y esquema del webhook. El requisito del secreto no autentica a los visitantes de la web. | `api/app.py`, `api/models.py`, `.env.example`; punta `19a4b37` | `FranTorros`. PR 5 |
| `feature/EndpointsEmpresaPrecios` | Define consultas de empresas, detalle, sectores y precios. Crea contratos de respuesta y carga de CSV en memoria, con filtros, límites y validaciones. | `api/app.py`, `api/datos.py`, `api/models.py`; punta `101cc46` | `acasanovaa7`. PR 6 |
| `feature/TestsEndpoints` | Añade casos válidos, errores de parámetros y verificación del webhook usando datos temporales y un cliente de pruebas. Permite comprobar contratos sin descargar Yahoo. | `tests/conftest.py`, `tests/test_endpoints.py`, `pytest.ini`; punta `490abb6` | `acasanovaa7`. PR 7 |
| `feature/GuardarEventosBD` | Introduce los esquemas de eventos y la bandeja SQLite. La identidad compuesta y el hash permiten reconocer reenvíos en la persistencia. La integración completa en las rutas se afina después con la rama fix. | `api/inbox.py`, `api/models.py`, `api/app.py`; punta `9efac83` | Commits funcionales de `FranTorros`. PR 8 |
| `fix/AplicandoGuardadoEventos` | Conecta efectivamente el guardado con las peticiones y consolida confirmación después de persistir, duplicados, conflictos y pruebas. Evita tratar como aceptada una operación cuyo registro ha fallado. | `api/app.py`, `api/inbox.py`, `tests/test_inbox.py`; punta `75d45e4` | `FranTorros`. PR 9 |
| `refactor/EstructuraCarpetas` | Reorganiza módulos en api, ingesta y scripts y corrige imports. Mejora separación de responsabilidades sin introducir un nuevo proveedor cloud ni un motor distribuido. | Movimiento de `app.py`, `datos.py`, `inbox.py`, `models.py`, `sp500_yahoo.py`, `ver_eventos.py`; punta `5f29939` | `acasanovaa7`. PR 10 |
| `fix/QuitarDSStore` | Ajusta reglas de exclusión para archivos de macOS. El historial contiene además una eliminación de `.DS_Store` en otro commit; no debe atribuirse toda la limpieza a esta rama. | `.gitignore`; punta `4588176`; eliminación posterior `b59103f` | `acasanovaa7`; eliminación firmada como Álvaro Casanova López. PR 11 |
| `feature/IngestaValidada` | Añade staging, validaciones, rechazados, umbral de cobertura, publicación por versiones, manifiesto, historial y recarga por cambio de puntero. Conserva las últimas dos versiones y permite generar una muestra. | `ingesta/publicacion.py`, `api/datos.py`, `tests/test_ingesta.py`; punta `cd6a5ed` | `acasanovaa7`. PR 12 |
| `feature/interfaz` | Construye el explorador web: búsqueda, sectores, tabla, indicadores, curvas, comparación, favoritos y exportación. La API sirve sus archivos estáticos. El JavaScript se ejecuta en el navegador; no es otro backend. | `frontend/index.html`, `frontend/app.js`, `frontend/styles.css`; punta `1939c3f` | `marcjoan`. PR 13 y PR 16 |
| `fix/x-Origen-Opcional` | Libera las consultas públicas del requisito de x-origen y fija el origen registrado en el servidor como peticion-publica. En el webhook se mantiene obligatorio y con formato validado; no se convierte en autenticación. | `api/app.py`, pruebas de endpoints/eventos; punta `614388c` | Commits funcionales de `FranTorros`. PR 14 |
| `feature/Autenticacion` | Añade API keys y roles lector/admin para administración. Separa 401 por ausencia o error de credencial de 403 por falta de permiso. Expone lectura de eventos/ingestas y recarga restringida. | `api/app.py`, `api/inbox.py`, `tests/test_auth.py`, `.env.example`; punta `3134fad` | `acasanovaa7`. PR 18 |
| `feature/MuestraDatos` | Versiona un extracto pequeño con procedencia y hace que la app lo utilice al arrancar si no encuentra datos propios. Facilita reproducir una demo sin la ingesta completa. | `data/sample/*`, `elegir_carpeta_datos`, `tests/test_muestra.py`; punta `8f4986c` | `acasanovaa7`. PR 19 y PR 20 |
| `feature/simulador-cartera` | Añade simulación Buy and Hold con fechas comunes, acciones fraccionadas, rentabilidad, volatilidad anualizada y drawdown. Incluye interfaz, exportación y 13 casos de prueba tras parametrización. | `api/cartera.py`, `api/rutas_cartera.py`, `frontend/cartera.*`, `tests/test_cartera.py`; punta `c088ba9` | `franperello2-png`. PR 22; llega a main por la PR 23 el 14/12/2026 |

**Cómo defender el reparto sin confundir autorías:** Marc Joan introduce la arquitectura e ingesta y puede referirse a su interfaz al explicar el objetivo. Francisco expone funcionamiento del servicio y eventos. Álvaro desarrolla validación, almacenamiento y seguridad. Francesc desarrolla explotación y simulador. Es un reparto docente por contenidos; las aportaciones comprobadas se atribuyen usando la tabla.

## Anexo B. Archivos y arquitectura comprobada

| Ruta | Papel real |
|---|---|
| `api/app.py` | Construcción de app, endpoints de datos, webhook, control de API keys, administración y servicio de frontend |
| `api/models.py` | Modelos de empresas, precios, sectores y eventos |
| `api/datos.py` | Lectura de CSV a memoria, selección de versión y detección de cambio del puntero |
| `api/inbox.py` | Base SQLite de eventos y llamadas, clave compuesta y detección de duplicados |
| `api/cartera.py` | Cálculo de la simulación histórica |
| `api/rutas_cartera.py` | Modelo Pydantic de solicitud; pese al nombre, el endpoint está en app.py |
| `ingesta/sp500_yahoo.py` | Extracción desde Wikipedia y Yahoo, lotes y actualización incremental |
| `ingesta/publicacion.py` | Validación, publicación, manifiestos, retención y exportación de muestra |
| `frontend/index.html`, `app.js`, `styles.css` | Explorador HTML/CSS/JavaScript sin framework |
| `frontend/cartera.html`, `cartera.js`, `cartera.css` | Interfaz del simulador, gráficos y descarga CSV |
| `data/sample/` | Dos CSV, manifiesto, procedencia y CSV de rechazados vacío |
| `scripts/ver_eventos.py` | Consulta manual de eventos almacenados |
| `tests/` | Seis módulos de pruebas y conftest; 112 casos ejecutados incluyendo parametrización |
| `requirements.txt`, `pytest.ini`, `.env.example`, `.gitignore` | Dependencias, configuración de pruebas y plantillas; `.env.example` no contiene secretos de producción |

```mermaid
flowchart TD
  W["Wikipedia: símbolos"] --> I["Ingesta por lotes"]
  Y["Yahoo: precios y fundamentales"] --> I
  I --> V["Validación en staging"]
  V --> P["CSV publicados y current.json"]
  P --> A["FastAPI y datos en RAM"]
  N["Navegador: explorador y simulador"] <--> A
  E["Emisor de webhook"] --> A
  A --> S["SQLite: eventos y llamadas"]
```

**Límites del diagrama:** los componentes son responsabilidades lógicas; no son necesariamente servicios desplegados en máquinas diferentes. El navegador consume la API del mismo origen. La API no descarga Yahoo durante las consultas. SQLite no almacena la serie temporal financiera y el webhook no dispara la ingesta ni constituye una cola de procesamiento distribuida.

## Anexo C. Evidencia cuantitativa y límites

| Dato | Resultado | Alcance de la comprobación |
|---|---|---|
| Ramas actuales | 16 | Referencias obtenidas directamente del remoto GitHub |
| Integración | Todas las puntas incluidas en main | Comprobación de ascendencia en Git |
| Árbol de main frente a test | Sin diferencias | Comparación de contenido; los SHA y los historiales difieren |
| Pruebas | 112 superadas; 2 avisos de deprecación | Python 3.12.9 en entorno aislado con requirements del proyecto; pytest, 14/12/2026 |
| Dependencias | Sin conflictos declarados | `pip check` en ese entorno |
| Muestra real incluida | 5 empresas y 50 filas de precios | Conteo directo de CSV: 10 sesiones por empresa |
| Publicación de procedencia | 503 símbolos y 1.450.619 precios válidos | Lo declara `data/sample/manifest.json`; el dataset completo no está versionado y no se ha descargado ni recontado en esta revisión |
| Rango de esa publicación | 02/01/2015–09/12/2026 | Fechas declaradas por el manifiesto |
| Cobertura de publicación | Umbral 95 % de símbolos en cada conjunto | Regla del código; no mide completitud por sesión ni frescura de cada símbolo |
| Retención | 2 versiones | Regla del código; no es una política de backup externo |
| Rendimiento cloud | No acreditado | Sin benchmark de carga, p95, uso de RAM o disponibilidad en el repositorio revisado |
| Coste cloud | No acreditado | Sin factura, recursos cloud desplegados o presupuesto parametrizado en los archivos revisados |

La prueba inicial con las bibliotecas preexistentes en el ordenador encontró incompatibilidades del entorno. La comprobación de referencia se repitió en un entorno aislado con las versiones declaradas en el repositorio y pasó completa. Por eso el dato de 112 pruebas se refiere a ese entorno; no equivale a certificar todos los entornos Python ni un despliegue de producción.

### Resultado reproducible de la diapositiva 13

Parámetros: 10.000 USD, AAPL 50 %, MSFT 50 %, inicio 2026-11-25 y fin 2026-12-09. Fuente: los CSV de muestra del commit revisado. No se descargaron cotizaciones nuevas.

| Métrica | Valor |
|---|---:|
| Capital final | 9.626,47 USD |
| Beneficio | −373,53 USD |
| Rentabilidad | −3,74 % |
| Volatilidad anualizada | 27,06 % |
| Máximo drawdown, expresado como caída negativa | −6,11 % |
| Sesiones comunes | 10 |

La volatilidad anualizada usa la desviación estándar muestral de los rendimientos diarios multiplicada por la raíz de 252. Con nueve rendimientos diarios, esta anualización es poco representativa de un horizonte anual; por eso no se destaca en la diapositiva principal. El drawdown compara cada valor con el máximo acumulado, no simplemente con el capital inicial.

| Fecha | Valor de cartera, USD |
|---|---:|
| 25/11/2026 | 10.000,00 |
| 27/11/2026 | 10.071,42 |
| 30/11/2026 | 9.949,92 |
| 01/12/2026 | 9.790,60 |
| 02/12/2026 | 9.798,24 |
| 03/12/2026 | 9.644,35 |
| 04/12/2026 | 9.455,96 |
| 07/12/2026 | 9.593,90 |
| 08/12/2026 | 9.845,30 |
| 09/12/2026 | 9.626,47 |

La simulación utiliza cierres ajustados, admite fracciones y mantiene cantidades constantes sin rebalancear. Excluye comisiones, impuestos y costes de transacción. No se ha modelado por separado un flujo de caja de dividendos. La composición actual del índice no reconstruye sus componentes históricos: no permite afirmar que el sistema evita el sesgo de supervivencia.

## Anexo D. Respuestas breves para el tribunal

**¿Dónde está desplegado en cloud?**  
«El repositorio que presentamos acredita la ejecución de la aplicación, pero no un despliegue cloud verificable. Hemos separado el estado implementado de una propuesta concreta de VM, HTTPS, persistencia y programación de ingestas.»

**¿Utilizáis contenedores u orquestación?**  
«No están definidos en esta versión del repositorio. Un contenedor sería el siguiente paso para fijar el entorno; un orquestador requeriría justificar antes la carga y externalizar el estado local.»

**¿ETL o ELT?**  
«Hay una zona de aterrizaje en staging. Antes de publicar el conjunto que consume la API se valida, normaliza y deduplica; por eso describimos el recorrido hasta la capa de servicio como ETL por lotes.»

**¿Hay CI/CD?**  
«Hay pruebas automatizadas que se pueden ejecutar y un flujo de pull requests. No hay workflows de GitHub Actions versionados en este repositorio que permitan afirmar un pipeline de CI/CD implementado. Son dos cosas distintas.»

**¿El 95 % asegura buena calidad?**  
«Es solo una condición de publicación: mide presencia de símbolos con datos válidos. No asegura todas las fechas, datos recientes para cada símbolo ni corrección financiera absoluta. Se puede ampliar con reglas de frescura y completitud temporal.»

**¿La API recarga sin reiniciar?**  
«Si está leyendo el directorio de publicaciones, comprueba los cambios de current.json y recarga. Si arrancó enlazada a data/sample, permanece en ese directorio: la selección de carpeta se hace al construir la app y no cambia automáticamente a la ingesta nueva.»

**¿SQLite hace que sea tolerante a fallos?**  
«Permite persistir y detectar duplicados, pero sigue siendo un archivo local. Conservar una publicación anterior protege frente a ciertas ingestas fallidas, no frente a perder el servidor o el disco.»

**¿Qué asegura HMAC?**  
«Verifica la firma del cuerpo con un secreto compartido. No cifra, no sustituye HTTPS y no prueba por sí sola la identidad que se declara en x-origen. El origen está fuera del cuerpo firmado.»

**¿El 409 puede provocarse cambiando libremente el tipo del webhook?**  
«La capa Inbox detecta cambios de contenido para la misma clave. El esquema público actual solo acepta verification.simple y prohíbe campos extra; por tanto, un tipo arbitrario se rechaza antes con 422. No conviene demostrar 409 con una petición que el esquema impide.»

**¿Cómo calcularíais el coste?**  
«Definiendo primero proveedor, región, tamaño y horas de VM; disco y copias; tráfico; y servicios adicionales. El modelo sería horas por tarifa, más almacenamiento y transferencia. Sin esos parámetros ni factura, una cifra mensual sería una suposición.»

**¿Qué medir primero?**  
«Latencia mediana y p95 por endpoint, consultas y errores por segundo, memoria por proceso, tiempo de carga/recarga, tiempo de simulación según empresas y sesiones, contención SQLite, duración de ingesta y antigüedad de cada símbolo. /health y los listados actuales no producen todas esas métricas.»

**¿Son 503 empresas del índice?**  
«El manifiesto declara 503 símbolos de cotización. Hablamos de símbolos, porque una empresa puede tener más de una clase de acciones; no convertimos automáticamente ese recuento en 503 compañías diferentes.»

## Anexo E. Divergencias de documentación que conviene conocer

El código revisado tiene prioridad sobre afirmaciones desactualizadas del README:

- El apartado de limitaciones aún afirma que no hay validación de ingesta, pero `ingesta/publicacion.py` sí la implementa.
- El README describe reinicio obligatorio para actualizar datos; el código detecta cambios del puntero en el directorio que ya está observando y también ofrece recarga administrativa. Existe la limitación del arranque en muestra explicada antes.
- La tabla de estructura llama backend a `frontend/app.js`; ese archivo es JavaScript del navegador.
- El explorador todavía envía una cabecera `x-origen: web`, pero el servidor la ignora para las consultas públicas y registra su origen fijo.
- La procedencia de la muestra contiene comandos antiguos; la estructura actual utiliza `python -m ingesta.sp500_yahoo`.
- La cobertura y los recuentos del manifiesto se refieren a la publicación de origen completa, no a las 50 filas incluidas en Git.

Estas observaciones están incorporadas al guion. No se ha modificado el repositorio remoto ni se han creado commits, pull requests o despliegues.

## Fuentes técnicas y visuales

1. [Repositorio en el commit revisado](https://github.com/Proyectos-UE/Proyecto_IN_SP500/tree/5b39324b095b7ec23bd51ba6b55c62a702129bfc).
2. [API, rutas y controles](https://github.com/Proyectos-UE/Proyecto_IN_SP500/blob/5b39324b095b7ec23bd51ba6b55c62a702129bfc/api/app.py).
3. [Carga y recarga de datos](https://github.com/Proyectos-UE/Proyecto_IN_SP500/blob/5b39324b095b7ec23bd51ba6b55c62a702129bfc/api/datos.py).
4. [Persistencia de eventos](https://github.com/Proyectos-UE/Proyecto_IN_SP500/blob/5b39324b095b7ec23bd51ba6b55c62a702129bfc/api/inbox.py).
5. [Ingesta de Yahoo](https://github.com/Proyectos-UE/Proyecto_IN_SP500/blob/5b39324b095b7ec23bd51ba6b55c62a702129bfc/ingesta/sp500_yahoo.py).
6. [Validación y publicación](https://github.com/Proyectos-UE/Proyecto_IN_SP500/blob/5b39324b095b7ec23bd51ba6b55c62a702129bfc/ingesta/publicacion.py).
7. [Simulador](https://github.com/Proyectos-UE/Proyecto_IN_SP500/blob/5b39324b095b7ec23bd51ba6b55c62a702129bfc/api/cartera.py).
8. [Manifiesto de procedencia](https://github.com/Proyectos-UE/Proyecto_IN_SP500/blob/5b39324b095b7ec23bd51ba6b55c62a702129bfc/data/sample/manifest.json).
9. [Muestra versionada](https://github.com/Proyectos-UE/Proyecto_IN_SP500/tree/5b39324b095b7ec23bd51ba6b55c62a702129bfc/data/sample).
10. [Pruebas](https://github.com/Proyectos-UE/Proyecto_IN_SP500/tree/5b39324b095b7ec23bd51ba6b55c62a702129bfc/tests).
11. [Integración del simulador: PR 22](https://github.com/Proyectos-UE/Proyecto_IN_SP500/pull/22) y [paso a main: PR 23](https://github.com/Proyectos-UE/Proyecto_IN_SP500/pull/23).
12. [Catálogo de inspiración de Dilum](https://dilum.dev/es/primers) y las cinco referencias enlazadas al comienzo.
