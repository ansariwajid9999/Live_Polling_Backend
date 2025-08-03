const mongoose = require("mongoose");

const TeacherSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
});

const Teacher = mongoose.model("Teacher", TeacherSchema);

module.exports = Teacher;