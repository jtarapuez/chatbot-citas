// ========================================
// ARCHIVO PRINCIPAL DE JAVASCRIPT
// ========================================

// Polyfill para requestIdleCallback
if (!window.requestIdleCallback) {
    window.requestIdleCallback = function(callback, options) {
        const timeout = options && options.timeout ? options.timeout : 0;
        const start = Date.now();
        return setTimeout(function() {
            callback({
                didTimeout: false,
                timeRemaining: function() {
                    return Math.max(0, 50 - (Date.now() - start));
                }
            });
        }, 1);
    };
}

// ========================================
// OPTIMIZACIÓN DE IMÁGENES
// ========================================
// Función para optimizar la carga de imágenes
function optimizeImageLoading() {
    // Detectar soporte para WebP
    const supportsWebP = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 1;
        canvas.height = 1;
        return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    };

    // Función para cargar imágenes con fallback
    const loadImageWithFallback = (img, webpSrc, fallbackSrc) => {
        if (supportsWebP()) {
            img.src = webpSrc;
        } else {
            img.src = fallbackSrc;
        }
    };

    // Aplicar optimización a imágenes específicas
    document.addEventListener('DOMContentLoaded', () => {
        const images = document.querySelectorAll('img[data-webp]');
        images.forEach(img => {
            const webpSrc = img.getAttribute('data-webp');
            const fallbackSrc = img.src;
            loadImageWithFallback(img, webpSrc, fallbackSrc);
        });
    });
}

// Inicializar optimización de imágenes
optimizeImageLoading();

// Inicializar AOS cuando esté disponible - con retraso para no bloquear
document.addEventListener('DOMContentLoaded', function() {
    // Retrasar AOS para no bloquear el renderizado inicial
    setTimeout(() => {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 1000,
                easing: 'ease-out',
                once: true,
                offset: 50
            });
        }
    }, 100);
});

// Función para manejar las animaciones de slide-up
function handleSlideAnimations(entries, observer) {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('active');
            }, index * 200);
            observer.unobserve(entry.target);
        }
    });
}

// Observer para las animaciones slide-up
const slideObserver = new IntersectionObserver(handleSlideAnimations, {
    threshold: 0.1,
    rootMargin: '0px'
});

// Aplicar solo a los elementos con clase slide-up
document.addEventListener('DOMContentLoaded', () => {
    const slideElements = document.querySelectorAll('.slide-up');
    slideElements.forEach(el => slideObserver.observe(el));
});

// ========================================
// NAVEGACIÓN MÓVIL
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    // Obtener todos los enlaces del menú
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    // Obtener el botón del toggler y el div collapse
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    // Agregar evento click a cada enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Si el menú está abierto (tiene la clase show)
            if (navbarCollapse.classList.contains('show')) {
                // Simular click en el toggler para cerrarlo
                navbarToggler.click();
            }
        });
    });
});

// ========================================
// FUNCIONALIDAD DE LLAMADAS TELEFÓNICAS
// ========================================
function handlePhoneCall(number, service) {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
        // En móviles, redirigir directamente al enlace tel:
        window.location.href = `tel:${number}`;
        return false;
    } else {
        // En PC, mostrar el modal profesional
        const phoneCallModal = new bootstrap.Modal(document.getElementById('phoneCallModal'));
        document.getElementById('modalService').textContent = service;
        document.getElementById('modalPhoneNumber').textContent = number;
        phoneCallModal.show();

        // Funcionalidad para copiar el número
        document.getElementById('copyPhoneNumber').onclick = function() {
            navigator.clipboard.writeText(number).then(() => {
                // Cambiar el botón temporalmente para mostrar que se copió
                const btn = document.getElementById('copyPhoneNumber');
                const originalText = btn.textContent;
                btn.textContent = '¡Copiado!';
                btn.classList.remove('btn-primary');
                btn.classList.add('btn-success');
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.classList.remove('btn-success');
                    btn.classList.add('btn-primary');
                }, 2000);
            }).catch(err => {
                console.error('Error al copiar el número: ', err);
                alert('No se pudo copiar el número. Por favor, cópialo manualmente: ' + number);
            });
        };
        return false;
    }
}

// ========================================
// BOTÓN FLOTANTE "REGRESAR AL INICIO"
// ========================================
// Botón flotante para regresar al inicio
var backToTopBtn = document.getElementById('backToTop');

// Función para manejar la visibilidad del botón según el scroll
let scrollTimeout;
function handleScroll() {
    if (scrollTimeout) {
        clearTimeout(scrollTimeout);
    }
    
    scrollTimeout = setTimeout(() => {
        var scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
        
        if (backToTopBtn) {
            if (scrollPosition > 50) {
                backToTopBtn.style.display = 'flex';
            } else {
                backToTopBtn.style.display = 'none';
            }
        }
    }, 10);
}

// Función para el botón flotante "Regresar al inicio"
function scrollToTop() {
    console.log('Función scrollToTop ejecutada'); // Para debug
    // Función simple que siempre funciona
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
}

// Detectar scroll con múltiples métodos para máxima compatibilidad
window.addEventListener('scroll', handleScroll, false);
document.addEventListener('scroll', handleScroll, false);

// Fallback: verificar scroll cada 200ms para compatibilidad con file://
setInterval(function() {
    var scrollPos = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    if (scrollPos > 50 && backToTopBtn && backToTopBtn.style.display !== 'flex') {
        handleScroll();
    } else if (scrollPos <= 50 && backToTopBtn && backToTopBtn.style.display === 'flex') {
        handleScroll();
    }
}, 200);
