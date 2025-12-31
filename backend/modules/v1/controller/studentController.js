const common = require('../../../config/common');
const studentModel = require('../models/studentModel');
const Codes = require('../../../config/status_codes');
const checkValidationRules = require('../validation');

const students = async (req, res) => {
    // const request = await common.decryption(req);

    req.body.language = req.language;
    const valid = await common.checkValidationRules(req.body, checkValidationRules.studentsValidation);

    if (valid.status) {
        return studentModel.students(req.body, res);
    } else {
        return common.sendResponse(res, Codes.VALIDATION_ERROR, valid.error, null);
    }
};

const studentDetails = async (req, res) => {
    // const request = await common.decryption(req);

    req.body.language = req.language;
    req.body.id = req.params.id;
    const valid = await common.checkValidationRules(req.body, checkValidationRules.studentDetailsValidation);

    if (valid.status) {
        return studentModel.studentDetails(req.body, res);
    } else {
        return common.sendResponse(res, Codes.VALIDATION_ERROR, valid.error, null);
    }
};

const createStudents = async (req, res) => {
    // const request = await common.decryption(req);

    req.body.language = req.language;
    const valid = await common.checkValidationRules(req.body, checkValidationRules.createStudentsValidation);

    if (valid.status) {
        return studentModel.createStudents(req.body, res);
    } else {
        return common.sendResponse(res, Codes.VALIDATION_ERROR, valid.error, null);
    }
};

const updateStudents = async (req, res) => {
    // const request = await common.decryption(req);

    req.body.language = req.language;
    req.body.id = req.params.id;
    const valid = await common.checkValidationRules(req.body, checkValidationRules.updateStudentsValidation);

    if (valid.status) {
        return studentModel.updateStudents(req.body, res);
    } else {
        return common.sendResponse(res, Codes.VALIDATION_ERROR, valid.error, null);
    }
};

const deleteStudents = async (req, res) => {
    // const request = await common.decryption(req);

    req.body.language = req.language;
    req.body.id = req.params.id;
    const valid = await common.checkValidationRules(req.body, checkValidationRules.deleteStudentsValidation);

    if (valid.status) {
        return studentModel.deleteStudents(req.body, res);
    } else {
        return common.sendResponse(res, Codes.VALIDATION_ERROR, valid.error, null);
    }
};

const getStudentReport = async (req, res) => {
    // const request = await common.decryption(req);

    req.body.language = req.language;
    req.body.studentId = req.params.studentId;
    const valid = await common.checkValidationRules(req.body, checkValidationRules.getStudentReportValidation);

    if (valid.status) {
        return studentModel.getStudentReport(req.body, res);
    } else {
        return common.sendResponse(res, Codes.VALIDATION_ERROR, valid.error, null);
    }
};

const getAllStudentsWithAverages = async (req, res) => {
    // const request = await common.decryption(req);

    req.body.language = req.language;
    const valid = await common.checkValidationRules(req.body, checkValidationRules.getAllStudentsWithAveragesValidation);

    if (valid.status) {
        return studentModel.getAllStudentsWithAverages(req.body, res);
    } else {
        return common.sendResponse(res, Codes.VALIDATION_ERROR, valid.error, null);
    }
};

module.exports = {
    students,
    studentDetails,
    createStudents,
    updateStudents,
    deleteStudents,
    getStudentReport,
    getAllStudentsWithAverages
}