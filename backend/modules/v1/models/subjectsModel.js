const conn = require("../../../config/database");
const common = require("../../../config/common");
const lang = require("../../../config/language");
const Codes = require("../../../config/status_codes");
const subjectSchema = require("../../schema/subjectSchema");

const subjectsModel = {

    //////////////////////////////////////////////////////////////////////////////////////////
    /////                            Get all subjects                                    /////
    //////////////////////////////////////////////////////////////////////////////////////////    
    async subjects(req, res) {
        try {
            const subjectsList = await subjectSchema.find({ isActive: '1', isDelete: '0' });
            if (subjectsList) {
                return await common.sendResponse(res, Codes.SUCCESS, lang[req.language]['rest_keywords_subjects_list_fetched'], subjectsList);
            } else {
                return await common.sendResponse(res, Codes.NOT_FOUND, lang[req.language]['rest_keywords_no_subjects_found'], null);
            }

        } catch (error) {
            return await common.sendResponse(res, Codes.INTERNAL_ERROR, lang[req.language]['rest_keyword_something_went_wrong'], null);
        }
    },

    //////////////////////////////////////////////////////////////////////////////////////////
    /////                              Create subject                                    /////
    //////////////////////////////////////////////////////////////////////////////////////////    
    async createSubjects(req, res) {
        try {
            const newSubject = new subjectSchema({
                name: req.name,
                code: req.code,
                maxMarks: req.maxMarks || 100,
            });

            const checkSubject = await subjectSchema.findOne({ code: req.code });
            if (checkSubject) {
                return await common.sendResponse(res, Codes.EXISTING, lang[req.language]['rest_keywords_subject_already_exists'], null);
            }

            const savedSubject = await newSubject.save();
            return await common.sendResponse(res, Codes.SUCCESS, lang[req.language]['rest_keywords_subject_created_successfully'], savedSubject);

        } catch (error) {
            return await common.sendResponse(res, Codes.INTERNAL_ERROR, lang[req.language]['rest_keyword_something_went_wrong'], null);
        }
    },
}

module.exports = subjectsModel;