const common = require('../../../config/common');
const marksModel = require('../models/marksModel');
const Codes = require('../../../config/status_codes');
const checkValidationRules = require('../validation');

const marks = async (req, res) => {
    // const request = await common.decryption(req);

    req.body.language = req.language;
    const valid = await common.checkValidationRules(req.body, checkValidationRules.marksValidation);

    if (valid.status) {
        return marksModel.marks(req.body, res);
    } else {
        return common.sendResponse(res, Codes.VALIDATION_ERROR, valid.error, null);
    }
};

const getMarksByStudent = async (req, res) => {
    // const request = await common.decryption(req);

    req.body.language = req.language;
    req.body.studentId = req.params.studentId;
    const valid = await common.checkValidationRules(req.body, checkValidationRules.getMarksByStudentValidation);

    if (valid.status) {
        return marksModel.getMarksByStudent(req.body, res);
    } else {
        return common.sendResponse(res, Codes.VALIDATION_ERROR, valid.error, null);
    }
};

const addMarks = async (req, res) => {
    // const request = await common.decryption(req);

    req.body.language = req.language;
    const valid = await common.checkValidationRules(req.body, checkValidationRules.addMarksValidation);

    if (valid.status) {
        return marksModel.addMarks(req.body, res);
    } else {
        return common.sendResponse(res, Codes.VALIDATION_ERROR, valid.error, null);
    }
};

const updateMarks = async (req, res) => {
    // const request = await common.decryption(req);

    req.body.language = req.language;
    req.body.marksId = req.params.marksId;
    const valid = await common.checkValidationRules(req.body, checkValidationRules.updateMarksValidation);

    if (valid.status) {
        return marksModel.updateMarks(req.body, res);
    } else {
        return common.sendResponse(res, Codes.VALIDATION_ERROR, valid.error, null);
    }
};

const deleteMarks = async (req, res) => {
    // const request = await common.decryption(req);

    req.body.language = req.language;
    req.body.marksId = req.params.marksId;
    const valid = await common.checkValidationRules(req.body, checkValidationRules.deleteMarksValidation);

    if (valid.status) {
        return marksModel.deleteMarks(req.body, res);
    } else {
        return common.sendResponse(res, Codes.VALIDATION_ERROR, valid.error, null);
    }
};

module.exports = {
    marks,
    getMarksByStudent,
    addMarks,
    updateMarks,
    deleteMarks
}