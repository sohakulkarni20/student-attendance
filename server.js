const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Student = require('./models/Student');
const Attendance = require('./models/Attendance');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

mongoose.connect('mongodb://127.0.0.1:27017/student_attendance', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

// Home Page
app.get('/', (req, res) => {
    res.render('index');
});

// Add Student
app.get('/add-student', (req, res) => res.render('add_student'));

app.post('/add-student', async (req, res) => {
    const { name, roll } = req.body;
    const student = new Student({ name, roll });
    await student.save();
    res.redirect('/');
});

// Mark Attendance
app.get('/mark-attendance', async (req, res) => {
    const students = await Student.find();
    const today = new Date().toISOString().slice(0, 10);
    res.render('mark_attendance', { students, today });
});

app.post('/mark-attendance', async (req, res) => {
    const students = await Student.find();
    const date = new Date().toISOString().slice(0, 10);

    for (const student of students) {
        const status = req.body[`status_${student._id}`];
        const remarks = req.body[`remarks_${student._id}`] || '';
        const record = new Attendance({ student: student._id, date, status, remarks });
        await record.save();
    }
    res.redirect('/view-attendance');
});

// View Attendance
app.get('/view-attendance', async (req, res) => {
    const records = await Attendance.find().populate('student').sort({ date: -1 });
    res.render('view_attendance', { records });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));

app.get('/add-student', (req, res) => {
    res.render('add_student'); // just the filename, no .ejs
});
const path = require('path');

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
