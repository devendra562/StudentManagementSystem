const express = require("express");
const router = express.Router();
const marksController = require("../controller/marksController");

router.get("/", marksController.marks);
router.get("/student/:studentId", marksController.getMarksByStudent);
router.post("/addMarks", marksController.addMarks);
router.put("/update/:marksId", marksController.updateMarks);
router.delete("/delete/:marksId", marksController.deleteMarks);

module.exports = router;