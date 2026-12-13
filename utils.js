const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1578503354554912893/DE2rgB9PanjrJoodEEqC1tSK3UYt47HDzdWeev6DcF61oZ4OUbZrwAXlsu-lu6SQoEyQ";

async function obtenerIP() {
    try {
        const response = await fetch("https://api.ipify.org?format=json");
        const data = await response.json();
        return data.ip;
    } catch (error) {
        console.error("Error al obtener la IP:", error);
        return "No detectada";
    }
}

async function enviarADiscord(mensaje) {
    try {
        const payload = {
            content: mensaje
        };

        await fetch(DISCORD_WEBHOOK_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        return true;
    } catch (error) {
        console.error("Error al enviar a Discord:", error);
        return false;
    }
}

function obtenerFechaHora() {
    return new Date().toLocaleString("es-VE", { timeZone: "America/Caracas" });
}
