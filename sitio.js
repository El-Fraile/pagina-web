/* Funcionamiento de la página. No hace falta editarlo: los datos están en datos.js */
{
  const $ = id => document.getElementById(id);
  const todos = (sel, fn) => document.querySelectorAll(sel).forEach(fn);
  const crear = (tag, texto, clase) => {
    const e = document.createElement(tag);
    if (texto) e.textContent = texto;
    if (clase) e.className = clase;
    return e;
  };
  const digitos = t => (t || "").replace(/\D/g, "");

  // Nombre
  todos("[data-campo=nombre]", e => e.textContent = DATOS.nombre);
  document.title = document.title.split(" | ")[0] + " | " + DATOS.nombre;
  $("anio").textContent = new Date().getFullYear();

  // El espacio del logo se crea únicamente cuando la imagen ya cargó.
  const marca = document.querySelector("header .nombre");
  const logo = (DATOS.logo ?? "auto").trim();
  if (marca && logo) {
    const rutas = logo === "auto"
      ? ["svg", "png", "webp", "jpg", "jpeg"].map(ext => "img/logo." + ext)
      : [logo];
    const imagen = new Image();
    imagen.alt = ""; // El nombre ya está en el mismo enlace.
    imagen.className = "logo-empresa";
    const probar = () => {
      const ruta = rutas.shift();
      if (ruta) imagen.src = ruta;
    };
    imagen.onerror = probar;
    imagen.onload = () => {
      if (!imagen.naturalWidth || !imagen.naturalHeight) return probar();
      imagen.onload = imagen.onerror = null;
      marca.prepend(imagen);
    };
    probar();
  }

  // WhatsApp y redes
  const mensajes = {
    composta: "Hola, me interesa su composta. ¿Me pueden dar más información?",
    analisis: "Hola, ¿me podrían enviar el reporte de laboratorio de su composta?",
    asesoria: "Hola, ¿me pueden orientar sobre cuánta composta aplicar en mi parcela?",
    residuos: "Hola, me gustaría solicitar una cotización para el compostaje de residuos orgánicos."
  };
  todos("[data-red]", a => {
    const red = a.dataset.red;
    let url = DATOS[red];
    if (red === "whatsapp" && url)
      url = "https://wa.me/52" + digitos(url).slice(-10) + "?text=" + encodeURIComponent(mensajes[a.dataset.mensaje]);
    if (!url) { a.hidden = true; return; }
    a.href = url; a.target = "_blank"; a.rel = "noopener";
  });

  // Aviso de privacidad: datos del responsable (en datos.js)
  const av = DATOS.aviso || {};
  const rotulos = { razonSocial: "nombre legal del responsable", domicilio: "domicilio completo", correo: "correo de privacidad", area: "persona o área encargada", conservacion: "plazo de conservación", fecha: "fecha" };
  const pendientes = Object.keys(rotulos).filter(k => !av[k]);
  todos("[data-aviso]", e => {
    const k = e.dataset.aviso, v = av[k];
    e.textContent = v || "[Falta: " + rotulos[k] + "]";
    e.classList.toggle("pendiente", !v);
    if (k === "correo" && v) e.innerHTML = "", e.append(Object.assign(crear("a", v), { href: "mailto:" + v }));
  });
  if ($("borrador") && pendientes.length) {
    $("borrador").hidden = false;
    $("borrador").textContent = "Borrador. Antes de publicar, completa en datos.js: " + pendientes.map(k => rotulos[k]).join(", ") + ".";
  }
  if ($("aviso-corto")) {
    const d = av;
    $("aviso-quien").textContent = (d.razonSocial || DATOS.nombre) + (d.domicilio ? ", con domicilio en " + d.domicilio + "," : "");
  }
  const externa = u => /^https?:/.test(u || "");
  if ($("fotos-externas")) $("fotos-externas").hidden = !(externa(DATOS.fotoParcela) || externa(DATOS.fotoResiduos));

  // Microsoft Forms: acepta el enlace o el código </> completo
  const direccion = t => {
    t = (t || "").trim();
    const src = t.match(/src\s*=\s*["']?([^"'\s>]+)/i);
    try {
      const u = new URL((src ? src[1] : t).replace(/&amp;/g, "&"));
      return u.protocol === "https:" && /(^|\.)(forms\.office\.com|forms\.microsoft\.com|forms\.cloud\.microsoft)$/.test(u.hostname) ? u : null;
    } catch { return null; }
  };
  const normal = u => { const c = new URL(u); c.searchParams.delete("embed"); return c.href; };
  const incrustado = u => { const c = new URL(u); c.searchParams.set("embed", "true"); return c.href; };
  const fContacto = direccion(DATOS.formularioContacto), fQuejas = direccion(DATOS.formularioQuejas);

  if (!DATOS.formularioQuejas) todos("[data-quejas],[data-abrir-quejas]", e => e.hidden = true);
  else if (fQuejas) todos("[data-abrir-quejas]", a => { a.href = normal(fQuejas); a.target = "_blank"; a.rel = "noopener"; });
  else {
    todos("[data-abrir-quejas]", a => a.href = "index.html#escribenos");
    todos("[data-falta-quejas]", e => e.hidden = false);
  }
  if ($("ms-forms")) $("ms-forms").hidden = !DATOS.formularioContacto && !DATOS.formularioQuejas;
  todos("[data-correo]", a => {
    if (!DATOS.correo) { a.hidden = true; return; }
    a.textContent = DATOS.correo; a.href = "mailto:" + DATOS.correo;
  });

  // Lo que sigue solo existe en la página principal
  if ($("suelo")) {
  // Formulario de contacto
  if (fContacto) {
    const f = crear("iframe");
    f.title = "Formulario de contacto"; f.loading = "lazy"; f.src = incrustado(fContacto); f.allowFullscreen = true;
    const p = crear("p", "¿No se muestra el formulario? "), a = crear("a", "Ábrelo en otra pestaña");
    a.href = normal(fContacto); a.target = "_blank"; a.rel = "noopener";
    p.append(a); $("formulario").append(f, p);
  } else if (DATOS.formularioContacto) {
    const d = crear("div", "", "reservado");
    d.append(crear("strong", "Formulario en preparación"), crear("p", "Por ahora, puedes escribirnos por correo o WhatsApp."));
    $("formulario").append(d);
  } else { $("formulario").hidden = true; $("escribenos").classList.add("sin-formulario"); $("escribenos-intro").textContent = "Escríbenos por correo para solicitar una cotización, pedir asesoría o consultar sobre el servicio de compostaje."; }

  // Contacto
  if (DATOS.telefono) {
    $("tel").textContent = DATOS.telefono;
    $("tel").href = "tel:+52" + digitos(DATOS.telefono).slice(-10);
  } else $("tel").hidden = true;
  for (const [campo, prefijo] of [["correo", "mailto:"], ["ubicacion"], ["horario"]]) {
    if (!DATOS[campo]) continue;
    const li = crear("li");
    const e = crear(prefijo ? "a" : "span", DATOS[campo]);
    if (prefijo) e.href = prefijo + DATOS[campo];
    li.append(e); $("mas").append(li);
  }

  // Fotos: si no cargan, se muestra el dibujo
  todos("[data-foto]", img => {
    img.onerror = () => { img.onerror = null; img.alt = ""; img.src = img.dataset.respaldo; };
    img.src = DATOS[img.dataset.foto] || img.dataset.respaldo;
  });

  // Afirmación sanitaria
  if (DATOS.patogenosConAnalisis) {
    $("sanidad-t").textContent = "Libre de bacterias patógenas";
    $("sanidad-p").textContent = "Con análisis de laboratorio que lo respalda.";
  }

  // Tabla de análisis
  const an = DATOS.analisis;
  const hayDatos = an.grupos.some(g => g.filas.some(f => f[1]));
  if (!hayDatos) $("analisis-intro").textContent = "Estamos actualizando los resultados del laboratorio. Aquí puedes consultar qué se mide en cada muestra.";
  for (const [rotulo, valor] of [["Muestra analizada:", an.muestra], ["Laboratorio:", an.laboratorio], ["Color:", an.color]]) {
    if (!valor) continue;
    const d = crear("div"); d.append(crear("dt", rotulo), crear("dd", valor)); $("ficha").append(d);
  }
  for (const g of an.grupos) {
    const t = crear("table"), cuerpo = crear("tbody");
    t.append(crear("caption", g.titulo), cuerpo);
    for (const [nombre, valor] of g.filas) {
      const tr = crear("tr"), th = crear("th", nombre);
      th.scope = "row";
      tr.append(th, valor ? crear("td", valor) : crear("td", "Por actualizar", "falta"));
      cuerpo.append(tr);
    }
    $("tablas").append(t);
  }
  if (an.pdf) { $("pdf").href = an.pdf; $("pdf").hidden = false; $("pedir").hidden = true; }

  // Comparador de suelo
  const mover = () => $("suelo").style.setProperty("--corte", $("corte").value + "%");
  $("corte").addEventListener("input", mover); mover();

  // Botón flotante (celular): solo entre la portada y el contacto
  const visibles = new Set();
  const vigia = new IntersectionObserver(es => {
    for (const e of es) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    document.querySelector(".flotante").classList.toggle("ver", !visibles.size);
  });
  vigia.observe($("inicio")); vigia.observe($("escribenos")); vigia.observe($("contacto"));

  }

  // Menú en celular
  const abrir = si => { $("nav").classList.toggle("abierto", si); $("menu").setAttribute("aria-expanded", si); };
  $("menu").addEventListener("click", () => abrir(!$("nav").classList.contains("abierto")));
  $("nav").addEventListener("click", e => { if (e.target.closest("a")) abrir(false); });
}
