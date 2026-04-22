document.getElementById("weatherForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let lat = document.getElementById("lat").value;
    let lon = document.getElementById("lon").value;
    let resultDiv = document.getElementById("result");

    // ✅ VALIDATION (Only numbers + decimal)
    let regex = /^-?\d+(\.\d+)?$/;

    if (!regex.test(lat) || !regex.test(lon)) {
        resultDiv.innerHTML = `
            <div id="error">
                ❌ Invalid Input! <br>
                Please enter only numeric values (Latitude & Longitude).
            </div>
        `;
        return;
    }

    // Convert to float
    lat = parseFloat(lat);
    lon = parseFloat(lon);

    // Optional range validation
    if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
        resultDiv.innerHTML = `
            <div id="error">
                ❌ Invalid Range! <br>
                Latitude must be (-90 to 90) and Longitude (-180 to 180)
            </div>
        `;
        return;
    }

    // API URL
    let url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    // Fetch API
    fetch(url)
    .then(response => {
        if (!response.ok) {
            throw new Error("API Error");
        }
        return response.json();
    })
    .then(data => {
        let weather = data.current_weather;

        resultDiv.innerHTML = `
            <h3>Weather Result</h3>
            Temperature: ${weather.temperature}°C <br>
            Wind Speed: ${weather.windspeed} km/h <br>
            Time: ${weather.time}
        `;
    })
    .catch(error => {
        resultDiv.innerHTML = `
            <div id="error">
                ❌ Error fetching data. Please try again.
            </div>
        `;
    });

});