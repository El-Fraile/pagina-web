# Sitio web de Agroproductora Jiménez

Para cambiar textos de contacto, redes, fotos o la tabla de análisis, edita solo `datos.js`.

## Logo de la empresa
Para mostrarlo junto al nombre en la portada y el aviso de privacidad, guarda el archivo en la carpeta `img/` con el nombre `logo.svg`, `logo.png`, `logo.webp`, `logo.jpg` o `logo.jpeg`. Usa minúsculas. Si tienes varios, se utiliza el primero que cargue en ese orden. Se conservan las proporciones de la imagen.

Si no hay una imagen válida, verás solo el nombre, sin espacio vacío. En `datos.js` puedes cambiar `logo` de `"auto"` a `"img/mi-marca.png"` para elegir otro nombre o a `""` para desactivar la búsqueda.

## Redes sociales
Los íconos están en `img/redes/`. Configura en `datos.js` el número de WhatsApp y los enlaces reales a Facebook e Instagram. Si dejas un campo vacío, su botón se oculta.

Los SVG proceden de [Simple Icons](https://github.com/simple-icons/simple-icons) y corresponden a sus respectivas marcas. Consulta las guías de [WhatsApp](https://www.meta.com/brand/resources/whatsapp/whatsapp-brand/), [Facebook](https://www.meta.com/brand/resources/facebook/logo/) e [Instagram](https://www.meta.com/brand/resources/instagram/instagram-brand/).

## Subir a GitHub Pages
1. Sube todo el contenido de esta carpeta al repositorio. `index.html` debe quedar en la raíz.
2. Settings > Pages > Deploy from a branch > `main` y `/ (root)` > Save.
3. Si ya tenías el sitio anterior, reemplaza los archivos. No borres `CNAME`.

## Actualizar la tabla de análisis
1. En GitHub abre `datos.js` y toca el lápiz.
2. Escribe cada resultado entre las segundas comillas, con su unidad.
3. Commit changes. En 1 o 2 minutos se ve en la página.

## Aviso de privacidad
1. En `datos.js`, bloque `aviso`, escribe el nombre legal, el domicilio y el correo.
2. Cuando no falte nada, desaparece el letrero de "Borrador".
3. Si después agregas Google Analytics, mapas o videos, actualiza el texto de `aviso-de-privacidad.html`.

## Formularios de Microsoft Forms
1. En Microsoft Forms abre el formulario y entra a Recopilar respuestas.
2. Elige "Cualquiera puede responder". Si no, la gente de fuera no podrá contestar.
3. Copia el enlace, o el código del botón `</>`.
4. En `datos.js` pégalo en `formularioContacto` o `formularioQuejas`, entre los acentos y en lugar de PENDIENTE.

Preguntas sugeridas para contacto: nombre, teléfono o correo, municipio, qué necesitas (composta, asesoría o compostaje de residuos), cultivo y hectáreas, mensaje.
Preguntas sugeridas para quejas: qué pasó, fecha y lugar, qué solución esperas, y un medio de contacto opcional.
