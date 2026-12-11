/* ALBORA · página de una vela
   ---------------------------------------------------------------
   Cada vela tiene su página (pide-un-deseo.html, deseo-divino.html…).
   Este archivo mira qué vela es (data-vela, en <body>) y pone sus
   textos, sus notas aromáticas, su afirmación, las otras cinco
   velas y su video.
   Todo sale de js/datos.js: para cambiar un texto o un precio se
   edita ese archivo y nada más.
   El pedido lo lleva js/tienda.js, que se carga después de este.   */

(function () {
  "use strict";

  var D = window.ALBORA;
  var cuerpo = document.body;
  if (!D || !cuerpo) return;

  var v = null;
  D.velas.forEach(function (x) { if (x.id === cuerpo.getAttribute("data-vela")) v = x; });
  if (!v) return;

  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function crear(etiqueta, clase, texto) {
    var n = document.createElement(etiqueta);
    if (clase) n.className = clase;
    if (texto != null) n.textContent = texto;
    return n;
  }
  function pagina(x) { return x.id.replace(/_/g, "-") + ".html"; }
  function mayuscula(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function enLista(palabras) {
    if (palabras.length < 2) return palabras.join("");
    var ultima = palabras[palabras.length - 1];
    var y = /^h?i/i.test(ultima) ? " e " : " y ";
    return palabras.slice(0, -1).join(", ") + y + ultima;
  }
  function tienePrecio(x) { return typeof x.precio === "number" && isFinite(x.precio) && x.precio >= 0; }

  /* el color de la vela tiñe toda la página; foco = qué parte del video se ve en el celular */
  cuerpo.style.setProperty("--tono", v.tono);
  if (typeof v.foco === "number") cuerpo.style.setProperty("--foco", v.foco + "%");
  document.title = v.nombre + " · Vela aromática " + D.marca;

  /* textos sueltos: <… data-campo="frase"> recibe v.frase */
  $$("[data-campo]").forEach(function (n) {
    var t = v[n.getAttribute("data-campo")];
    if (typeof t === "string" && t) n.textContent = t;
  });

  /* listas: <ul data-lista="notas"> recibe un <li> por cada nota */
  $$("[data-lista]").forEach(function (ul) {
    var items = v[ul.getAttribute("data-lista")];
    if (!items || !items.length) return;
    ul.textContent = "";
    items.forEach(function (t) { ul.appendChild(crear("li", "", mayuscula(t))); });
  });
  /* y las notas dichas de corrido: "prosecco rosado, peonía, ámbar y naranja" */
  $$("[data-notas-texto]").forEach(function (n) { n.textContent = enLista(v.notas); });
  $$("[data-notas-frase]").forEach(function (n) { n.textContent = mayuscula(enLista(v.notas)); });
  /* las notas como titular, con las dos últimas en cursiva: "Prosecco rosado, peonía, ámbar y naranja." */
  $$("[data-notas-titulo]").forEach(function (n) {
    var corte = v.notas.length < 3 ? 0 : v.notas.length - 2;
    n.textContent = corte ? mayuscula(v.notas.slice(0, corte).join(", ")) + ", " : "";
    var cola = enLista(v.notas.slice(corte)) + ".";
    n.appendChild(crear("em", "", corte ? cola : mayuscula(cola)));
  });
  /* lo que se dice al encenderla */
  if (v.afirmacion) $$("[data-afirmacion]").forEach(function (n) { n.textContent = "«" + v.afirmacion + "»."; });

  /* precio: se muestra cuando la vela lo tiene en datos.js; si no, se avisa que se confirma por WhatsApp */
  var conPrecio = tienePrecio(v);
  $$("[data-precio]").forEach(function (n) {
    n.hidden = !conPrecio;
    if (conPrecio) n.textContent = D.moneda + " " + v.precio.toFixed(2);
  });
  $$("[data-sin-precio]").forEach(function (n) { n.hidden = conPrecio; });

  $$("[data-entrega]").forEach(function (n) { n.textContent = D.entrega.replace(/\.\s*$/, ""); });
  if (D.cuarzo) $$("[data-cuarzo]").forEach(function (n) { n.textContent = D.cuarzo; });

  /* la consulta por WhatsApp sale ya con el nombre de esta vela */
  var consulta = "https://wa.me/" + D.whatsapp + "?text=" +
    encodeURIComponent("Hola " + D.marca + ", quiero consultar por la vela " + v.nombre + ".");
  $$("[data-consulta-vela]").forEach(function (a) { a.href = consulta; });

  /* las otras cinco velas, cada una con el enlace a su página */
  var otras = document.querySelector("[data-otras]");
  if (otras) {
    otras.textContent = "";
    D.velas.forEach(function (o) {
      if (o.id === v.id) return;
      var li = crear("li", "");
      var a = crear("a", "otra con-tono");
      a.href = pagina(o);
      a.style.setProperty("--tono", o.tono);
      var marco = crear("span", "otra__marco");
      var foto = crear("img", "otra__foto");
      foto.src = "img/paginas/" + o.id + "_mini.webp";
      foto.alt = "";
      foto.width = 480; foto.height = 480;
      foto.loading = "lazy";
      foto.decoding = "async";
      marco.appendChild(foto);
      a.appendChild(marco);
      a.appendChild(crear("span", "otra__intencion", o.intencion));
      a.appendChild(crear("span", "otra__nombre", o.nombre));
      li.appendChild(a);
      otras.appendChild(li);
    });
  }

  /* el video: primero se ve la foto; el video se pide después y entra cuando ya puede reproducirse.
     Con "reducir movimiento" o ahorro de datos queda la foto. */
  var video = document.getElementById("velaVideo");
  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ahorro = navigator.connection && navigator.connection.saveData;
  if (video && !quieto && !ahorro) {
    var aLaVista = true;
    var reproducir = function () {
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    };
    video.muted = true;
    video.addEventListener("canplay", function () {
      video.classList.add("se-ve");
      if (aLaVista) reproducir();
    }, { once: true });
    video.src = video.getAttribute("data-src");
    video.load();
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) {
        aLaVista = e[0].isIntersecting;
        if (!video.classList.contains("se-ve")) return;
        if (aLaVista) reproducir(); else video.pause();
      }, { threshold: 0.05 }).observe(video);
    }
  }

  /* En el celular: la barra de compra fija (abajo) aparece cuando ninguno de los botones "Agregar al pedido"
     de la página está a la vista, y se esconde cuando alguno vuelve a verse. El margen de abajo descuenta
     el alto de la propia barra, que taparía el botón. Solo se ve en pantallas angostas (css/estilos.css). */
  var fija = document.getElementById("compraFija");
  if (fija && "IntersectionObserver" in window) {
    var aLaMano = [];
    var ojo = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        var i = aLaMano.indexOf(en.target);
        if (en.isIntersecting && i < 0) aLaMano.push(en.target);
        if (!en.isIntersecting && i >= 0) aLaMano.splice(i, 1);
      });
      var mostrar = aLaMano.length === 0;
      fija.classList.toggle("se-ve", mostrar);
      document.body.classList.toggle("con-compra-fija", mostrar);
    }, { threshold: 0.6, rootMargin: "0px 0px -64px 0px" });
    Array.prototype.forEach.call(
      document.querySelectorAll(".vela-inicio__compra [data-agregar], .vela-ficha__caja [data-agregar]"),
      function (boton) { ojo.observe(boton); }
    );
  }
})();
