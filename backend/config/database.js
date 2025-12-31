const mongoose = require('mongoose');

try {
  mongoose.connect(process.env.MONGODB_URL);
  console.log('Mongo Connected Successfully');
} catch (error) {
  console.log('Connection faild!', error);
}