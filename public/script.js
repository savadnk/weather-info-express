let form = document.getElementById('weatherForm');
let cityInput = document.getElementById('cityInput');
let result = document.getElementById('result');
let errorDiv = document.getElementById('error');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let city = cityInput.value.trim();

    
    result.classList.add('d-none');
    errorDiv.classList.add('d-none');

    try {
        let response = await fetch(`http://localhost:4000/weather?city=${city}`);
        let data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Unknown error');
        }

        document.getElementById('cityName').textContent = data.city;
        document.getElementById('temperature').textContent = data.temperature;
        document.getElementById('humidity').textContent = data.humidity;
        document.getElementById('description').textContent = data.description;

        result.classList.remove('d-none');
    } catch (err) {
        errorDiv.textContent = err.message;
        errorDiv.classList.remove('d-none');
    }
});