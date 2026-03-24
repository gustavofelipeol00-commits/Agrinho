/* 🌱 PLANTAÇÃO */
function plantacaoDaEpoca() {
    const mes = new Date().getMonth() + 1;

    if (mes >= 9 && mes <= 12) return "🌱 Soja";
    if (mes >= 1 && mes <= 3) return "🌽 Milho";
    if (mes >= 4 && mes <= 6) return "🌾 Trigo";
    return "🌿 Pastagem";
}

document.getElementById("plantacao").innerText = plantacaoDaEpoca();

/* ☁️ CLIMA */
fetch("https://api.openweathermap.org/data/2.5/weather?q=Iporã,BR&appid=ec6f0c9e86d61048d328eb43dfc4f8df&units=metric&lang=pt_br")
.then(res => {
    if (!res.ok) {
        throw new Error("Erro na API: " + res.status);
    }
    return res.json();
})
.then(data => {
    console.log(data); // 👈 vê se chegou aqui

    const temp = Math.round(data.main.temp);
    const umidade = data.main.humidity;
    const clima = data.weather[0].main;

    let icon = "☀️";

    if (clima.includes("Cloud")) icon = "☁️";
    if (clima.includes("Rain")) icon = "🌧️";
    if (clima.includes("Thunder")) icon = "⛈️";
    if (clima.includes("Drizzle")) icon = "🌦️";

    document.getElementById("clima").innerHTML =
        `${icon} ${temp}°C`;

    document.getElementById("umidade").innerText =
        `💧 ${umidade}%`;
})



// animaçao//

function criarLinhaVento() {
    const container = document.querySelector(".vento-container");

    const linha = document.createElement("div");
    linha.classList.add("vento-linha");

    // posição aleatória no céu
    const top = Math.random() * 80; // altura
    const left = 70 + Math.random() * 20; // mais pro lado direito

    linha.style.top = top + "%";
    linha.style.left = left + "%";

    // movimento aleatório
    const moveX = -40 - Math.random() * 40;
    const moveY = -5 - Math.random() * 10;

    linha.animate([
        { transform: "translate(0,0)", opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { transform: `translate(${moveX}px, ${moveY}px)`, opacity: 0 }
    ], {
        duration: 2000 + Math.random() * 2000,
        easing: "ease-out"
    });

    container.appendChild(linha);

    // remove depois
    setTimeout(() => {
        linha.remove();
    }, 3000);
}

// cria várias linhas ao longo do tempo
setInterval(criarLinhaVento, 2000);