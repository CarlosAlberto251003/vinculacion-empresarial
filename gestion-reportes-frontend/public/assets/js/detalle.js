document.addEventListener('DOMContentLoaded', async () => {
    // Leer el ID de la URL
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    if (!id) {
        alert('No se especificó un reporte para ver.');
        window.location.href = 'dashboard.html';
        return;
    }

    // Referencia al botón para poder usarlo en ambas secciones
    const btnAtender = document.getElementById('btn-atender');

    try {
        // ==========================================
        // 1. CARGAR DATOS DEL REPORTE
        // ==========================================
        const response = await fetch(`http://localhost:5050/api/reportes/${id}`);
        const data = await response.json();

        if (response.ok && data.exito) {
            const reporte = data.data;

            // Formatear la fecha
            const fecha = new Date(reporte.fechaCreacion).toLocaleDateString('es-ES', {
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute:'2-digit'
            });

            // Llenar información básica en el HTML
            document.getElementById('reporte-id').textContent = reporte.id;
            document.getElementById('reporte-fecha').textContent = fecha;
            document.getElementById('reporte-solicitante').textContent = reporte.nombreSolicitante;
            document.getElementById('reporte-ubicacion').textContent = `${reporte.nombreEdificio} - ${reporte.nombreEspacio} (${reporte.tipoUbicacion})`;
            
            // Configurar la etiqueta de Estado y el comportamiento del botón si ya está atendido
            const estadoBadge = document.getElementById('reporte-estado');
            estadoBadge.textContent = reporte.estado.replace('_', ' ');
            
            if (reporte.estado === 'ATENDIDO') {
                estadoBadge.className = 'badge badge-atendido';
                if (btnAtender) {
                    btnAtender.textContent = '✔ Reporte Atendido';
                    btnAtender.disabled = true;
                    btnAtender.style.backgroundColor = '#cbd5e1';
                    btnAtender.style.color = '#475569';
                    btnAtender.style.cursor = 'not-allowed';
                }
            }

            // Observaciones
            document.getElementById('reporte-observaciones').textContent = reporte.observaciones || 'Sin observaciones adicionales.';

            // Desempaquetar el JSON de la evaluación de forma segura
            let evaluacion = {};
            try {
                evaluacion = typeof reporte.evaluacion === 'string' ? JSON.parse(reporte.evaluacion) : reporte.evaluacion;
            } catch(e) { 
                console.error('Error parseando evaluación'); 
            }

            // Pintar las tarjetas de evaluación con iconos
            const evalContainer = document.getElementById('evaluacion-container');
            evalContainer.innerHTML = `
                <div class="eval-item">
                    <span>${evaluacion.limpieza >= 4 ? '✨' : (evaluacion.limpieza <= 2 ? '⚠️' : '🧹')}</span>
                    <strong>Limpieza: ${evaluacion.limpieza}/5</strong>
                </div>
                <div class="eval-item">
                    <span>${evaluacion.seguridad >= 4 ? '🛡️' : (evaluacion.seguridad <= 2 ? '🚨' : '🔒')}</span>
                    <strong>Seguridad: ${evaluacion.seguridad}/5</strong>
                </div>
                <div class="eval-item">
                    <span>${evaluacion.iluminacionFuncional ? '💡' : '🌑'}</span>
                    <strong>Luz: ${evaluacion.iluminacionFuncional ? 'Funcional' : 'Falla'}</strong>
                </div>
                <div class="eval-item">
                    <span>${evaluacion.equipoOperativo ? '✅' : '❌'}</span>
                    <strong>Equipo: ${evaluacion.equipoOperativo ? 'Operativo' : 'Averiado'}</strong>
                </div>
            `;

        } else {
            alert('Reporte no encontrado');
            window.location.href = 'dashboard.html';
            return;
        }
    } catch (error) {
        console.error('Error de conexión:', error);
        alert('Error al conectar con el servidor.');
        return;
    }

    // ==========================================
    // 2. LÓGICA DEL BOTÓN "MARCAR COMO ATENDIDO"
    // ==========================================
    if (btnAtender) {
        btnAtender.addEventListener('click', async () => {
            // Pedimos confirmación al usuario
            const confirmar = confirm('¿Estás seguro de marcar este reporte como ATENDIDO? Esta acción actualizará los indicadores del Dashboard.');
            
            if (!confirmar) return;

            // Cambiamos el texto del botón mientras carga
            btnAtender.textContent = 'Actualizando...';
            btnAtender.disabled = true;

            try {
                const response = await fetch(`http://localhost:5050/api/reportes/${id}/estado`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ estado: 'ATENDIDO' })
                });

                const data = await response.json();

                if (response.ok && data.exito) {
                    alert('¡Reporte actualizado con éxito!');
                    
                    // Actualizamos la etiqueta visualmente
                    const estadoBadge = document.getElementById('reporte-estado');
                    estadoBadge.textContent = 'ATENDIDO';
                    estadoBadge.className = 'badge badge-atendido';
                    
                    // MEJORA UX: En lugar de desaparecerlo, lo deshabilitamos
                    btnAtender.textContent = '✔ Reporte Atendido';
                    btnAtender.disabled = true;
                    btnAtender.style.backgroundColor = '#cbd5e1'; // Color gris claro
                    btnAtender.style.color = '#475569';
                    btnAtender.style.cursor = 'not-allowed';

                    // MEJORA UX: Scroll automático suave hacia arriba
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });

                } else {
                    alert(`Error: ${data.mensaje}`);
                    btnAtender.textContent = 'Marcar como Atendido';
                    btnAtender.disabled = false;
                }
            } catch (error) {
                console.error('Error de red:', error);
                alert('Error al conectar con el servidor.');
                btnAtender.textContent = 'Marcar como Atendido';
                btnAtender.disabled = false;
            }
        });
    }
});