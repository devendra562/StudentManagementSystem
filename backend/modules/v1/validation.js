const { editProfile, changePassword } = require("./models/studentModel");

const checkValidationsRules = {

    studentsValidation: {},
    studentDetailsValidation: {},
    createStudentsValidation: {
        name: "required",
        email: "required",
        rollNumber: "required",
        class: "required"
    },
    updateStudentsValidation: {},
    deleteStudentsValidation: {},
    subjectsValidation: {},
    createSubjectsValidation: {
        name: "required",
        code: "required"
    },
    getMarksByStudentValidation: {},
    getStudentReportValidation: {},
    getAllStudentsWithAveragesValidation: {}
}

module.exports = checkValidationsRules;