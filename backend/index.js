const express = require('express');
require('dotenv').config();
const bodyParser = require('body-parser');
const cors = require('cors');
require('./Models/users'); // Import the User model

const ProductRouter = require('./Routers/ProductRouter')
const AuthRouter = require('./Routers/AuthRouter'); // Import the AuthRouter


const db = require('./Models/db'); // Ensure the database connection is established
const app = express();

const port = process.env.PORT || 8080;



app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/auth', AuthRouter); // Use the AuthRouter for authentication routes
app.use('/products', ProductRouter)



app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(port, () => {
  console.log(`Server  is running on port ${port}`);
});

