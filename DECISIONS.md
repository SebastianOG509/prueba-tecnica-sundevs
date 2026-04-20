# DECISIONS.md

## Enfoque general

Para esta prueba decidí dividir la solución en dos partes claras: un backend en NestJS encargado de procesar y limpiar la información, y un frontend en React encargado únicamente de consumir y mostrar los datos.

La idea principal fue que el backend actuara como un “filtro”, evitando enviar al frontend el payload crudo de YouTube, y en su lugar devolver una estructura simplificada y lista para renderizar.

---

## Decisiones técnicas principales

### Backend (NestJS)

* Se creó un endpoint `GET /api/videos` que lee el archivo JSON local simulando una API externa.
* La transformación de datos se hace en el service, donde se:

  * Extraen únicamente los campos necesarios (título, autor, miniatura, fecha y hype).
  * Se convierte la data numérica que viene como string a número.
* El cálculo del **nivel de hype** se separó en una función utilitaria (`hype.util.ts`) para mantener el código más limpio y reutilizable.
* La transformación de fechas también se separó (`date.util.ts`), usando únicamente JavaScript nativo como lo requería la prueba.
* Los videos se ordenan por hype en el backend, de mayor a menor, para simplificar la lógica en el frontend.

---

## Reglas de negocio implementadas

* Fórmula base del hype:

  ```
  (likes + comentarios) / vistas
  ```
* Si el título contiene la palabra "tutorial" (case insensitive), el hype se multiplica por 2.
* Si el video no tiene comentarios (`commentCount` no existe), el hype es 0.
* Si el número de vistas es 0, el hype también se considera 0 para evitar divisiones inválidas.

---

## Manejo de inconsistencias del mock

El JSON proporcionado simula bien una API real, pero tiene algunos casos que pueden generar errores si no se manejan correctamente:

* Métricas como `viewCount`, `likeCount` y `commentCount` vienen como strings.
* Algunos videos no tienen la propiedad `commentCount`.
* Hay videos con `viewCount = 0`.

Estos casos se manejaron explícitamente para evitar errores de ejecución y resultados incorrectos.

---

## Frontend (React)

* Se utilizó React con hooks (`useState`, `useEffect`) para manejar estado y consumo de datos.
* Se creó un pequeño servicio (`api.js`) usando Axios para centralizar las peticiones HTTP.
* Se separó la UI en componentes:

  * `FeaturedVideo` para la “joya de la corona”.
  * `VideoCard` para los videos restantes.
* Se implementó un layout tipo grilla de 3 columnas para los videos.

---

## Joya de la Corona

El video con mayor hype se toma como el primero del array (ya ordenado en backend) y se renderiza de forma destacada.

Para diferenciarlo visualmente se aplicó:

* Un diseño tipo “hero” con imagen de fondo.
* Overlay oscuro para mejorar la legibilidad del texto.
* Badge de “Destacado”.
* Efectos de hover (scale + shadow).
* Borde brillante usando `box-shadow` para darle más protagonismo.

---

## Manejo de errores en UI

* Se manejan estados de:

  * Carga (`loading`)
  * Error (`error`)
  * Sin datos
* Se implementó un fallback visual para miniaturas que no cargan, mostrando un estado alternativo con mensaje “Miniatura no encontrada” en lugar de depender de URLs externas.

---

## Organización del proyecto

Se mantuvo una estructura simple pero escalable:

* Backend:

  * `videos.service.ts`
  * `utils/` para lógica reutilizable
* Frontend:

  * `components/`
  * `services/`
  * `App.jsx` como contenedor principal

---

## Supuestos y simplificaciones

* No se implementó paginación ni filtros, ya que no eran requeridos.
* No se añadieron librerías de estilos (como Tailwind) para mantener la solución simple y enfocada.
* Se asumió que el archivo JSON representa correctamente la respuesta de un proveedor externo.

---

## Problemas encontrados y soluciones

* Error con carga de imágenes inválidas → se resolvió con un fallback visual controlado en los componentes.
* Inconsistencias en el mock (datos faltantes o en formato string) → se manejaron en el backend antes de enviar la respuesta.
* Problemas iniciales con dependencias (icons / estilos) → se simplificó la solución para evitar bloqueos y avanzar más rápido.

---

## Uso de herramientas de IA

Se utilizaron herramientas de IA como apoyo para:

* Validar decisiones de arquitectura.
* Optimizar la organización del código.
* Resolver errores puntuales durante el desarrollo.

El código final fue revisado y ajustado manualmente para asegurar su correcto funcionamiento y coherencia.

---

## Prompts utilizados

Durante el desarrollo utilicé herramientas de IA como apoyo puntual. Estos fueron algunos de los prompts más relevantes:

“Cómo estructurar un backend en NestJS que actúe como filtro de datos antes de enviarlos al frontend”
“Dime como convertir fechas a formato relativo usando solo JavaScript nativo”
“Cómo organizar un frontend en React separando un elemento destacado y una lista en grilla”
“Dame ideas sobre como manejar errores en imágenes en React cuando una URL no carga”
“Cómo implementar un layout en grilla de 3 columnas similar a YouTube”
