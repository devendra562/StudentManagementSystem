const mongoose = require('mongoose');

const studentSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    rollNumber: {
        type: String,
        required: true,
        unique: true
    },
    class: {
        type: String,
        required: true
    },
    isActive: {
        type: String,
        enum: ['1', '0'],
        default: '1'
    },
    isDelete: {
        type: String,
        enum: ['1', '0'],
        default: '0'
    }
}, { timestamps: true });

const studentModel = mongoose.model('Student', studentSchema);
module.exports = studentModel;