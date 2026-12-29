/* ================================================================
   DATOS DEL SITIO
   Este es el único archivo que necesitas editar.
   Cambia solo lo que está entre comillas. Si dejas algo vacío (""),
   esa línea o ese botón no aparece en la página.
   ================================================================ */
const DATOS = {
  nombre:    "Agroproductora Jiménez",
  // "auto" busca img/logo.svg, .png, .webp, .jpg o .jpeg, en ese orden.
  // Para otro nombre, escribe la ruta completa, por ejemplo "img/marca.png".
  // Con "" se muestra solo el nombre sin buscar archivos.
  logo:      "auto",

  // Contacto. OJO: el teléfono y el correo son de relleno, pon los reales.
  telefono:  "443 000 0000",
  whatsapp:  "443 000 0000",               // 10 dígitos
  correo:    "contacto@tudominio.com",
  ubicacion: "",                           // ej. "Municipio, Michoacán"
  horario:   "",                           // ej. "Lunes a viernes, 8:00 a 17:00"

  // Redes. Pega aquí la dirección completa de cada perfil.
  facebook:  "https://www.facebook.com/",
  instagram: "https://www.instagram.com/",

  // Formularios de Microsoft Forms. En Forms: Recopilar respuestas >
  // "Cualquiera puede responder". Luego pega, en lugar de PENDIENTE y entre
  // los acentos ` `, el enlace del formulario o el código </> completo.
  // PENDIENTE muestra el espacio reservado; vacío (``) lo quita de la página.
  formularioContacto: `PENDIENTE`,
  formularioQuejas:   `PENDIENTE`,

  // Fotos. Para usar las tuyas: súbelas a la carpeta img/ y escribe
  // "img/parcela.jpg". Si una foto no carga, se muestra un dibujo.
  fotoParcela:  "img/parcela.svg",
  fotoResiduos: "https://images.unsplash.com/photo-1545333212-ffebc7933c12?auto=format&fit=crop&w=1200&q=75",

  // Cambia a true SOLO si tienen un análisis de laboratorio reciente que
  // lo respalde. Con false dice "Composta bien madurada"; con true dice
  // "Libre de bacterias patógenas, con análisis de laboratorio".
  patogenosConAnalisis: false,

  /* ---------------- AVISO DE PRIVACIDAD ----------------
     Aparece en aviso-de-privacidad.html. Mientras falte algún dato,
     esa página muestra un letrero de "Borrador".                    */
  aviso: {
    razonSocial:  "",                      // nombre legal completo, no el comercial
    domicilio:    "",                      // calle, número, colonia, C.P., municipio y estado
    correo:       "",                      // correo para solicitudes de privacidad
    area:         "Administración",        // persona o área que las atiende
    conservacion: "12 meses",              // cuánto guardan los mensajes; confírmalo
    fecha:        "28 de diciembre de 2026"
  },

  /* ---------------- TABLA DE ANÁLISIS ----------------
     Escribe cada resultado con su unidad, tal como viene en el
     reporte del laboratorio. Ejemplo:  ["Nitrógeno total", "0.00 %"],
     Lo que quede vacío se muestra como "Por actualizar".            */
  analisis: {
    muestra:     "",                       // ej. "Febrero de 2027"
    laboratorio: "",
    color:       "Café oscuro",
    pdf:         "",                       // ej. "img/analisis.pdf"
    grupos: [
      { titulo: "Nutrientes y sales", filas: [
        ["Nitrógeno total", ""],
        ["Fósforo total", ""],
        ["Potasio total", ""],
        ["Calcio", ""],
        ["Magnesio", ""],
        ["Azufre", ""],
        ["Sodio", ""],
        ["Cloruros", ""]
      ]},
      { titulo: "Propiedades", filas: [
        ["pH (1:2 en agua)", ""],
        ["Conductividad eléctrica", ""],
        ["Capacidad de intercambio catiónico", ""]
      ]},
      { titulo: "Materia orgánica", filas: [
        ["Ácidos húmicos", ""],
        ["Ácidos fúlvicos", ""],
        ["Humedad", ""],
        ["Carbono", ""],
        ["Materia orgánica", ""],
        ["Relación carbono/nitrógeno", ""]
      ]},
      { titulo: "Micronutrientes y microbiología", filas: [
        ["Boro", ""],
        ["Fierro", ""],
        ["Cobre", ""],
        ["Zinc", ""],
        ["Manganeso", ""],
        ["Cuenta bacteriana total", ""]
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
