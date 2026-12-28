/* ==========================================================================
   Pibardos Labs — Interacciones
   Sin dependencias. Todo con JavaScript vanilla.
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Año en el pie ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Cabecera con fondo al hacer scroll ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var updateHeader = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* ---------- Menú móvil ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav-principal');

  if (navToggle && nav) {
    var setMenu = function (open) {
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
    };

    navToggle.addEventListener('click', function () {
      setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        navToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.matchMedia('(min-width: 900px)').matches) setMenu(false);
    });
  }

  /* ---------- Enlace activo según la sección visible ---------- */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav__list a[href^="#"]')
  );
  var linkById = {};
  navLinks.forEach(function (link) {
    linkById[link.getAttribute('href').slice(1)] = link;
  });

  // Observamos todas las secciones de la página: si la sección visible no
  // tiene enlace en el menú (por ejemplo, Contacto), se desmarca el anterior.
  var spySections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));

  if ('IntersectionObserver' in window && spySections.length && navLinks.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var activeLink = linkById[entry.target.id] || null;
          navLinks.forEach(function (link) {
            var isActive = link === activeLink;
            link.classList.toggle('is-active', isActive);
            if (isActive) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
    );

    spySections.forEach(function (section) {
      spy.observe(section);
    });
  }

  /* ---------- Aparición de elementos al hacer scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  var showAll = function () {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  };

  if (!('IntersectionObserver' in window) || reduceMotion) {
    showAll();
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -7% 0px' }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });

    // Red de seguridad: si algo falla (p. ej. una sección nunca entra en el
    // observador por una altura extraña), lo mostramos pasados unos segundos.
    window.setTimeout(function () {
      revealEls.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('is-visible');
        }
      });
    }, 2500);
  }

  /* ---------- Copiar email ---------- */
  var copyButtons = Array.prototype.slice.call(document.querySelectorAll('[data-copy]'));

  copyButtons.forEach(function (button) {
    var labelEl = button.querySelector('.copy-btn__label');
    var timer = null;

    var fallbackCopy = function (text) {
      var textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      var ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (err) {
        ok = false;
      }
      document.body.removeChild(textarea);
      return ok;
    };

    var handleResult = function (text, ok) {
      if (labelEl) labelEl.textContent = ok ? '¡Copiado!' : 'Copia manualmente';
      button.classList.toggle('is-copied', ok);
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        if (labelEl) labelEl.textContent = 'Copiar';
        button.classList.remove('is-copied');
      }, 2000);

      // Último recurso: si el navegador bloquea ambas vías, dejamos el texto
      // seleccionado en un cuadro para que se pueda copiar a mano.
      if (!ok) {
        window.prompt('Copia el email manualmente:', text);
      }
    };

    button.addEventListener('click', function () {
      var text = button.getAttribute('data-copy') || '';

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () {
            handleResult(text, true);
          },
          function () {
            handleResult(text, fallbackCopy(text));
          }
        );
      } else {
        handleResult(text, fallbackCopy(text));
      }
    });
  });

  /* ---------- Formulario de contacto (mailto) ---------- */
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');

  if (form && status) {
    var contactEmail = form.getAttribute('data-email') || '';

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!form.reportValidity()) return;

      var data = new FormData(form);
      var nombre = String(data.get('nombre') || '').trim();
      var email = String(data.get('email') || '').trim();
      var tipo = String(data.get('tipo') || '').trim();
      var mensaje = String(data.get('mensaje') || '').trim();

      var subject = 'Solicitud de experimento: ' + tipo + ' — ' + nombre;
      var body =
        'Hola, pibardos:\n\n' +
        mensaje +
        '\n\n---\n' +
        'Nombre: ' + nombre + '\n' +
        'Email: ' + email + '\n' +
        'Tipo de experimento: ' + tipo + '\n\n' +
        'Enviado desde la web de Pibardos Labs (la empresa no empresa).';

      var mailto =
        'mailto:' +
        contactEmail +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body);

      status.textContent =
        'Abriendo tu app de correo con el mensaje listo… Si no se abre, escríbenos directamente a ' +
        contactEmail +
        '.';

      window.location.href = mailto;
    });
  }

  /* ---------- Easter egg en la consola ---------- */
  try {
    console.log(
      '%c👋 ¡Hola, curioso!',
      'font-family: system-ui, sans-serif; font-size: 18px; font-weight: 800; color: #c8f25a;'
    );
    console.log(
      '%cNo somos una empresa, pero nos gusta el código. Si tienes una idea rara, escríbenos: josemanuelluquegonzalez@gmail.com',
      'font-family: system-ui, sans-serif; font-size: 12px; color: #f3efe4;'
    );
  } catch (err) {
    /* Nada que hacer aquí. */
  }
})();
