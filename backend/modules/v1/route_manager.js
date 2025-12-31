const express = require("express");
const router = express.Router();
const middleware = require("../../middleware/headerValidator");

const studentRoutes = require("./routes/studentRoutes");
const subjectRoutes = require("./routes/subjectRoutes");
const marksRoutes = require("./routes/marksRoutes");

router.use("/", middleware.extractHeaderLanguage);

router.use("/", middleware.validateHeaderApiKey);

// router.use("/", middleware.validateHeaderToken);

router.use("/student", studentRoutes);
router.use("/subject", subjectRoutes);
router.use("/marks", marksRoutes);

module.exports = router;