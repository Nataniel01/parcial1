document.addEventListener('DOMContentLoaded', () => {
    const btnEditar = document.getElementById('btnEditar8');
    const btnSalir = document.getElementById('btnSalir8');
    btnEditar.addEventListener('click', () => {
        console.log("Modo edición activado para el usuario.");
        alert("Ahora puede modificar los datos del administrador.");
        document.getElementById('nombreCompleto').focus();
    });

    btnSalir.addEventListener('click', () => {
        if (confirm("¿Desea cerrar la ventana de Seguridad?")) {
            console.log("Cerrando interfaz de seguridad...");
        }
    });
});
