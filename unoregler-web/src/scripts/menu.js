// Script unificado del menú móvil
function initializeMenu() {
    const menuToggle = document.querySelector('[data-menu-toggle]');
    const menu = document.querySelector('[data-menu]');
    const navbar = document.getElementById('navbar');

    if (menuToggle && menu) {
        // Evitar duplicar event listeners
        if (menuToggle.getAttribute('data-menu-initialized')) {

            return;
        }
        
        const handleMenuToggle = function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Toggle del menú
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            
            // Cambiar estado
            menuToggle.setAttribute('aria-expanded', String(!isExpanded));
            menu.classList.toggle('menu-open');
            menuToggle.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        };
        
        menuToggle.addEventListener('click', handleMenuToggle);
        menuToggle.setAttribute('data-menu-initialized', 'true');
        
        // Función para cerrar menú
        function closeMenu() {
            menu.classList.remove('menu-open');
            menuToggle.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('menu-open');
        }
        
        // Cerrar menú al hacer clic en enlaces
        const menuLinks = menu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // Placeholder links only show their tooltip
                if (link.hasAttribute('data-coming-soon')) {
                    e.preventDefault();
                    return;
                }
                closeMenu();
            });
        });
        
        // Cerrar menú con ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && menu.classList.contains('menu-open')) {
                closeMenu();
            }
        });
        
        // Cerrar menú al hacer clic fuera (con delay)
        document.addEventListener('click', function(e) {
            setTimeout(() => {
                if (!navbar.contains(e.target) && menu.classList.contains('menu-open')) {
                    closeMenu();
                }
            }, 10);
        });
        
        // Cerrar menú al redimensionar
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768 && menu.classList.contains('menu-open')) {
                closeMenu();
            }
        });
    }
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeMenu);
} else {
    initializeMenu();
}

// Ejecutar después de navegación de Astro
document.addEventListener('astro:page-load', initializeMenu);
document.addEventListener('astro:after-swap', initializeMenu);


document.addEventListener('DOMContentLoaded', function() {
    // Crear tabla de contenidos colapsable
    const tocElement = document.querySelector('.toc');
    
    if (tocElement) {
        // Crear header clickeable
        const tocHeader = document.createElement('div');
        tocHeader.className = 'toc-header';
        tocHeader.innerHTML = `
            <span>📋 Tabla de Contenidos</span>
            <span class="toc-toggle">▼</span>
        `;
        
        // Crear contenedor para el contenido
        const tocContent = document.createElement('div');
        tocContent.className = 'toc-content';
        
        // Mover el contenido existente al nuevo contenedor
        while (tocElement.firstChild) {
            tocContent.appendChild(tocElement.firstChild);
        }
        
        // Añadir header y contenido
        tocElement.appendChild(tocHeader);
        tocElement.appendChild(tocContent);
        
        // Añadir funcionalidad de toggle
        tocHeader.addEventListener('click', function() {
            const toggle = tocHeader.querySelector('.toc-toggle');
            const content = tocElement.querySelector('.toc-content');
            
            content.classList.toggle('collapsed');
            toggle.classList.toggle('collapsed');
        });
    }
});