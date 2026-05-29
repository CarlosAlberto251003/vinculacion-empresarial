document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formNuevoReporte');

    // 1. Declaramos las variables UNA sola vez al inicio
    const selectEdificio = document.getElementById('edificioId');
    const selectEspacios = document.getElementById('espacioId');
    const fechaInput = document.getElementById('fechaInspeccion');

    // Asignar la fecha de hoy por defecto
    const hoy = new Date().toISOString().split('T')[0];
    if (fechaInput) fechaInput.value = hoy;

    // 2. Cargar los edificios al iniciar la página
    const cargarEdificios = async () => {
        try {
            const response = await fetch('http://localhost:5050/api/grupos');
            const data = await response.json();

            if (response.ok && data.exito) {
                selectEdificio.innerHTML = '<option value="">Seleccione un edificio...</option>';
                data.data.forEach(edificio => {
                    const option = document.createElement('option');
                    option.value = edificio.id;
                    option.textContent = edificio.nombre;
                    selectEdificio.appendChild(option);
                });
            }
        } catch (error) {
            console.error('Error:', error);
            selectEdificio.innerHTML = '<option value="">Error al cargar edificios</option>';
        }
    };

    // 3. Cargar los espacios dependiendo del edificio seleccionado
    const cargarEspaciosPorEdificio = async (grupoId) => {
        try {
            selectEspacios.disabled = true;
            selectEspacios.innerHTML = '<option value="">Cargando espacios...</option>';

            const response = await fetch(`http://localhost:5050/api/espacios?grupoId=${grupoId}`);
            const data = await response.json();

            if (response.ok && data.exito) {
                selectEspacios.innerHTML = '<option value="">Seleccione el espacio...</option>';
                data.data.forEach(espacio => {
                    const option = document.createElement('option');
                    option.value = espacio.id;
                    option.textContent = espacio.piso ? `${espacio.nombre} (${espacio.piso})` : espacio.nombre;
                    selectEspacios.appendChild(option);
                });
                
                if(data.data.length > 0) {
                    selectEspacios.disabled = false;
                } else {
                    selectEspacios.innerHTML = '<option value="">No hay espacios en este edificio</option>';
                }
            }
        } catch (error) {
            console.error('Error:', error);
            selectEspacios.innerHTML = '<option value="">Error al cargar espacios</option>';
        }
    };

    // 4. Eventos (Cambio de edificio)
    if (selectEdificio) {
        selectEdificio.addEventListener('change', (e) => {
            const grupoId = e.target.value;
            if (grupoId) {
                cargarEspaciosPorEdificio(grupoId);
            } else {
                selectEspacios.innerHTML = '<option value="">Primero seleccione un edificio...</option>';
                selectEspacios.disabled = true;
            }
        });
    }

    // Llamamos a la función de edificios inmediatamente al cargar la página
    cargarEdificios();

    // 5. Enviar el formulario
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Identificamos cuál de los dos botones disparó el evento
            const botonPresionado = e.submitter.id;

            const nombreSolicitante = document.getElementById('nombreSolicitante').value;
            const fechaInspeccion = document.getElementById('fechaInspeccion').value;
            const espacioId = document.getElementById('espacioId').value;
            const observaciones = document.getElementById('observaciones').value;

            const evaluacion = {
                limpieza: parseInt(document.getElementById('limpieza').value),
                seguridad: parseInt(document.getElementById('seguridad').value),
                iluminacionFuncional: document.getElementById('iluminacion').checked,
                equipoOperativo: document.getElementById('equipoOperativo').checked
            };

            const payload = {
                nombreSolicitante,
                fechaInspeccion,
                espacioId: parseInt(espacioId),
                observaciones,
                evaluacion
            };

            try {
                const response = await fetch('http://localhost:5050/api/reportes', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                const data = await response.json();

                if (response.ok && data.exito) {
                    
                    // LÓGICA DE REDIRECCIÓN BASADA EN EL BOTÓN
                    if (botonPresionado === 'btnGuardarOtro') {
                        // Limpiamos el form y nos quedamos en la misma página
                        alert('¡Reporte guardado! Puedes capturar el siguiente.');
                        form.reset(); 
                        if (fechaInput) fechaInput.value = hoy; 
                        selectEspacios.innerHTML = '<option value="">Primero seleccione un edificio...</option>';
                        selectEspacios.disabled = true;
                    } else if (botonPresionado === 'btnEnviarRegresar') {
                        // Guardamos y mandamos al dashboard
                        alert('¡Reporte guardado exitosamente!');
                        window.location.href = 'dashboard.html'; 
                    }

                } else {
                    alert(`Error al crear el reporte: ${data.mensaje}`);
                }
            } catch (error) {
                console.error('Error de red:', error);
                alert('Error de conexión con el servidor.');
            }
        });
    }
});