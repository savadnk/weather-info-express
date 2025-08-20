let axios = require('axios') //Axios is a promise-based HTTP client used to make HTTP requests

let cache = {};

exports.getWeather = async (req, res) => {
    let city = req.query.city

    if(!city){
        return res.status(400).json({ error : 'City name is required'})
    }

    let cached = cache[city.toLowerCase()];

    let cacheDuration = 10 * 60 * 1000;
    if(cached && (Date.now() - cached.timestamp < cacheDuration)){
        return  res.json(cached.data)
    }

    try{

        let apiKey = process.env.WEATHER_API_KEY;
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        let response = await axios.get(url);
        let data = response.data;

        let  name = data.name;
        let { temp, humidity } = data.main;
        let { description } = data.weather[0];

        let weatherData = {
            city : name,
            temperature: temp,
            humidity,
            description,
        }

        cache[city.toLowerCase()]={
            timestamp : Date.now(),
            weatherData,
        };

        res.status(200).json(weatherData)

    }catch(err){
        res.status(404).json({ error: 'City not found or API error' })
    }
}