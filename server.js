let express = require('express');
let app = express();
let dotenv = require('dotenv');
let path = require('path');
dotenv.config();
let cors = require('cors')

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// app.get('/', (req, res) => {
//   res.sendFile(path.join(__dirname, 'public', 'index.html'));
// });



let weatherRoute = require('./routes/weather')
app.use('/weather', weatherRoute);

let PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));