const mongoose = require('mongoose');
const base = mongoose.Schema({
  Name: {
    type: String,
    required: true,
  },

  Surname: {
    type: String,
    required: true,
  },

  Age: {
    type: Number,
    required: true,
  },
});

const data = mongoose.model('data', base);

module.exports = data;
