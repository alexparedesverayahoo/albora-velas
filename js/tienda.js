/* ALBORA · tienda
   ---------------------------------------------------------------
   Arma el catálogo desde js/datos.js y lleva el pedido, que se
   guarda en este navegador y se envía por WhatsApp.
   Corre en la tienda (index.html) y en la página de cada vela:
   lo que una página no tiene (catálogo, video del inicio) se salta.
   Para cambiar precios o textos no hace falta tocar este archivo:
   todo eso está en js/datos.js.                                    */
(function () {
  "use strict";

  var D = window.ALBORA;
  if (!D) return;

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
  function crear(etiqueta, clase, texto) {
    var n = document.createElement(etiqueta);
    if (clase) n.className = clase;
    if (texto != null) n.textContent = texto;
    return n;
  }
  function enLista(palabras) {
    if (palabras.length < 2) return palabras.join("");
    var ultima = palabras[palabras.length - 1];
    var y = /^h?i/i.test(ultima) ? " e " : " y ";
    return palabras.slice(0, -1).join(", ") + y + ultima;
  }
  function buscarVela(id) {
    for (var i = 0; i < D.velas.length; i++) if (D.velas[i].id === id) return D.velas[i];
    return null;
  }
  function tienePrecio(v) { return typeof v.precio === "number" && isFinite(v.precio) && v.precio >= 0; }
  function dinero(n) { return D.moneda + " " + n.toFixed(2); }
  function pagina(v) { return v.id.replace(/_/g, "-") + ".html"; }   // la página propia de cada vela
  function mayuscula(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function poner(selector, texto) { var n = $(selector); if (n) n.textContent = texto; return n; }
  function dato(rotulo, texto) {
    var p = crear("p", "producto__dato");
    p.appendChild(crear("span", "", rotulo));
    p.appendChild(document.createTextNode(texto));
    return p;
  }

  /* ==========================================================
     El catálogo: una tarjeta por vela, con su botón de compra
     ========================================================== */
  var catalogo = $("#catalogo");

  if (catalogo) D.velas.forEach(function (d, i) {
    var li = crear("li", "");
    li.setAttribute("data-aparece", "");
    li.style.transitionDelay = ((i % 3) * 90) + "ms";

    var el = crear("article", "producto con-tono");
    el.id = "vela-" + d.id.replace(/_/g, "-");
    el.style.setProperty("--tono", d.tono);
    el.setAttribute("aria-labelledby", el.id + "-nombre");

    var marco = crear("a", "producto__marco");          // clic en la foto: se abre la página de esa vela
    marco.href = pagina(d);
    marco.setAttribute("aria-label", "Ver la vela " + d.nombre);
    var foto = crear("img", "producto__foto");
    foto.src = "img/tarjetas/" + d.id + ".webp";
    foto.alt = "Vela " + d.nombre + " encendida, con sus tres cuarzos naturales y los ingredientes de su aroma.";
    foto.width = 1080; foto.height = 1080;
    foto.loading = "lazy";
    foto.decoding = "async";
    marco.appendChild(foto);
    var ver = crear("span", "producto__ver", "Ver la vela");
    ver.setAttribute("aria-hidden", "true");
    marco.appendChild(ver);

    var cuerpo = crear("div", "producto__cuerpo");
    cuerpo.appendChild(crear("p", "producto__intencion", d.intencion));
    var nombre = crear("h3", "producto__nombre");
    nombre.id = el.id + "-nombre";
    var enlace = crear("a", "", d.nombre);
    enlace.href = pagina(d);
    nombre.appendChild(enlace);
    cuerpo.appendChild(nombre);
    cuerpo.appendChild(crear("p", "producto__frase", d.frase));
    if (d.fragancia) cuerpo.appendChild(crear("p", "producto__texto", d.fragancia));
    cuerpo.appendChild(dato("Notas aromáticas", mayuscula(enLista(d.notas)) + "."));
    cuerpo.appendChild(dato("Ideal para", mayuscula(enLista(d.ideal)) + "."));
    if (D.cuarzo) cuerpo.appendChild(dato("Decorada con", D.cuarzo + "."));   // el diferencial: siempre tres
    if (d.afirmacion) {                                   // lo que se dice al encenderla
      var afirmacion = crear("p", "producto__afirmacion");
      afirmacion.appendChild(crear("span", "", "Al encender, intenciona:"));
      afirmacion.appendChild(document.createTextNode("«" + d.afirmacion + "»."));
      cuerpo.appendChild(afirmacion);
    }

    var compra = crear("div", "producto__compra");
    if (tienePrecio(d)) compra.appendChild(crear("p", "producto__precio", dinero(d.precio)));
    var boton = crear("button", "boton boton--principal", "Agregar al pedido");
    boton.type = "button";
    boton.setAttribute("data-agregar", d.id);
    compra.appendChild(boton);
    cuerpo.appendChild(compra);

    el.appendChild(marco);
    el.appendChild(cuerpo);
    li.appendChild(el);
    catalogo.appendChild(li);
  });

  /* textos que salen de datos.js */
  // mientras falte algún precio en datos.js, se avisa (aquí y en el pedido) que se confirma por WhatsApp
  var entrega = D.entrega + (D.velas.every(tienePrecio) ? "" : " Te confirmamos el precio por WhatsApp.");
  poner("#entregaTexto", entrega);
  poner("#franjaEntrega", D.entrega.replace(/\.\s*$/, ""));
  var consulta = "https://wa.me/" + D.whatsapp + "?text=" +
    encodeURIComponent("Hola " + D.marca + ", quiero consultar por sus velas.");
  $$("[data-consulta]").forEach(function (a) { a.href = consulta; });
  poner("#pieWhatsapp", D.telefono);
  poner("#pieWeb", D.web);
  if (D.pagos && D.pagos.length) {
    var pagos = poner("#pagosTexto", "Aceptamos " + enLista(D.pagos) + ".");
    if (pagos) pagos.hidden = false;
  }

  /* ==========================================================
     Al bajar: la barra toma fondo y aparece el botón de WhatsApp
     ========================================================== */
  var barra = $("#barra");
  var wsp = $("#wsp");
  var pendiente = false;

  function cuadro() {
    pendiente = false;
    var y = window.scrollY;
    barra.classList.toggle("barra--solida", y > 40);
    wsp.classList.toggle("se-ve", y > window.innerHeight * 0.45);
  }
  function alBajar() {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(cuadro);
  }
  window.addEventListener("scroll", alBajar, { passive: true });
  window.addEventListener("resize", alBajar);

  /* aparecer al entrar en pantalla */
  var vigia = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("es-visible");
      vigia.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
  $$("[data-aparece]").forEach(function (n) { vigia.observe(n); });

  /* ==========================================================
     Inicio: el video entra una vez y después queda el bucle
     ========================================================== */
  var hero = $(".hero");
  if (hero) (function () {          // solo la tienda tiene este video; las páginas de cada vela llevan el suyo (js/vela.js)
  var poster = $("#heroPoster");
  var bucle = $("#heroBucle");
  var entrada = $("#heroEntrada");
  var fase = "";                 // "entrada" | "bucle" | "fijo"
  var heroALaVista = true;
  var respaldo;

  function rutaHero(nombre) { return "video/hero_" + nombre; }
  function reproducir(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  function mostrarTitular() { hero.classList.add("hero--lista"); }

  function pasarABucle() {
    if (fase === "bucle" || fase === "fijo") return;
    fase = "bucle";
    clearTimeout(respaldo);
    poster.src = rutaHero("poster.jpg");
    bucle.classList.add("se-ve");
    entrada.classList.remove("se-ve");
    entrada.pause();
    mostrarTitular();
    if (heroALaVista) reproducir(bucle);
  }

  function iniciarHero(conEntrada) {
    clearTimeout(respaldo);
    entrada.pause(); bucle.pause();
    entrada.classList.remove("se-ve"); bucle.classList.remove("se-ve");
    /* con "reducir movimiento" o con el ahorro de datos del celular encendido queda la foto, sin bajar los videos */
    if (quieto.matches || (navigator.connection && navigator.connection.saveData)) {
      fase = "fijo";
      poster.src = rutaHero("poster.jpg");
      mostrarTitular();
      return;
    }
    fase = conEntrada ? "entrada" : "";
    bucle.src = rutaHero("bucle.mp4");
    if (!conEntrada) {
      poster.src = rutaHero("poster.jpg");
      mostrarTitular();
      bucle.addEventListener("canplay", pasarABucle, { once: true });
      return;
    }
    poster.src = rutaHero("poster_inicio.jpg");
    /* el bucle espera debajo, en el cuadro en que termina la entrada */
    bucle.addEventListener("loadedmetadata", function () {
      if (fase === "entrada") { try { bucle.currentTime = 22 / 24; } catch (e) {} }
    }, { once: true });
    entrada.src = rutaHero("entrada.mp4");
    entrada.addEventListener("canplay", function () {
      if (fase !== "entrada") return;
      entrada.classList.add("se-ve");
      reproducir(entrada);
    }, { once: true });
    respaldo = setTimeout(function () {
      // si el video de entrada no arrancó, no se deja la vela apagada: se pasa a la vela ya encendida
      if (fase === "entrada" && entrada.currentTime < 0.1) pasarABucle();
      else mostrarTitular();
    }, 5500);
  }

  entrada.addEventListener("timeupdate", function () {
    if (fase !== "entrada") return;
    if (entrada.currentTime > 3.5) mostrarTitular();   // la llama se enciende hacia el segundo 3.9 y el piso cambia de color
    if (entrada.currentTime > 1.2 && !bucle.classList.contains("se-ve")) {
      bucle.classList.add("se-ve");                    // queda listo debajo, todavía tapado
      poster.src = rutaHero("poster.jpg");
    }
  });
  entrada.addEventListener("ended", pasarABucle);
  entrada.addEventListener("error", pasarABucle);

  new IntersectionObserver(function (e) {
    heroALaVista = e[0].isIntersecting;
    if (!heroALaVista) {
      if (fase === "entrada") pasarABucle();
      bucle.pause();
    } else if (fase === "bucle") reproducir(bucle);
  }, { threshold: 0.05 }).observe(hero);

  iniciarHero(window.scrollY < window.innerHeight * 0.5);
  })();

  /* ==========================================================
     El pedido
     ========================================================== */
  var CLAVE = "albora_pedido_v1";
  var pedido = leerPedido();
  var cajon = $("#pedido");
  var telon = $("#telon");
  var lista = $("#pedidoLista");
  var campoNota = $("#pedidoNota");
  var aviso = $("#aviso");
  var cuenta = $("#cuenta");
  var quienAbrio = null;
  var cierre, avisoFin;

  function leerPedido() {
    var limpio = { items: [], nota: "" };
    try {
      var p = JSON.parse(localStorage.getItem(CLAVE));
      if (p && Array.isArray(p.items)) {
        /* un renglón por vela; los pedidos guardados cuando había dos etiquetas se juntan */
        p.items.forEach(function (it) {
          var cant = Math.floor(+it.cant);
          if (!buscarVela(it.id) || !(cant >= 1)) return;
          for (var i = 0; i < limpio.items.length; i++) {
            if (limpio.items[i].id === it.id) { limpio.items[i].cant = Math.min(limpio.items[i].cant + cant, 99); return; }
          }
          limpio.items.push({ id: it.id, cant: Math.min(cant, 99) });
        });
        if (typeof p.nota === "string") limpio.nota = p.nota.slice(0, 240);
      }
    } catch (e) {}
    return limpio;
  }
  function guardarPedido() { try { localStorage.setItem(CLAVE, JSON.stringify(pedido)); } catch (e) {} }
  function renglon(id) {
    for (var i = 0; i < pedido.items.length; i++) {
      if (pedido.items[i].id === id) return pedido.items[i];
    }
    return null;
  }

  function resumen() {
    var r = { unidades: 0, total: 0, conPrecios: pedido.items.length > 0 };
    pedido.items.forEach(function (it) {
      var v = buscarVela(it.id);
      r.unidades += it.cant;
      if (tienePrecio(v)) r.total += v.precio * it.cant; else r.conPrecios = false;
    });
    return r;
  }

  function mensajeWhatsApp() {
    var r = resumen();
    var l = ["Hola " + D.marca + ", quiero hacer este pedido:", ""];
    pedido.items.forEach(function (it) {
      var v = buscarVela(it.id);
      l.push("• " + it.cant + " × " + v.nombre +
        (r.conPrecios ? " · " + dinero(v.precio * it.cant) : ""));
    });
    if (r.conPrecios) l.push("", "Total: " + dinero(r.total));
    var nota = pedido.nota.trim();
    if (nota) l.push("", "Nota: " + nota);
    return l.join("\n");
  }

  /* "Enviar pedido por WhatsApp" (en el cajón) lleva la lista. "Comprar por WhatsApp" (en Cómo comprar)
     también la lleva si ya hay velas en el pedido; si no hay, abre el chat para pedir. */
  function enlacesDeCompra() {
    var chat = "https://wa.me/" + D.whatsapp + "?text=";
    $("#enviarPedido").href = chat + encodeURIComponent(mensajeWhatsApp());
    var texto = pedido.items.length ? mensajeWhatsApp() : "Hola " + D.marca + ", quiero comprar sus velas.";
    $$("[data-comprar]").forEach(function (a) { a.href = chat + encodeURIComponent(texto); });
  }

  function botonRenglon(accion, it, texto, rotulo) {
    var b = crear("button", "paso-boton" + (accion === "quitar" ? " renglon__quitar" : ""), texto);
    b.type = "button";
    b.setAttribute("data-accion", accion);
    b.setAttribute("data-id", it.id);
    b.setAttribute("aria-label", rotulo);
    return b;
  }

  function pintarPedido() {
    /* si el foco estaba en un botón de la lista, lo devolvemos al mismo botón */
    var foco = document.activeElement && lista.contains(document.activeElement) ? document.activeElement : null;
    var marca = foco && [foco.getAttribute("data-accion"), foco.getAttribute("data-id")];

    lista.textContent = "";
    pedido.items.forEach(function (it) {
      var v = buscarVela(it.id);
      var li = crear("li", "renglon");
      var img = crear("img", "renglon__foto");
      img.src = "img/velas/" + it.id + ".webp";
      img.alt = "";
      li.appendChild(img);
      li.appendChild(crear("p", "renglon__nombre", v.nombre));
      li.appendChild(crear("p", "renglon__detalle", v.intencion));
      if (tienePrecio(v)) li.appendChild(crear("p", "renglon__precio", dinero(v.precio * it.cant)));
      var mando = crear("div", "renglon__mando");
      var de = v.nombre;
      mando.appendChild(botonRenglon("menos", it, "−", "Una menos de " + de));
      var cant = crear("span", "renglon__cant", String(it.cant));
      cant.setAttribute("aria-label", it.cant + (it.cant === 1 ? " unidad" : " unidades"));
      mando.appendChild(cant);
      mando.appendChild(botonRenglon("mas", it, "+", "Una más de " + de));
      mando.appendChild(botonRenglon("quitar", it, "×", "Quitar " + de + " del pedido"));
      li.appendChild(mando);
      lista.appendChild(li);
    });

    var r = resumen();
    var hay = pedido.items.length > 0;
    $("#pedidoVacio").hidden = hay;
    $("#pedidoPie").hidden = !hay;
    lista.hidden = !hay;

    cuenta.textContent = String(r.unidades);
    $("#cuentaTexto").textContent = r.unidades ? ", " + r.unidades + (r.unidades === 1 ? " vela" : " velas") : ", vacío";

    var total = $("#pedidoTotal");
    total.textContent = "";
    if (r.conPrecios) {
      total.appendChild(crear("span", "", "Total"));
      total.appendChild(crear("span", "", dinero(r.total)));
    }
    $("#pedidoAyuda").textContent = "Por WhatsApp confirmaremos " + (r.conPrecios ? "" : "el precio, ") +
      "la disponibilidad, el método de pago y el envío.";
    enlacesDeCompra();

    /* cada botón de agregar (en la tienda o en la página de una vela) dice cuántas llevas de esa vela */
    $$("[data-agregar]").forEach(function (boton) {
      var v = buscarVela(boton.getAttribute("data-agregar"));
      if (!v) return;
      var it = renglon(v.id);
      var n = it ? it.cant : 0;
      boton.textContent = n ? "Agregar otra" : "Agregar al pedido";
      if (n) {
        var chip = crear("span", "boton__cuenta", String(n));
        chip.setAttribute("aria-hidden", "true");
        boton.appendChild(chip);
        boton.setAttribute("aria-label", "Agregar otra " + v.nombre + ". Llevas " + n + " en tu pedido");
      } else {
        boton.removeAttribute("aria-label");
      }
    });

    if (marca) {
      var otra = $('[data-accion="' + marca[0] + '"][data-id="' + marca[1] + '"]', lista);
      (otra || $("#cerrarPedido")).focus();
    }
  }

  function latir() {
    cuenta.classList.remove("late");
    void cuenta.offsetWidth;
    cuenta.classList.add("late");
  }

  function avisar(texto) {
    clearTimeout(avisoFin);
    aviso.textContent = texto;
    var ver = crear("button", "", "Ver pedido");
    ver.type = "button";
    ver.setAttribute("data-abrir-pedido", "");
    aviso.appendChild(ver);
    aviso.classList.add("se-ve");
    avisoFin = setTimeout(function () {
      aviso.classList.remove("se-ve");
      avisoFin = setTimeout(function () { aviso.textContent = ""; }, 600);
    }, 4200);
  }

  function agregar(ids) {
    ids.forEach(function (id) {
      var it = renglon(id);
      if (it) it.cant = Math.min(it.cant + 1, 99);
      else pedido.items.push({ id: id, cant: 1 });
    });
    guardarPedido();
    pintarPedido();
    latir();
    avisar(ids.length > 1
      ? "Las seis velas están en tu pedido."
      : buscarVela(ids[0]).nombre + " está en tu pedido.");
  }

  function cambiarCantidad(accion, id) {
    var it = renglon(id);
    if (!it) return;
    if (accion === "mas") it.cant = Math.min(it.cant + 1, 99);
    if (accion === "menos") it.cant -= 1;
    if (accion === "quitar" || it.cant < 1) pedido.items.splice(pedido.items.indexOf(it), 1);
    guardarPedido();
    pintarPedido();
  }

  function abrirPedido(desde) {
    clearTimeout(cierre);
    quienAbrio = desde && document.body.contains(desde) && !aviso.contains(desde) ? desde : $("#abrirPedido");
    cajon.hidden = false;
    telon.hidden = false;
    void cajon.offsetWidth;
    cajon.classList.add("abierto");
    telon.classList.add("abierto");
    aviso.classList.remove("se-ve");
    $("#cerrarPedido").focus();
  }
  function cerrarPedido() {
    if (cajon.hidden) return;
    cajon.classList.remove("abierto");
    telon.classList.remove("abierto");
    cierre = setTimeout(function () { cajon.hidden = true; telon.hidden = true; }, 560);
    if (quienAbrio) quienAbrio.focus();
  }

  /* el fondo no se mueve mientras el pedido está abierto */
  ["wheel", "touchmove"].forEach(function (ev) {
    telon.addEventListener(ev, function (e) { e.preventDefault(); }, { passive: false });
  });
  telon.addEventListener("click", cerrarPedido);
  $("#cerrarPedido").addEventListener("click", cerrarPedido);

  document.addEventListener("keydown", function (e) {
    if (cajon.hidden) return;
    if (e.key === "Escape") { cerrarPedido(); return; }
    if (e.key !== "Tab") return;
    var enfocables = $$("a[href], button, textarea", cajon).filter(function (n) {
      return n.offsetParent !== null && n.getAttribute("aria-disabled") !== "true";
    });
    if (!enfocables.length) return;
    var primero = enfocables[0], ultimo = enfocables[enfocables.length - 1];
    if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
    else if (!cajon.contains(document.activeElement)) { e.preventDefault(); primero.focus(); }
  });

  campoNota.value = pedido.nota;
  campoNota.addEventListener("input", function () {
    pedido.nota = campoNota.value.slice(0, 240);
    guardarPedido();
    enlacesDeCompra();
  });

  /* todos los botones de la página */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-agregar], [data-accion], [data-abrir-pedido], [data-cerrar-pedido], #abrirPedido, #agregarSeis");
    if (!b) return;
    if (b.hasAttribute("data-agregar")) agregar([b.getAttribute("data-agregar")]);
    else if (b.hasAttribute("data-accion")) cambiarCantidad(b.getAttribute("data-accion"), b.getAttribute("data-id"));
    else if (b.id === "agregarSeis") agregar(D.velas.map(function (v) { return v.id; }));
    else if (b.hasAttribute("data-cerrar-pedido")) { quienAbrio = null; cerrarPedido(); }
    else abrirPedido(b);
  });

  /* otra pestaña de la tienda cambió el pedido */
  window.addEventListener("storage", function (e) {
    if (e.key !== CLAVE) return;
    pedido = leerPedido();
    campoNota.value = pedido.nota;
    pintarPedido();
  });

  /* ==========================================================
     Arranque
     ========================================================== */
  pintarPedido();
  cuadro();
})();
