const conn = require("../../../config/database");
const common = require("../../../config/common");
const lang = require("../../../config/language");
const Codes = require("../../../config/status_codes");
const marksSchema = require("../../schema/marksSchema");

const subjectsModel = {

    //////////////////////////////////////////////////////////////////////////////////////////
    /////                              Get all marks                                     /////
    //////////////////////////////////////////////////////////////////////////////////////////    
    async marks(req, res) {
        try {
            const marksList = await marksSchema.find({ isActive: '1', isDelete: '0' });
            if (marksList) {
                return await common.sendResponse(res, Codes.SUCCESS, lang[req.language]['rest_keywords_marks_list_fetched'], marksList);
            } else {
                return await common.sendResponse(res, Codes.NOT_FOUND, lang[req.language]['rest_keywords_no_marks_found'], null);
            }

        } catch (error) {
            return await common.sendResponse(res, Codes.INTERNAL_ERROR, lang[req.language]['rest_keyword_something_went_wrong'], null);
        }
    },

    //////////////////////////////////////////////////////////////////////////////////////////
    /////                            Get marks by student                                /////
    //////////////////////////////////////////////////////////////////////////////////////////    
    async getMarksByStudent(req, res) {
        try {
            const marksList = await marksSchema.find({ studentId: req.studentId, isActive: '1', isDelete: '0' }).populate('studentId');
            if (marksList) {
                return await common.sendResponse(res, Codes.SUCCESS, lang[req.language]['rest_keywords_marks_list_fetched'], marksList);
            } else {
                return await common.sendResponse(res, Codes.NOT_FOUND, lang[req.language]['rest_keywords_no_marks_found'], null);
            }

        } catch (error) {
            return await common.sendResponse(res, Codes.INTERNAL_ERROR, lang[req.language]['rest_keyword_something_went_wrong'], null);
        }
    },

    //////////////////////////////////////////////////////////////////////////////////////////
    /////                                    Add marks                                   /////
    //////////////////////////////////////////////////////////////////////////////////////////    
    async addMarks(req, res) {
        try {
            const newMarks = new marksSchema({
                studentId: req.studentId,
                subjectId: req.subjectId,
                marksObtained: req.marksObtained,
                totalMarks: req.totalMarks,
            });

            const checkMarks = await marksSchema.findOne({ studentId: req.studentId, subjectId: req.subjectId });
            if (checkMarks) {
                return await common.sendResponse(res, Codes.EXISTING, lang[req.language]['rest_keywords_marks_already_exists'], null);
            }

            const savedMarks = await newMarks.save();
            return await common.sendResponse(res, Codes.SUCCESS, lang[req.language]['rest_keywords_marks_list_fetched'], savedMarks);

        } catch (error) {
            return await common.sendResponse(res, Codes.INTERNAL_ERROR, lang[req.language]['rest_keyword_something_went_wrong'], null);
        }
    },

    //////////////////////////////////////////////////////////////////////////////////////////
    /////                                   Update marks                                 /////
    //////////////////////////////////////////////////////////////////////////////////////////    
    async updateMarks(req, res) {
        try {
            const updatedMarks = await marksSchema.findByIdAndUpdate(
                req.marksId,
                {
                    $set: {
                        marksObtained: req.marksObtained,
                        totalMarks: req.totalMarks,
                    }
                },
                { new: true }
            );
            if (updatedMarks) {
                return await common.sendResponse(res, Codes.SUCCESS, lang[req.language]['rest_keywords_marks_list_fetched'], updatedMarks);
            } else {
                return await common.sendResponse(res, Codes.NOT_FOUND, lang[req.language]['rest_keywords_no_marks_found'], null);
            }

        } catch (error) {
            return await common.sendResponse(res, Codes.INTERNAL_ERROR, lang[req.language]['rest_keyword_something_went_wrong'], null);
        }
    },

    //////////////////////////////////////////////////////////////////////////////////////////
    /////                                   Delete  marks                                /////
    //////////////////////////////////////////////////////////////////////////////////////////    
    async deleteMarks(req, res) {
        try {
            const deletedMarks = await marksSchema.findByIdAndUpdate(
                req.marksId,
                { $set: { isDelete: '1' } },
                { new: true }
            );
            if (deletedMarks) {
                return await common.sendResponse(res, Codes.SUCCESS, lang[req.language]['rest_keywords_marks_list_fetched'], deletedMarks);
            } else {
                return await common.sendResponse(res, Codes.NOT_FOUND, lang[req.language]['rest_keywords_no_marks_found'], null);
            }

        } catch (error) {
            return await common.sendResponse(res, Codes.INTERNAL_ERROR, lang[req.language]['rest_keyword_something_went_wrong'], null);
        }
    },
}

module.exports = subjectsModel;