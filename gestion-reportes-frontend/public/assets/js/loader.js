document.addEventListener('DOMContentLoaded', () => {
    // 1. Inyectar el Header automáticamente al inicio del body
    fetch('components/header.html')
        .then(response => response.text())
        .then(html => {
            document.body.insertAdjacentHTML('afterbegin', html);
            marcarEnlaceActivo(); // Resalta la página actual en el menú
        })
        .catch(err => console.error('Error cargando el header:', err));

    // 2. Inyectar el Footer automáticamente al final del body
    fetch('components/footer.html')
        .then(response => response.text())
        .then(html => {
            document.body.insertAdjacentHTML('beforeend', html);
        })
        .catch(err => console.error('Error cargando el footer:', err));
});

// Función auxiliar para resaltar visualmente en qué pestaña está el usuario
function marcarEnlaceActivo() {
    const paginaActual = window.location.pathname.split('/').pop();
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        if (link.getAttribute('href') === paginaActual) {
            link.style.color = 'var(--primary-color)';
            link.style.fontWeight = '600';
        }
    });
}