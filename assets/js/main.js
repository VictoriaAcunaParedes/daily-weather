// TARJETA
const form = document.getElementById("weatherForm");
const cardsContainer = document.getElementById("cardsContainer");

const dateInput = document.getElementById("dateInput");
const tempInput = document.getElementById("tempInput");
const weatherInput = document.getElementById("weatherInput");

form.addEventListener("submit", function (e) {
    e.preventDefault(); 

    const date = dateInput.value;
    const temp = tempInput.value;
    const weather = weatherInput.value;

    
    createCard(date, temp, weather);

    // limpiar formulario
    form.reset();
});

function createCard(date, temp, weather) {
    let weatherClass = "";
    if(weather === "Soleado") {
        weatherClass = "weather-soleado";
    } else if (weather === "Nublado") {
        weatherClass = "weather-nublado";
    } else if (weather === "Lluvia") {
        weatherClass = "weather-lluvia";
    } else if (weather === "Tormenta") {
        weatherClass = "weather-tormenta";
    }


    const card = document.createElement("div");
    card.classList.add("col-md-4", "mb-4");

    card.innerHTML = `
    <div class="card card-weather ${weatherClass} shadow-sm h-100">
        <div class="card-body text-center">
            <h5 class="card-title fw-bold">${date}</h5>
            <p class="card-text mb-1">Temperatura: ${temp}°C</p>
            <p class="card-text">Clima: ${weather}</p>
        </div>
    </div>
    `;

    cardsContainer.appendChild(card);
}


const modalElement = document.getElementById("weatherModal");
const modal = new bootstrap.Modal(modalElement);

form.addEventListener("submit", function () {
    modal.hide();
});



