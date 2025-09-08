// main.js - Funcionalidad JavaScript para TechSolutions Landing Page

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // NAVEGACIÓN MÓVIL
    // ========================================
    
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // Toggle del menú hamburguesa
    hamburger?.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Animar las líneas del hamburger
        const spans = hamburger.querySelectorAll('span');
        if (hamburger.classList.contains('active')) {
            spans[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
        } else {
            spans.forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        }
    });

    // Cerrar menú móvil al hacer clic en un enlace
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger?.classList.remove('active');
            navMenu?.classList.remove('active');
            
            // Resetear hamburger
            const spans = hamburger.querySelectorAll('span');
            spans.forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        });
    });

    // ========================================
    // NAVEGACIÓN SUAVE
    // ========================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // EFECTOS DEL HEADER AL HACER SCROLL
    // ========================================
    
    let lastScrollTop = 0;
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Cambiar apariencia del header según el scroll
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            header.style.backdropFilter = 'blur(20px)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
            header.style.backdropFilter = 'blur(10px)';
        }
        
        // Ocultar/mostrar header al hacer scroll (opcional)
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // ========================================
    // FORMULARIO DE CONTACTO
    // ========================================
    
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    // Validación en tiempo real
    const formInputs = contactForm?.querySelectorAll('input, select, textarea');
    
    formInputs?.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearValidation);
    });

    function validateField(e) {
        const field = e.target;
        const formGroup = field.closest('.form-group');
        
        // Limpiar clases previas
        formGroup.classList.remove('error', 'success');
        
        // Validar campo
        if (field.hasAttribute('required') && !field.value.trim()) {
            formGroup.classList.add('error');
            return false;
        }
        
        // Validación específica por tipo
        if (field.type === 'email' && field.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                formGroup.classList.add('error');
                return false;
            }
        }
        
        if (field.value.trim()) {
            formGroup.classList.add('success');
        }
        
        return true;
    }

    function clearValidation(e) {
        const formGroup = e.target.closest('.form-group');
        formGroup.classList.remove('error', 'success');
    }

    // Manejo del envío del formulario
    contactForm?.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Validar todos los campos
        let isValid = true;
        const requiredFields = this.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            const mockEvent = { target: field };
            if (!validateField(mockEvent)) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            showFeedback('Por favor, completa todos los campos correctamente.', 'error');
            return;
        }
        
        const submitBtn = this.querySelector('.btn-submit');
        
        // Mostrar estado de carga
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        try {
            // Simular envío del formulario (en producción, aquí iría la petición real)
            await simulateFormSubmission(new FormData(this));
            
            // Mostrar mensaje de éxito
            showFeedback('¡Mensaje enviado con éxito! Te contactaremos pronto.', 'success');
            
            // Limpiar formulario
            this.reset();
            
            // Limpiar clases de validación
            this.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('error', 'success');
            });
            
        } catch (error) {
            console.error('Error al enviar formulario:', error);
            showFeedback('Error al enviar el mensaje. Por favor, intenta de nuevo.', 'error');
        } finally {
            // Resetear estado del botón
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });

    // Simular envío de formulario
    function simulateFormSubmission(formData) {
        return new Promise((resolve, reject) => {
            // Simular tiempo de procesamiento
            setTimeout(() => {
                // Simular éxito en 90% de los casos
                if (Math.random() > 0.1) {
                    console.log('Datos del formulario:', Object.fromEntries(formData));
                    resolve('Formulario enviado exitosamente');
                } else {
                    reject(new Error('Error simulado de red'));
                }
            }, 2000);
        });
    }

    // Mostrar mensaje de feedback
    function showFeedback(message, type) {
        formFeedback.textContent = message;
        formFeedback.className = `form-feedback ${type} show`;
        
        // Auto-ocultar después de 5 segundos
        setTimeout(() => {
            formFeedback.classList.remove('show');
        }, 5000);
    }

    // ========================================
    // INTERSECTION OBSERVER PARA ANIMACIONES
    // ========================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Agregar animación específica según el elemento
                if (entry.target.classList.contains('service-card')) {
                    entry.target.style.animationDelay = Math.random() * 0.3 + 's';
                }
            }
        });
    }, observerOptions);

    // Observar elementos para animaciones
    const elementsToAnimate = document.querySelectorAll(
        '.service-card, .mission, .vision, .aside-card, .contact-item'
    );
    
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });

    // ========================================
    // CONTADOR ANIMADO PARA ESTADÍSTICAS
    // ========================================
    
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16); // 60fps
        
        const updateCounter = () => {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + '+';
            }
        };
        
        updateCounter();
    }

    // Observar estadísticas para animarlas
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const number = entry.target.querySelector('.number');
                if (number && !number.classList.contains('animated')) {
                    number.classList.add('animated');
                    const targetValue = parseInt(number.textContent);
                    animateCounter(number, targetValue);
                }
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat').forEach(stat => {
        statsObserver.observe(stat);
    });

    // ========================================
    // EFECTOS DE PARALAJE SUAVE
    // ========================================
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Aplicar paralaje a las tarjetas flotantes del hero
        const floatingCards = document.querySelectorAll('.floating-card');
        floatingCards.forEach((card, index) => {
            const speed = (index + 1) * 0.1;
            card.style.transform = `translateY(${rate * speed}px)`;
        });
    });

    // ========================================
    // LAZY LOADING PARA IMÁGENES (SI SE AGREGAN)
    // ========================================
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ========================================
    // TEMA OSCURO/CLARO (OPCIONAL)
    // ========================================
    
    function initThemeToggle() {
        const themeToggle = document.querySelector('.theme-toggle');
        if (!themeToggle) return;

        // Detectar preferencia del sistema
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const storedTheme = localStorage.getItem('theme');
        
        if (storedTheme) {
            document.documentElement.setAttribute('data-theme', storedTheme);
        } else if (prefersDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
        }

        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    initThemeToggle();

    // ========================================
    // OPTIMIZACIÓN DE RENDIMIENTO
    // ========================================
    
    // Throttle function para eventos de scroll
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Debounce function para resize
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // ========================================
    // MANEJO DE ERRORES GLOBALES
    // ========================================
    
    window.addEventListener('error', (e) => {
        console.error('Error global capturado:', e.error);
        // En producción, enviar error a servicio de logging
    });

    // ========================================
    // ANALYTICS Y SEGUIMIENTO (PLACEHOLDER)
    // ========================================
    
    function trackEvent(eventName, properties = {}) {
        // Placeholder para eventos de analytics
        console.log('Evento rastreado:', eventName, properties);
        
        // Ejemplo de integración con Google Analytics
        // if (typeof gtag !== 'undefined') {
        //     gtag('event', eventName, properties);
        // }
    }

    // Rastrear clics en botones importantes
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
        btn.addEventListener('click', (e) => {
            trackEvent('button_click', {
                button_text: e.target.textContent,
                button_position: e.target.closest('section')?.id || 'unknown'
            });
        });
    });

    // ========================================
    // ACCESIBILIDAD MEJORADA
    // ========================================
    
    // Navegación por teclado mejorada
    document.addEventListener('keydown', (e) => {
        // Escape para cerrar menú móvil
        if (e.key === 'Escape' && navMenu?.classList.contains('active')) {
            hamburger?.click();
        }
        
        // Enter en hamburger
        if (e.key === 'Enter' && e.target === hamburger) {
            hamburger.click();
        }
    });

    // Agregar roles ARIA dinámicamente
    hamburger?.setAttribute('aria-label', 'Abrir menú de navegación');
    hamburger?.setAttribute('aria-expanded', 'false');
    
    // Actualizar aria-expanded cuando cambie el menú
    const menuObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                const isOpen = navMenu.classList.contains('active');
                hamburger?.setAttribute('aria-expanded', isOpen.toString());
            }
        });
    });

    if (navMenu) {
        menuObserver.observe(navMenu, { attributes: true });
    }

    // ========================================
    // INICIALIZACIÓN COMPLETA
    // ========================================
    
    console.log('🚀 TechSolutions Landing Page cargada exitosamente');
    
    // Emitir evento personalizado cuando todo esté listo
    document.dispatchEvent(new CustomEvent('landingPageReady', {
        detail: {
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            viewport: {
                width: window.innerWidth,
                height: window.innerHeight
            }
        }
    }));
});

// ========================================
// FUNCIONES DE UTILIDAD GLOBALES
// ========================================

// Función para obtener datos del formulario
window.getFormData = function() {
    const form = document.getElementById('contactForm');
    if (!form) return null;
    
    return Object.fromEntries(new FormData(form));
};

// Función para validar email
window.validateEmail = function(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

// Función para scroll suave a elemento
window.scrollToElement = function(selector, offset = 0) {
    const element = document.querySelector(selector);
    if (!element) return;
    
    const headerHeight = document.querySelector('header').offsetHeight;
    const targetPosition = element.offsetTop - headerHeight - offset;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
};

// Función para mostrar notificación
window.showNotification = function(message, type = 'info', duration = 3000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos inline para la notificación
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 2rem',
        borderRadius: '10px',
        color: 'white',
        fontWeight: '500',
        zIndex: '9999',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease',
        backgroundColor: type === 'success' ? '#10b981' : 
                         type === 'error' ? '#ef4444' : '#3b82f6'
    });
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto-remover
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, duration);
};