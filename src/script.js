// Defina a data de lançamento aqui (Ano, Mês [0-11], Dia, Hora, Minuto)
// Exemplo: 31 de Dezembro de 2026 às 23:59:59
const launchDate = new Date('2026-11-07T00:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = launchDate - now;

    if (distance < 0) {
        document.getElementById("countdown").innerHTML = "<p style='font-family: BicsFont; letter-spacing: 2px;'>Já estamos no ar.</p>";
        return;
    }

    // Cálculos de tempo
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Formatação para sempre ter dois dígitos (ex: 09 em vez de 9)
    document.getElementById("days").innerText = days.toString().padStart(2, '0');
    document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
}

// Atualiza o contador a cada 1 segundo
setInterval(updateCountdown, 1000);
updateCountdown(); // Chama uma vez para não ter atraso inicial