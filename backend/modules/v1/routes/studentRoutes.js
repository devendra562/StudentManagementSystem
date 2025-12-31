const express = require("express");
const router = express.Router();
const studentController = require("../controller/studentController");

router.get("/", studentController.students);
router.get("/students/:id", studentController.studentDetails);
router.post("/createStudents", studentController.createStudents);
router.put("/updateStudents/:id", studentController.updateStudents);
router.delete("/deleteStudents/:id", studentController.deleteStudents);
router.get("/reports/all", studentController.getAllStudentsWithAverages);
router.get("/reports/:studentId", studentController.getStudentReport);

module.exports = router;