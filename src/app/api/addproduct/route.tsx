const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const Product = require('./models/Product');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect('your_mongodb_connection_string', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
    .then(() => console.log('Connected to MongoDB'))
    .catch((err: unknown) => {
      if (err instanceof Error) {
        console.error('Error connecting to MongoDB:', err.message);
      } else {
        console.error('An unknown error occurred:', err);
      }
    });

// POST route to add a product
// app.post('/api/products', async (req, res) => {
//   const { name, category, price, description } = req.body;

//   try {
//     const newProduct = new Product({ name,category, price, description });
//     await newProduct.save();
//     res.status(201).json(newProduct);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to add product' });
//   }
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
export{};