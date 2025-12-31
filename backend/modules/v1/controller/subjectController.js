const common = require('../../../config/common');
const subjectsModel = require('../models/subjectsModel');
const Codes = require('../../../config/status_codes');
const checkValidationRules = require('../validation');

const subjects = async (req, res) => {
    // const request = await common.decryption(req);

    req.body.language = req.language;
    const valid = await common.checkValidationRules(req.body, checkValidationRules.subjectsValidation);

    if (valid.status) {
        return subjectsModel.subjects(req.body, res);
    } else {
        return common.sendResponse(res, Codes.VALIDATION_ERROR, valid.error, null);
    }
};

const createSubjects = async (req, res) => {
    // const request = await common.decryption(req);

    req.body.language = req.language;
    const valid = await common.checkValidationRules(req.body, checkValidationRules.createSubjectsValidation);

    if (valid.status) {
        return subjectsModel.createSubjects(req.body, res);
    } else {
        return common.sendResponse(res, Codes.VALIDATION_ERROR, valid.error, null);
    }
};

module.exports = {
    subjects,
    createSubjects
}