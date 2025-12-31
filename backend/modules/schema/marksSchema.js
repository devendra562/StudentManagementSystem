const mongoose = require('mongoose');
const moment = require('moment');

const marksSchema = mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Student'
    },
    subjectId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Subject'
    },
    marksObtained: {
        type: Number,
        required: true
    },
    totalMarks: {
        type: Number,
        required: true,
        default: 100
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
});

const marksModel = mongoose.model('Marks', marksSchema);
module.exports = marksModel;