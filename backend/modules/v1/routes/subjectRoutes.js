const express = require("express");
const router = express.Router();
const subjectController = require("../controller/subjectController");

router.get("/subjects", subjectController.subjects);
router.post("/createSubjects", subjectController.createSubjects);

module.exports = router;