document.addEventListener('DOMContentLoaded', () => {
    const btnNuevo = document.getElementById('btnNuevo');
    const btnSalir = document.getElementById('btnSalir');
    const tablaCuerpo = document.querySelector('tbody');
    btnNuevo.addEventListener('click', () => {
        console.log("Iniciando creación de nueva Unidad Administrativa...");
        const nuevaFila = document.createElement('tr');
        nuevaFila.innerHTML = `
            <td><input type="text" placeholder="Código..."></td>
            <td><input type="text" placeholder="Descripción..."></td>
            <td><input type="text" placeholder="Ciudad..."></td>
        `;
        tablaCuerpo.insertBefore(nuevaFila, tablaCuerpo.firstChild);
    });
    const botonesRestantes = ['btnEditar', 'btnEliminar', 'btnSeleccionar'];
    botonesRestantes.forEach(id => {
        const btn = document.getElementById(id);
        if (btn) {
            btn.addEventListener('click', () => {
                alert(`Función de ${btn.innerText} activada.`);
            });
        }
    });

    btnSalir.addEventListener('click', () => {
        if (confirm('¿Está seguro de que desea cerrar esta ventana?')) {
            alert('Cerrando interfaz...');
        }
    });
});