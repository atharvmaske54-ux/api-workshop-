const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/dbConnect");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());


//routes 
app.get('/', (req, res) => {
  res.send('atharv maske');
});

app.get('/api/hello', (req, res) => {
  res.send('hello from atharv maske');
});

const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
    console.log(`Server Running on port ${PORT}`);
});
