document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // LÓGICA DEL MENÚ LATERAL (SIDEBAR)
    // ==========================================
    const btnMenuDashboard = document.getElementById('btn-menu-dashboard');
    const btnMenuGrafica = document.getElementById('btn-menu-grafica');
    
    const vistaDashboard = document.getElementById('vista-dashboard');
    const vistaGrafica = document.getElementById('vista-grafica');
    const tituloSeccion = document.getElementById('titulo-seccion');

    btnMenuDashboard.addEventListener('click', () => {
        // Mostrar Dashboard, ocultar gráfica
        vistaDashboard.style.display = 'block';
        vistaGrafica.style.display = 'none';
        
        // Cambiar clases visuales (color verde)
        btnMenuDashboard.classList.add('active');
        btnMenuGrafica.classList.remove('active');
        
        // Cambiar título
        tituloSeccion.textContent = 'Panel de Control de Reportes';
    });

    btnMenuGrafica.addEventListener('click', () => {
        // Mostrar Gráfica, ocultar Dashboard
        vistaDashboard.style.display = 'none';
        vistaGrafica.style.display = 'block';
        
        // Cambiar clases visuales
        btnMenuGrafica.classList.add('active');
        btnMenuDashboard.classList.remove('active');
        
        // Cambiar título
        tituloSeccion.textContent = 'Análisis Estadístico';
    });

    // ==========================================
    // LÓGICA DE DATOS Y GRÁFICA
    // ==========================================
    const kpiTotal = document.getElementById('kpi-total');
    const kpiPendientes = document.getElementById('kpi-pendientes');
    const kpiAtendidos = document.getElementById('kpi-atendidos');
    const tbody = document.getElementById('tabla-reportes-body');
    let graficaInstancia = null;

    const cargarDashboard = async () => {
        try {
            const response = await fetch('http://localhost:5050/api/reportes');
            const data = await response.json();

            if (response.ok && data.exito) {
                const reportes = data.data;

                // 1. Calcular Métricas
                kpiTotal.textContent = reportes.length;
                
                const pendientes = reportes.filter(r => r.estado === 'PENDIENTE').length;
                const atendidos = reportes.filter(r => r.estado === 'ATENDIDO').length;
                const enProceso = reportes.filter(r => r.estado === 'EN_PROCESO').length;
                
                kpiPendientes.textContent = pendientes;
                kpiAtendidos.textContent = atendidos;

                // 2. Renderizar la Gráfica
                renderizarGrafica(pendientes, atendidos, enProceso);

                // 3. Dibujar la Tabla
                tbody.innerHTML = ''; 

                if (reportes.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No hay reportes registrados aún.</td></tr>';
                    return;
                }

                reportes.forEach(reporte => {
                    const fecha = new Date(reporte.fechaCreacion).toLocaleDateString('es-ES', {
                        day: 'numeric', month: 'short', year: 'numeric'
                    });

                    let claseEstado = 'status-pendiente';
                    if (reporte.estado === 'ATENDIDO') claseEstado = 'status-atendido';
                    if (reporte.estado === 'EN_PROCESO') claseEstado = 'status-proceso';

                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${fecha}</td>
                        <td style="font-weight: 500;">${reporte.nombreSolicitante}</td>
                        <td><span style="background: #f1f5f9; padding: 4px 8px; border-radius: 4px; font-size: 12px; color: #475569;">${reporte.tipoUbicacion}</span></td>
                        <td>${reporte.nombreEspacio}</td>
                        <td><span class="status-badge ${claseEstado}">● ${reporte.estado.replace('_', ' ')}</span></td>
                        <td>
                            <button onclick="verDetalle(${reporte.id})" style="background:none; border:none; cursor:pointer; color:var(--text-muted); font-weight: 600;">
                                👁️ Ver
                            </button>
                        </td>
                    `;
                    tbody.appendChild(tr);
                });

            } else {
                tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: red;">Error al cargar los datos</td></tr>`;
            }
        } catch (error) {
            console.error('Error:', error);
            tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: red;">Error de conexión con el servidor (Puerto 5050)</td></tr>`;
        }
    };

    const renderizarGrafica = (pendientes, atendidos, enProceso) => {
        const ctx = document.getElementById('graficaEstados').getContext('2d');
        
        if (graficaInstancia) {
            graficaInstancia.destroy();
        }

        const total = pendientes + atendidos + enProceso;
        const dataValores = total === 0 ? [1] : [pendientes, atendidos, enProceso];
        const dataColores = total === 0 ? ['#e2e8f0'] : ['#f59e0b', '#10b981', '#3b82f6'];
        const dataEtiquetas = total === 0 ? ['Sin reportes'] : ['Pendientes', 'Atendidos', 'En Proceso'];

        graficaInstancia = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: dataEtiquetas,
                datasets: [{
                    data: dataValores,
                    backgroundColor: dataColores,
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '75%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { padding: 20, usePointStyle: true, font: { family: 'Inter', size: 13 } }
                    }
                }
            }
        });
    };

    cargarDashboard();
});

window.verDetalle = (id) => {
    window.location.href = `detalle-reporte.html?id=${id}`;
};