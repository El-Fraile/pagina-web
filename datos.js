/* ================================================================
   DATOS DEL SITIO
   Este es el único archivo que necesitas editar.
   Cambia solo lo que está entre comillas. Si dejas algo vacío (""),
   esa línea o ese botón no aparece en la página.
   ================================================================ */
const DATOS = {
  nombre:    "Agroproductora El Fraile",
  // "auto" busca img/logo.svg, .png, .webp, .jpg o .jpeg, en ese orden.
  // Para otro nombre, escribe la ruta completa, por ejemplo "img/marca.png".
  // Con "" se muestra solo el nombre sin buscar archivos.
  logo:      "auto",

  // Contacto. OJO: el teléfono y el correo son de relleno, pon los reales.
  telefono:  "443 324 9480",
  whatsapp:  "443 117 9425",               // 10 dígitos
  correo:    "contacto@elfraile.com.mx",
  ubicacion: "Morelia, Michoacán",                           // ej. "Municipio, Michoacán"
  horario:   "Lunes a viernes, 9:00 a 19:00, sábados de 9:00 a 13:00 horas",                           // ej. "Lunes a viernes, 8:00 a 17:00"

  // Redes. Pega aquí la dirección completa de cada perfil.
  facebook:  "https://www.facebook.com/ElFraileMX",
  instagram: "https://www.instagram.com/elfrailemx/",

  // Formularios de Microsoft Forms. En Forms: Recopilar respuestas >
  // "Cualquiera puede responder". Luego pega, en lugar de PENDIENTE y entre
  // los acentos ` `, el enlace del formulario o el código </> completo.
  // PENDIENTE muestra el espacio reservado; vacío (``) lo quita de la página.
  formularioContacto: `https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=Q0WTBp_kmE2NgRDx5pOxjLrpY2YQqCFJibRWwI59VmZUODAzTUVVUDVNVlBLUjlNVFA1RU8ySE9NUy4u`,
  formularioQuejas:   `https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=Q0WTBp_kmE2NgRDx5pOxjLrpY2YQqCFJibRWwI59VmZUQk9VUDBQM1U0OEo2Q1NWRDlTUFZWVERQUS4u`,

  // Fotos. Para usar las tuyas: súbelas a la carpeta img/ y escribe
  // "img/parcela.jpg". Si una foto no carga, se muestra un dibujo.
  fotoParcela:  "img/parcela.svg",
  fotoResiduos: "img/pilas.jpg",

  // Cambia a true SOLO si tienen un análisis de laboratorio reciente que
  // lo respalde. Con false dice "Composta bien madurada"; con true dice
  // "Libre de bacterias patógenas, con análisis de laboratorio".
  patogenosConAnalisis: false,

  /* ---------------- AVISO DE PRIVACIDAD ----------------
     Aparece en aviso-de-privacidad.html. Mientras falte algún dato,
     esa página muestra un letrero de "Borrador".                    */
  aviso: {
    razonSocial:  "Agroproductora El Fraile",                      // nombre legal completo, no el comercial
    domicilio:    "Rancho Las Flores S/N, Localidad Las Flores, C.P. 58338, Morelia, Michi",                      // calle, número, colonia, C.P., municipio y estado
    correo:       "privacidad@elfraile.com.mx",                      // correo para solicitudes de privacidad
    area:         "Administración",        // persona o área que las atiende
    conservacion: "12 meses",              // cuánto guardan los mensajes; confírmalo
    fecha:        "28 de diciembre de 2026"
  },

  /* ---------------- TABLA DE ANÁLISIS ----------------
     Escribe cada resultado con su unidad, tal como viene en el
     reporte del laboratorio. Ejemplo:  ["Nitrógeno total", "0.00 %"],
     Lo que quede vacío se muestra como "Por actualizar".            */
  analisis: {
    muestra:     "Abril 2026",                       // ej. "Febrero de 2027"
    laboratorio: "",
    color:       "Café oscuro",
    pdf:         "",                       // ej. "img/analisis.pdf"
    grupos: [
      { titulo: "Nutrientes y sales", filas: [
        ["Nitrógeno total", "1.28%"],
        ["Fósforo total", "0.53%"],
        ["Potasio total", "0.81%"],
        ["Calcio", "2.91%"],
        ["Magnesio", "2.06%"],
        ["Azufre", "0.11%"],
        ["Sodio", "0.22%"],
        ["Cloruros", "0.40%"]
      ]},
      { titulo: "Propiedades", filas: [
        ["pH (1:2 en agua)", "7.55"],
        ["Conductividad eléctrica", "3.04 mmhas/cm"],
        ["Capacidad de intercambio catiónico", "30.78 meq/100 g"]
      ]},
      { titulo: "Materia orgánica", filas: [
        ["Ácidos húmicos", "2.65"],
        ["Ácidos fúlvicos", "0.20"],
        ["Humedad", "22.14"],
        ["Carbono", "11.64"],
        ["Materia orgánica", "20.07"],
        ["Relación carbono/nitrógeno", "9.09"]
      ]},
      { titulo: "Micronutrientes y microbiología", filas: [
        ["Boro", "0.59 ppm"],
        ["Fierro", "0.26%"],
        ["Cobre", "3.17 ppm"],
        ["Zinc", "62.57 ppm"],
        ["Manganeso", "0.12 ppm"],
        ["Cuenta bacteriana total", "2250000 UFC/g"]
      ]}
      /* Para agregar los análisis sanitarios, pon una coma después de la
         llave de arriba y quita las marcas de comentario de este bloque:
      { titulo: "Sanidad", filas: [
        ["Coliformes fecales", ""],
        ["Salmonella", ""],
        ["Huevos de helminto", ""]
      ]}
      */
    ]
  }
};
