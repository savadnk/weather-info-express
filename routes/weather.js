let express = require('express');
let router = express.Router();
let { getWeather } = require('../controllers/weatherController');

router.get('/', getWeather);
// router.post('/', clearWeather);

module.exports = router;
