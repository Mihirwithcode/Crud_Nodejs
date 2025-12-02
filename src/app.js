const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const port = process.env.PORT;
const mongoose = require('mongoose');
const path = require('path');
const data = require('../modles/data');
const hbs = require('hbs');
const route = require('../routes/product');
const { error } = require('console');

app.use(express.json());
app.use('', route);

app.use(express.urlencoded({ extended: true }));

app.listen(port, () => {
  console.log(`Server started on ${port}`);
});

//Read
app.get('/api/products', async (req, res) => {
  try {
    const item = await data.find({});
    res.status(200).json(item);
  } catch (error) {
    res.status(200).json({ message: error.message });
  }
});

//Create

//find by id

app.get('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const item = await data.findById(id);
    res.status(200).json(item);
  } catch (error) {
    res.status(200).json({ message: error.message });
  }
});

//put mean update

app.put('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updatedItem = await data.findByIdAndUpdate(id, req.body);

    if (!updatedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }

    const update = await data.findById(id);
    res.status(200).json(update);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//delete//

app.delete('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const item1 = await data.findByIdAndDelete(id);
    if (!item1) {
      return res.status(200).json({ message: error.message });
    }
    res.status(200).json({ message: 'Item deleted successfully', item1 });
  } catch (error) {
    res.status(200).json({ message: error.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const product = await data.create(req.body);
    res.status(200).json(product);
  } catch (error) {
    res.status(200).json({ message: error.message });
  }
});

mongoose
  .connect(process.env.DB_URL)
  .then((res) => {
    console.log('mongodb connected ');
  })
  .catch((err) => {
    console.log('failed');
  });

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
