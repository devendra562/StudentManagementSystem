const conn = require("../../../config/database");
const common = require("../../../config/common");
const lang = require("../../../config/language");
const Codes = require("../../../config/status_codes");
const studentSchema = require("../../schema/studentSchema");
const subjectSchema = require("../../schema/subjectSchema");
const marksSchema = require("../../schema/marksSchema");
const { get } = require("mongoose");
const { marks } = require("./marksModel");

const studentModel = {

    //////////////////////////////////////////////////////////////////////////////////////////
    /////                            Get all students                                    /////
    //////////////////////////////////////////////////////////////////////////////////////////    
    async students(req, res) {
        try {
            const studentsList = await studentSchema.find({ isActive: '1', isDelete: '0' });
            if (studentsList) {
                return await common.sendResponse(res, Codes.SUCCESS, lang[req.language]['rest_keywords_students_list_fetched'], studentsList);
            } else {
                return await common.sendResponse(res, Codes.NOT_FOUND, lang[req.language]['rest_keywords_no_students_found'], null);
            }

        } catch (error) {
            return await common.sendResponse(res, Codes.INTERNAL_ERROR, lang[req.language]['rest_keyword_something_went_wrong'], null);
        }
    },

    //////////////////////////////////////////////////////////////////////////////////////////
    /////                               Get single student                               /////
    //////////////////////////////////////////////////////////////////////////////////////////    
    async studentDetails(req, res) {
        try {
            const studentDetails = await studentSchema.findById(req.id);
            if (studentDetails) {
                return await common.sendResponse(res, Codes.SUCCESS, lang[req.language]['rest_keywords_student_details_fetched'], studentDetails);
            } else {
                return await common.sendResponse(res, Codes.NOT_FOUND, lang[req.language]['rest_keywords_student_not_found'], null);
            }

        } catch (error) {
            return await common.sendResponse(res, Codes.INTERNAL_ERROR, lang[req.language]['rest_keyword_something_went_wrong'], null);
        }
    },

    //////////////////////////////////////////////////////////////////////////////////////////
    /////                                  Create student                                /////
    //////////////////////////////////////////////////////////////////////////////////////////    
    async createStudents(req, res) {
        try {
            const newStudent = new studentSchema({
                name: req.name,
                email: req.email,
                rollNumber: req.rollNumber,
                class: req.class
            });

            const checkEmail = await studentSchema.findOne({ email: req.email });
            if (checkEmail) {
                return await common.sendResponse(res, Codes.EXISTING, lang[req.language]['rest_keywords_email_already_exists'], null);
            }
            const checkRollNumber = await studentSchema.findOne({ rollNumber: req.rollNumber });
            if (checkRollNumber) {
                return await common.sendResponse(res, Codes.EXISTING, lang[req.language]['rest_keywords_roll_number_already_exists'], null);
            }
            await newStudent.validate();
            const response = await newStudent.save();

            if (response) {
                return await common.sendResponse(res, Codes.SUCCESS, lang[req.language]['rest_keywords_student_created_successfully'], response);
            } else {
                return await common.sendResponse(res, Codes.INTERNAL_ERROR, lang[req.language]['rest_keywords_student_creation_failed'], null);
            }

        } catch (error) {
            return await common.sendResponse(res, Codes.INTERNAL_ERROR, lang[req.language]['rest_keyword_something_went_wrong'], null);
        }
    },

    //////////////////////////////////////////////////////////////////////////////////////////
    /////                                  Update student                                /////
    //////////////////////////////////////////////////////////////////////////////////////////    
    async updateStudents(req, res) {
        try {
            const response = await studentSchema.findByIdAndUpdate(req.id, {
                name: req.name,
                email: req.email,
                rollNumber: req.rollNumber,
                class: req.class
            }, { new: true });

            if (response) {
                return await common.sendResponse(res, Codes.SUCCESS, lang[req.language]['rest_keywords_student_updated_successfully'], response);
            } else {
                return await common.sendResponse(res, Codes.NOT_FOUND, lang[req.language]['rest_keywords_student_not_found'], null);
            }

        } catch (error) {
            return await common.sendResponse(res, Codes.INTERNAL_ERROR, lang[req.language]['rest_keyword_something_went_wrong'], null);
        }
    },

    //////////////////////////////////////////////////////////////////////////////////////////
    /////                                  Delete student                                /////
    //////////////////////////////////////////////////////////////////////////////////////////    
    async deleteStudents(req, res) {
        try {
            const response = await studentSchema.findByIdAndUpdate(req.id, { $set: { isDelete: '1' } }, { new: true });
            if (response) {
                await marksSchema.deleteMany({ studentId: req.id });
                return await common.sendResponse(res, Codes.SUCCESS, lang[req.language]['rest_keywords_student_deleted_successfully'], response);
            } else {
                return await common.sendResponse(res, Codes.NOT_FOUND, lang[req.language]['rest_keywords_student_not_found'], null);
            }
        } catch (error) {
            return await common.sendResponse(res, Codes.INTERNAL_ERROR, lang[req.language]['rest_keyword_something_went_wrong'], null);
        }
    },

    //////////////////////////////////////////////////////////////////////////////////////////
    /////                               Get student report                               /////
    //////////////////////////////////////////////////////////////////////////////////////////    
    async getStudentReport(req, res) {
        try {
            const studentDetails = await studentSchema.findById(req.studentId);
            if (!studentDetails) {
                return await common.sendResponse(res, Codes.NOT_FOUND, lang[req.language]['rest_keywords_student_not_found'], null);
            }

            const marksDetails = await marksSchema.find({ studentId: req.studentId }).populate('subjectId');
            const totalMarksObtained = marksDetails.reduce((acc, curr) => acc + curr.marksObtained, 0);
            const totalMaxMarks = marksDetails.reduce((acc, curr) => acc + curr.totalMarks, 0);
            const averageMarks = marksDetails.length ? (totalMarksObtained / marksDetails.length) : 0;
            const percentage = totalMaxMarks ? (totalMarksObtained / totalMaxMarks) * 100 : 0;
            const report = {
                student: studentDetails,
                marks: marksDetails,
                totalMarksObtained,
                totalMaxMarks,
                averageMarks,
                percentage
            };

            return await common.sendResponse(res, Codes.SUCCESS, lang[req.language]['rest_keywords_student_report_fetched'], report);

        } catch (error) {
            return await common.sendResponse(res, Codes.INTERNAL_ERROR, lang[req.language]['rest_keyword_something_went_wrong'], null);
        }
    },

    //////////////////////////////////////////////////////////////////////////////////////////
    /////                    Get all students with their averages                        /////
    //////////////////////////////////////////////////////////////////////////////////////////    
    async getAllStudentsWithAverages(req, res) {
        try {
            const studentsList = await studentSchema.find({ isActive: '1', isDelete: '0' });
            if (studentsList) {
                const studentsWithAverages = await Promise.all(studentsList.map(async (student) => {
                    const marksList = await marksSchema.find({ studentId: student._id, isActive: '1', isDelete: '0' }).populate('subjectId');
                    const totalMarksObtained = marksList.reduce((acc, curr) => acc + curr.marksObtained, 0);
                    const averageMarks = marksList.length ? (totalMarksObtained / marksList.length) : 0;
                    return {
                        student,
                        marks: marksList,
                        totalMarksObtained,
                        averageMarks: parseFloat(averageMarks.toFixed(2)),
                        subjectCount: marksList.length
                    };
                }));
                return await common.sendResponse(res, Codes.SUCCESS, lang[req.language]['rest_keywords_students_list_fetched'], studentsWithAverages);
            } else {
                return await common.sendResponse(res, Codes.NOT_FOUND, lang[req.language]['rest_keywords_no_students_found'], null);
            }

        } catch (error) {
            console.log(error);
            return await common.sendResponse(res, Codes.INTERNAL_ERROR, lang[req.language]['rest_keyword_something_went_wrong'], null);
        }
    },
}

module.exports = studentModel;