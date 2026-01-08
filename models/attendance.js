const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
    date: String,
    status: String,
    remarks: String
});

module.exports = mongoose.model('Attendance', attendanceSchema);
