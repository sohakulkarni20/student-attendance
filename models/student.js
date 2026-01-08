const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: String,
    roll: String
});

module.exports = mongoose.model('Student', studentSchema);
