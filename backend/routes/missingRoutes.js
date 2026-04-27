const express = require("express");
const router = express.Router();


const upload = require("../middleware/upload");

const {
  createMissingPerson,
  getAllMissingPersons,
  getSingleMissingPerson,
  updateReportStatus
} = require("../controllers/missingController");



router.post("/", upload.single("photo"), createMissingPerson);



router.get("/", getAllMissingPersons);



router.get("/:id", getSingleMissingPerson);



router.patch("/:id/status", updateReportStatus);


module.exports = router;