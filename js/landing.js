/* ==========================================================================
   CALDÉN ELEVACIONES · Landing de campaña (Google Ads)
   Archivo: js/landing.js
   Funciones:
   - Envío del formulario corto a Google Sheets (Apps Script) con fallback
   - Captura de atribución de campaña (gclid / wbraid / gbraid / UTM)
   - Conversiones para Google Ads y eventos para GTM / GA4
   - UX: video, animaciones al scroll, barra fija mobile
   ========================================================================== */
(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       1. CONFIGURACIÓN  ←  EDITAR SOLO ESTO
       ---------------------------------------------------------------------- */
    var CALDEN_CONFIG = {
        // Número de WhatsApp en formato internacional, sin + ni espacios.
        whatsapp: '5491128064699',
        // Teléfono para enlaces tel:
        phone: '+541128064699',

        // Endpoint del formulario (el mismo que usa el sitio institucional).
        formEndpoint: 'https://script.google.com/macros/s/AKfycbx_LOWf6OLuThESPZObGNSF4MfKXKtY6KvfKjXM8bEHJo8KslHCWTTKbog373PifqSVYw/exec',
        // Alternativa por email si el endpoint falla (FormSubmit).
        formFallback: 'https://formsubmit.co/ajax/info@caldenelevaciones.com',

        // ---- Google Ads ----
        // Completar con los datos de la cuenta de Ads. Si quedan vacíos, no se
        // carga ningún script de medición (la página no pierde velocidad).
        googleAds: {
            conversionId: 'AW-18511631805',        // Etiqueta de Google de la cuenta
            leadLabel: 'HnFMCPbvpsMdEL2rhPtE',     // Conversión "Lead landing - Presupuesto WhatsApp"
            whatsappLabel: '',     // Etiqueta de conversión "Clic en WhatsApp"
            phoneLabel: '',        // Etiqueta de conversión "Clic en teléfono"
            leadValue: 0,          // Valor opcional por lead (ARS)
            sendPhone: false       // Poner en true para medir clics de llamada
        },
        // Opcional: contenedor de Google Tag Manager (ej.: 'GTM-XXXXXX').
        gtmId: ''
    };

    /* ---------------------------------------------------------------------- */

    var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
    var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
    var root = document.documentElement;

    function safeStorage(get, set) {
        try {
            if (get) return window.sessionStorage.getItem(get);
            if (set) window.sessionStorage.setItem(set[0], set[1]);
        } catch (e) { /* modo privado / cookies bloqueadas */ }
        return null;
    }

    /* ----------------------------------------------------------------------
       2. MEDICIÓN / CONVERSIONES
       ---------------------------------------------------------------------- */
    window.dataLayer = window.dataLayer || [];

    function track(eventName, params) {
        var payload = Object.assign({ event: eventName }, params || {});
        window.dataLayer.push(payload);
        if (typeof window.gtag === 'function') {
            window.gtag('event', eventName, params || {});
        }
    }

    function adsConversion(kind) {
        var ads = CALDEN_CONFIG.googleAds;
        if (!ads.conversionId) return;
        var labels = { lead: ads.leadLabel, whatsapp: ads.whatsappLabel, phone: ads.phoneLabel };
        var label = labels[kind];
        if (!label) return;
        if (typeof window.gtag !== 'function') return;
        var params = { send_to: ads.conversionId + '/' + label, event_category: 'lead', transport_type: 'beacon' };
        if (kind === 'lead' && Number(ads.leadValue) > 0) {
            params.value = Number(ads.leadValue);
            params.currency = 'ARS';
        }
        window.gtag('event', 'conversion', params);
    }

    function loadTagging() {
        var ads = CALDEN_CONFIG.googleAds;
        var tagId = ads.conversionId || CALDEN_CONFIG.gtmId;
        if (!tagId) return;

        if (CALDEN_CONFIG.gtmId) {
            window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
            var gtm = document.createElement('script');
            gtm.async = true;
            gtm.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(CALDEN_CONFIG.gtmId);
            document.head.appendChild(gtm);
            return;
        }

        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag('js', new Date());
        window.gtag('config', ads.conversionId, { anonymize_ip: true });

        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ads.conversionId);
        document.head.appendChild(s);
    }

    /* ----------------------------------------------------------------------
       3. ATRIBUCIÓN DE CAMPAÑA (gclid / UTM)
       ---------------------------------------------------------------------- */
    var ATTR_KEYS = ['gclid', 'wbraid', 'gbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
    var attribution = {};

    function captureAttribution() {
        var stored = {};
        try { stored = JSON.parse(safeStorage('calden_landing_attr') || '{}') || {}; } catch (e) { stored = {}; }

        var params = new URLSearchParams(window.location.search);
        var changed = false;
        ATTR_KEYS.forEach(function (key) {
            var value = params.get(key);
            if (value) { stored[key] = value.slice(0, 300); changed = true; }
        });
        stored.referrer = document.referrer ? document.referrer.slice(0, 300) : '';
        stored.page = window.location.href.split('?')[0];

        if (changed) safeStorage(null, ['calden_landing_attr', JSON.stringify(stored)]);

        attribution = stored;
        ATTR_KEYS.forEach(function (key) {
            var input = document.getElementById(key);
            if (input) input.value = stored[key] || '';
        });
        var pageInput = document.getElementById('pageRef');
        if (pageInput) pageInput.value = stored.page || window.location.href;
        var refInput = document.getElementById('referrerRef');
        if (refInput) refInput.value = stored.referrer || '';
    }

    /* ----------------------------------------------------------------------
       4. HEADER + REVEALS + BARRA FIJA
       ---------------------------------------------------------------------- */
    function initHeader() {
        var head = $('.site-head');
        if (!head) return;
        var onScroll = function () {
            head.classList.toggle('is-stuck', window.scrollY > 8);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    function initReveals() {
        var items = $$('.reveal');
        if (!items.length) return;

        if (!('IntersectionObserver' in window)) {
            items.forEach(function (el) { el.classList.add('in'); });
            return;
        }

        items.forEach(function (el) {
            var delay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10);
            if (delay) el.style.transitionDelay = delay + 'ms';
        });

        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -6% 0px', threshold: 0.12 });

        items.forEach(function (el) { io.observe(el); });
    }

    function initStickyCta() {
        var bar = $('#stickyCta');
        var formSection = $('#presupuesto');
        if (!bar) return;

        function setVisible(visible) {
            bar.classList.toggle('is-visible', visible);
            document.body.classList.toggle('has-sticky', visible);
        }

        if (!('IntersectionObserver' in window) || !formSection) {
            window.addEventListener('scroll', function () {
                setVisible(window.scrollY > 600);
            }, { passive: true });
            return;
        }

        var formVisible = false;
        var io = new IntersectionObserver(function (entries) {
            formVisible = entries[0].isIntersecting;
            update();
        }, { threshold: 0.15 });
        io.observe(formSection);

        function update() {
            setVisible(window.scrollY > 480 && !formVisible);
        }
        update();
        window.addEventListener('scroll', update, { passive: true });
    }

    function initYear() {
        var y = $('#year');
        if (y) y.textContent = new Date().getFullYear();
    }

    /* ----------------------------------------------------------------------
       5. VIDEO DE FONDO DEL HERO (autoplay en loop al ingresar)
       ---------------------------------------------------------------------- */
    function initVideo() {
        var hero = $('.hero');
        var video = $('#heroVideo');
        if (!hero || !video) return;

        var toggleBtn = $('#videoToggle');
        var muteBtn = $('#videoMute');
        var userPaused = false;   // el usuario lo pausó a mano
        var startTracked = false;

        hero.classList.add('is-paused', 'is-muted');
        video.muted = true;       // obligatorio para que el navegador permita autoplay
        video.loop = true;
        video.preload = 'auto';
        video.setAttribute('muted', '');
        video.setAttribute('playsinline', '');
        if (muteBtn) muteBtn.setAttribute('aria-pressed', 'true');

        function syncState() {
            var paused = video.paused;
            hero.classList.toggle('is-paused', paused);
            hero.classList.toggle('is-playing', !paused);
            if (toggleBtn) {
                toggleBtn.setAttribute('aria-label', paused ? 'Reproducir el video de fondo' : 'Pausar el video de fondo');
            }
        }

        function tryPlay() {
            if (userPaused) return;
            var promise = video.play();
            if (promise && typeof promise.catch === 'function') {
                promise.catch(function () {
                    // Autoplay bloqueado por el navegador: se reintenta en el
                    // primer gesto del usuario y cuando el video tiene datos.
                    syncState();
                });
            }
        }

        function trackStart() {
            if (startTracked) return;
            startTracked = true;
            track('video_play', { autoplay: true });
        }

        video.addEventListener('play', function () { syncState(); trackStart(); });
        video.addEventListener('pause', syncState);

        // 1) Intento inmediato: no espera al evento load.
        tryPlay();

        // 2) Reintentos cuando el video ya tiene datos suficientes.
        video.addEventListener('loadeddata', tryPlay);
        video.addEventListener('canplay', tryPlay);
        video.addEventListener('canplaythrough', tryPlay);

        // 3) Si el navegador bloqueó el autoplay (ahorro de energía, política de
        //    datos), arranca con el primer gesto del usuario.
        ['pointerdown', 'touchstart', 'keydown', 'scroll'].forEach(function (evt) {
            document.addEventListener(evt, function () {
                if (video.paused && !userPaused) tryPlay();
            }, { passive: true });
        });

        // 4) Al volver a la pestaña, retoma si no lo pausó el usuario.
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                if (!video.paused) video.pause();
            } else if (video.paused && !userPaused) {
                tryPlay();
            }
        });

        // 5) Pausa al salir de la primera pantalla y retoma al volver.
        if ('IntersectionObserver' in window) {
            var io = new IntersectionObserver(function (entries) {
                if (entries[0].isIntersecting) {
                    if (video.paused && !userPaused) tryPlay();
                } else if (!video.paused) {
                    video.pause();
                }
            }, { threshold: 0 });
            io.observe(hero);
        }

        if (toggleBtn) {
            toggleBtn.addEventListener('click', function () {
                if (video.paused) {
                    userPaused = false;
                    tryPlay();
                } else {
                    userPaused = true;
                    video.pause();
                }
            });
        }

        if (muteBtn) {
            muteBtn.addEventListener('click', function () {
                video.muted = !video.muted;
                hero.classList.toggle('is-muted', video.muted);
                muteBtn.setAttribute('aria-pressed', String(video.muted));
                muteBtn.setAttribute('aria-label', video.muted ? 'Activar el sonido del video' : 'Silenciar el video');
                if (!video.muted && video.paused && !userPaused) tryPlay();
            });
        }

        syncState();
    }

    /* ----------------------------------------------------------------------
       5.b CARRUSEL CONTINUO DE RESEÑAS DE GOOGLE
       ---------------------------------------------------------------------- */
    function initReviews() {
        var marquee = $('#revMarquee');
        var track = $('#revTrack');
        if (!marquee || !track) return;

        // Si la copia para el loop no está en el HTML, la generamos acá.
        var count = track.children.length;
        if (count && count < 10) {
            Array.prototype.slice.call(track.children).forEach(function (node) {
                var clone = node.cloneNode(true);
                clone.setAttribute('aria-hidden', 'true');
                track.appendChild(clone);
            });
        }

        var btn = $('#revPause');
        if (!btn) return;

        btn.addEventListener('click', function () {
            var paused = marquee.classList.toggle('is-paused');
            btn.setAttribute('aria-pressed', String(paused));
            var label = btn.querySelector('span');
            if (label) label.textContent = paused ? 'Reanudar' : 'Pausar';
            btn.setAttribute('aria-label', paused ? 'Reanudar el carrusel de reseñas' : 'Pausar el carrusel de reseñas');
        });
    }

    /* ----------------------------------------------------------------------
       6. FORMULARIO
       ---------------------------------------------------------------------- */
    function initForm() {
        var form = $('#leadForm');
        if (!form) return;

        var card = form.closest('.form-card');
        var success = $('#formSuccess');
        var messageBox = $('#formMessage');
        var started = false;
        var sent = false;

        // Primer contacto con el formulario (micro conversión).
        form.addEventListener('focusin', function () {
            if (started) return;
            started = true;
            track('form_start', { form: 'landing_presupuesto' });
        }, { once: true });

        function fieldOf(input) { return input.closest('.field'); }

        function showError(input, message) {
            var wrap = fieldOf(input);
            if (!wrap) return;
            wrap.classList.add('is-invalid');
            var error = wrap.querySelector('.field-error');
            if (error) {
                if (message) error.textContent = message;
                error.hidden = false;
            }
            input.setAttribute('aria-invalid', 'true');
        }

        function clearError(input) {
            var wrap = fieldOf(input);
            if (!wrap) return;
            wrap.classList.remove('is-invalid');
            var error = wrap.querySelector('.field-error');
            if (error) error.hidden = true;
            input.removeAttribute('aria-invalid');
        }

        function validate() {
            var invalid = null;
            var name = $('#name');
            var phone = $('#phone');
            var material = $('#material');
            var floors = $('#floors');
            var location = $('#location');

            $$('.field.is-invalid', form).forEach(function (f) {
                var i = f.querySelector('input, select, textarea');
                if (i) clearError(i);
            });

            if (!name.value.trim() || name.value.trim().length < 2) {
                showError(name, 'Contanos tu nombre.'); invalid = invalid || name;
            }
            var digits = phone.value.replace(/\D/g, '');
            if (digits.length < 8) {
                showError(phone, 'Ingresá un WhatsApp válido (con área).'); invalid = invalid || phone;
            }
            if (!material.value) {
                showError(material, 'Elegí qué necesitás subir.'); invalid = invalid || material;
            }
            if (!floors.value) {
                showError(floors, 'Elegí la cantidad de pisos.'); invalid = invalid || floors;
            }
            if (!location.value.trim()) {
                showError(location, 'Indicá tu barrio o localidad.'); invalid = invalid || location;
            }

            if (invalid) {
                invalid.focus({ preventScroll: false });
                return false;
            }
            return true;
        }

        // Limpiar el error al corregir.
        form.addEventListener('input', function (e) {
            if (e.target.matches('input, select, textarea')) {
                if (fieldOf(e.target) && fieldOf(e.target).classList.contains('is-invalid')) {
                    clearError(e.target);
                }
            }
        });
        form.addEventListener('change', function (e) {
            if (e.target.matches('select') && fieldOf(e.target)) clearError(e.target);
        });

        function collect() {
            var materialSelect = $('#material');
            var floorsSelect = $('#floors');
            var materialLabel = materialSelect.options[materialSelect.selectedIndex]
                ? materialSelect.options[materialSelect.selectedIndex].text : materialSelect.value;
            var floorsLabel = floorsSelect.options[floorsSelect.selectedIndex]
                ? floorsSelect.options[floorsSelect.selectedIndex].text : floorsSelect.value;

            return {
                // Campos compatibles con la planilla existente
                name: $('#name').value.trim(),
                phone: $('#phone').value.trim(),
                email: '',
                projectType: 'campaña-ads',
                material: materialSelect.value,
                material_label: materialLabel,
                floors: floorsSelect.value,
                floors_label: floorsLabel,
                weight: '',
                location: $('#location').value.trim(),
                message: $('#message').value.trim(),
                timestamp: new Date().toISOString(),
                // Contexto de la landing
                landing: 'elevaciones-caba',
                landing_variant: 'presupuesto-4-campos',
                gclid: attribution.gclid || '',
                wbraid: attribution.wbraid || '',
                gbraid: attribution.gbraid || '',
                utm_source: attribution.utm_source || '',
                utm_medium: attribution.utm_medium || '',
                utm_campaign: attribution.utm_campaign || '',
                utm_term: attribution.utm_term || '',
                utm_content: attribution.utm_content || '',
                page: attribution.page || window.location.href,
                referrer: attribution.referrer || document.referrer || ''
            };
        }

        function fetchWithTimeout(url, options, ms) {
            var controller = new AbortController();
            var timer = setTimeout(function () { controller.abort(); }, ms || 12000);
            return fetch(url, Object.assign({ signal: controller.signal }, options))
                .finally(function () { clearTimeout(timer); });
        }

        function postJSON(url, payload) {
            return fetchWithTimeout(url, {
                method: 'POST',
                mode: 'cors',
                cache: 'no-store',
                keepalive: true,
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(payload)
            });
        }

        async function send(data) {
            // 1) Directo al Apps Script (sin preflight: text/plain)
            try {
                var res = await postJSON(CALDEN_CONFIG.formEndpoint, data);
                if (res.ok) {
                    var text = '';
                    try { text = await res.text(); } catch (e) { text = ''; }
                    // Si el script responde success:false, seguimos con el fallback.
                    if (!/"success"\s*:\s*false/.test(text)) {
                        return { ok: true, via: 'apps-script' };
                    }
                }
            } catch (err) { /* sigue con el proxy */ }

            // 2) Vía proxy CORS (mismo criterio que el sitio institucional)
            try {
                var viaProxy = 'https://corsproxy.io/?' + encodeURIComponent(CALDEN_CONFIG.formEndpoint);
                var res2 = await postJSON(viaProxy, data);
                if (res2.ok) return { ok: true, via: 'apps-script-proxy' };
            } catch (err) { /* sigue con FormSubmit */ }

            // 3) FormSubmit por email
            try {
                var body = new FormData();
                body.append('_subject', 'Nueva consulta desde landing de campaña · Caldén Elevaciones');
                body.append('_template', 'table');
                body.append('nombre', data.name);
                body.append('telefono', data.phone);
                body.append('que_necesita_subir', data.material_label);
                body.append('pisos', data.floors_label);
                body.append('zona', data.location);
                body.append('detalle', data.message);
                body.append('origen', 'landing-elevaciones-caba');
                body.append('gclid', data.gclid);
                body.append('utm', [data.utm_source, data.utm_medium, data.utm_campaign, data.utm_term, data.utm_content].filter(Boolean).join(' | '));
                body.append('pagina', data.page);
                body.append('fecha', data.timestamp);
                var res3 = await fetchWithTimeout(CALDEN_CONFIG.formFallback, {
                    method: 'POST',
                    body: body,
                    headers: { Accept: 'application/json' }
                }, 12000);
                if (res3.ok) return { ok: true, via: 'formsubmit' };
            } catch (err) { /* sin suerte */ }

            return { ok: false };
        }

        function showMessage(text, isError) {
            if (!messageBox) return;
            messageBox.textContent = text;
            messageBox.classList.toggle('is-error', !!isError);
        }

        // Arma el mensaje de WhatsApp con todos los datos del formulario.
        function buildWhatsAppUrl(data) {
            var lines = [
                'Hola Caldén, quiero un presupuesto.',
                '',
                '• Nombre: ' + data.name,
                '• WhatsApp: ' + data.phone,
                '• Necesito subir: ' + data.material_label,
                '• Pisos: ' + data.floors_label,
                '• Zona: ' + data.location
            ];
            if (data.message) lines.push('• Detalle: ' + data.message);
            lines.push('', 'Vengo desde la web.');
            return 'https://wa.me/' + CALDEN_CONFIG.whatsapp + '?text=' + encodeURIComponent(lines.join('\n'));
        }

        // Abre WhatsApp dentro del gesto del usuario (así el navegador no lo bloquea).
        function openWhatsApp(url) {
            var link = document.createElement('a');
            link.href = url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            window.setTimeout(function () {
                if (link.parentNode) link.parentNode.removeChild(link);
            }, 1500);
        }

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (sent) return;

            // Honeypot: si lo completan, es un bot.
            var trap = $('#empresa');
            if (trap && trap.value) return;

            if (!validate()) {
                showMessage('Revisá los campos marcados.', true);
                track('form_error', { reason: 'validation' });
                return;
            }

            showMessage('');
            var data = collect();
            var waUrl = buildWhatsAppUrl(data);

            // 1) Dispara el registro en la planilla antes de salir a WhatsApp
            //    (el request queda en vuelo aunque el navegador cambie de app).
            var sheetRequest = send(data);

            // 2) WhatsApp: es donde se cierra la venta.
            openWhatsApp(waUrl);

            // 3) Éxito inmediato en pantalla (no espera a la planilla).
            sent = true;
            if (card) card.classList.add('is-sent');
            form.hidden = true;
            var fallback = $('#waFallback');
            if (fallback) fallback.href = waUrl;
            if (success) {
                success.hidden = false;
                success.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }

            track('generate_lead', {
                form: 'landing_presupuesto',
                lead_source: 'landing-elevaciones-caba',
                channel: 'whatsapp',
                pisos: data.floors_label,
                material: data.material
            });
            adsConversion('lead');
            track('whatsapp_redirect', { from: 'formulario' });

            // 4) Cierre del registro en la planilla (sin bloquear nada).
            sheetRequest.then(function (result) {
                if (!result.ok) track('form_error', { reason: 'background_sheet' });
            }).catch(function () {
                track('form_error', { reason: 'background_sheet' });
            });
        });
    }

    /* ----------------------------------------------------------------------
       7. CLICS MEDIBLES (WhatsApp / teléfono / CTA)
       ---------------------------------------------------------------------- */
    function initClickTracking() {
        document.addEventListener('click', function (e) {
            var el = e.target.closest ? e.target.closest('[data-track]') : null;
            if (!el) return;
            var kind = el.getAttribute('data-track');

            if (kind === 'whatsapp') {
                track('whatsapp_click', { location: el.classList.contains('sticky-cta') ? 'sticky' : 'inline' });
                adsConversion('whatsapp');
            } else if (kind === 'phone') {
                track('phone_click', {});
                adsConversion('phone');
            } else if (kind === 'cta_form') {
                track('cta_form_click', { target: 'presupuesto' });
            } else if (kind === 'google_reviews') {
                track('google_reviews_click', {});
            }
        }, { capture: true });
    }

    /* ----------------------------------------------------------------------
       8. ARRANQUE
       ---------------------------------------------------------------------- */
    function boot() {
        loadTagging();
        captureAttribution();
        initHeader();
        initReveals();
        initStickyCta();
        initYear();
        initVideo();
        initReviews();
        initForm();
        initClickTracking();

        // Exponer utilidades para pruebas manuales desde la consola.
        window.CaldenLanding = {
            track: track,
            config: CALDEN_CONFIG,
            getAttribution: function () { return attribution; }
        };
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
