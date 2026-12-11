/* Ajustes propios de Total English sobre el export de Framer.
   Framer vuelve a dibujar partes de la página (al cargar y al cambiar de breakpoint),
   así que todo se vuelve a aplicar cuando el DOM cambia. */
(function () {
  // Títulos: el texto tiene que ser exactamente este.
  var TITLES = [
    "Real English for the global world.",
    "Sobre nosotros",
    "Nuestro equipo",
    "Nuestros servicios",
    "Quienes confían en nosotros",
    "Preguntas frecuentes",
    "Elevá tu nivel de inglés",
    "Cursos individuales y grupales",
    "Servicios de traducción",
    "Inglés corporativo",
    "Servicios de interpretación",
  ];
  var PLAIN_TITLES = ["Real English for the global world.", "Nuestro equipo"];
  // Textos de cada sección: alcanza con que empiecen así.
  var COPIES = [
    "Nuestra misión es facilitar",
    "Descubre más acerca",
    "Conocé más sobre nuestros cursos",
    "Somos un equipo de",
    "En Total English, te enseñamos a habla",
    "¡Nuestros alumnos nos recomiendan",
    "Comunicate con nosotros",
    "Todas las edades y niveles",
    "Traductores profesionales",
    "Cursos individuales y grupales online",
    "Intérpretes profesionales",
  ];
  var COPY_DELAY = "0.15s";

  var observer =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          function (entries) {
            entries.forEach(function (e) {
              if (e.isIntersecting) {
                e.target.setAttribute("data-te", "in");
                observer.unobserve(e.target);
              }
            });
          },
          { rootMargin: "0px 0px -8% 0px", threshold: 0.15 }
        )
      : null;

  function textOf(el) {
    return (el.textContent || "").replace(/\s+/g, " ").trim();
  }

  function setupText() {
    if (!observer) return;
    var boxes = document.querySelectorAll('[data-framer-component-type="RichTextContainer"]:not([data-te])');
    for (var i = 0; i < boxes.length; i++) {
      var el = boxes[i];
      if (el.closest("a")) continue; // menú y botones
      var t = textOf(el);
      // Los enlaces del menú repiten el texto de algunos títulos: un título tiene que ser
      // un encabezado real, salvo los que Framer armó como texto común.
      var isTitle =
        TITLES.indexOf(t) !== -1 &&
        (el.querySelector("h1, h2, h3") !== null || PLAIN_TITLES.indexOf(t) !== -1);
      var isCopy = !isTitle && COPIES.some(function (c) { return t.indexOf(c) === 0; });
      if (!isTitle && !isCopy) continue;
      if (isCopy) el.style.setProperty("--te-delay", COPY_DELAY);
      el.setAttribute("data-te", "out");
      observer.observe(el);
    }
  }

  // Cards: cada una se pega un poco más abajo que la anterior para que se vea la pila.
  // Si una card es más alta que la pantalla, se pega cuando se ve su borde de abajo.
  function setupCards() {
    var lists = document.querySelectorAll('[data-framer-name="Cards"], [data-framer-name="projects"]');
    var vh = window.innerHeight;
    for (var l = 0; l < lists.length; l++) {
      var cards = lists[l].querySelectorAll(':scope > [data-framer-name="Card"]');
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        if (window.innerWidth >= 1200) {
          card.removeAttribute("data-te-card");
          card.style.removeProperty("--te-top");
          continue;
        }
        var h = card.getBoundingClientRect().height;
        if (!h) continue;
        var top = Math.min(16 + i * 14, vh - h - 16);
        card.setAttribute("data-te-card", "");
        card.style.setProperty("--te-top", Math.round(top) + "px");
      }
    }
  }

  var pending = null;
  function refresh() {
    if (pending) return;
    pending = requestAnimationFrame(function () {
      pending = null;
      setupText();
      setupCards();
    });
  }

  function start() {
    refresh();
    new MutationObserver(refresh).observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", refresh);
    window.addEventListener("load", refresh);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
