const mongoose = require('mongoose');

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/testapp1");
          
 
// Schema
const userSchema = new mongoose.Schema({
          image: String,
          email: String,
          name: String
});

// Model
module.exports = mongoose.model('user', userSchema); 
