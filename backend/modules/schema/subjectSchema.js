const mongoose = require('mongoose');
const moment = require('moment');

const subjectSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    code: {
        type: String,
        required: true,
        unique: true
    },
    maxMarks: {
        type: Number,
        required: true,
        default: 100
    },
    isActive: {
        type: String,
        enum: ['1', '0'],
        default: '1'
    },
    isDelete    : {
        type: String,
        enum: ['1', '0'],
        default: '0'
    }
}, { timestamps: true });

const subjectModel = mongoose.model('Subject', subjectSchema);
module.exports = subjectModel;