// Carrusel automático
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    const slideInterval = 5000; // 5 segundos

    // Función para mostrar un slide específico
    function showSlide(index) {
        // Remover clase active de todos los slides e indicadores
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));

        // Agregar clase active al slide e indicador actual
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        currentSlide = index;
    }

    // Función para el siguiente slide
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    // Auto-reproducción del carrusel
    let autoPlay = setInterval(nextSlide, slideInterval);

    // Click en los indicadores
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            // Reiniciar el auto-play
            clearInterval(autoPlay);
            autoPlay = setInterval(nextSlide, slideInterval);
        });
    });

    // Navegación suave para los enlaces del menú
    const navLinks = document.querySelectorAll('.nav-menu a');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    // Toggle menú móvil
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Solo hacer scroll suave si es un anchor link
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    // Remover clase active de todos los enlaces
                    navLinks.forEach(link => link.classList.remove('active'));
                    // Agregar clase active al enlace clickeado
                    this.classList.add('active');
                    
                    // Cerrar menú móvil si está abierto
                    mobileMenuToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                    
                    // Calcular la altura del header para el offset
                    const header = document.querySelector('.header');
                    const headerHeight = header.offsetHeight;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                    
                    // Scroll suave con offset
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Efecto de scroll en el encabezado
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    let scrollThreshold = 50;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Agregar/remover clase scrolled al header
        if (scrollTop > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Actualizar el enlace activo cuando se hace scroll
        let current = '';
        const sections = document.querySelectorAll('section, footer');
        const headerHeight = header.offsetHeight;
        
        // Verificar si estamos cerca del final de la página
        const isNearBottom = (window.innerHeight + scrollTop) >= document.documentElement.scrollHeight - 50;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            // Si estamos cerca del final y la sección es el footer, activarlo
            if (isNearBottom && section.tagName === 'FOOTER') {
                current = sectionId;
            }
            // De lo contrario, usar la lógica normal
            else if (scrollTop >= (sectionTop - headerHeight - 50) && 
                     scrollTop < (sectionTop + sectionHeight - headerHeight)) {
                current = sectionId;
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });

        lastScrollTop = scrollTop;
    });

    // Funcionalidad de tabs para servicios
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remover clase active de todos los botones y paneles
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));

            // Agregar clase active al botón clickeado
            button.classList.add('active');

            // Mostrar el panel correspondiente
            const targetTab = button.getAttribute('data-tab');
            const targetPanel = document.getElementById(targetTab);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

    // Funcionalidad de tarjetas expandibles de servicios
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        const header = card.querySelector('.service-card-header');
        const toggle = card.querySelector('.service-toggle');
        
        // Hacer que todo el header sea clickeable
        header.addEventListener('click', (e) => {
            e.preventDefault();
            toggleCard(card);
        });
        
        // También el botón específico
        if (toggle) {
            toggle.addEventListener('click', (e) => {
                e.stopPropagation(); // Evitar doble activación
                toggleCard(card);
            });
        }
    });

    function toggleCard(card) {
        const isExpanded = card.classList.contains('expanded');
        
        // Opcional: cerrar otras tarjetas (comentar si quieres múltiples abiertas)
        // serviceCards.forEach(c => {
        //     if (c !== card) {
        //         c.classList.remove('expanded');
        //     }
        // });
        
        // Toggle la tarjeta actual
        if (isExpanded) {
            card.classList.remove('expanded');
        } else {
            card.classList.add('expanded');
        }
    }
});
