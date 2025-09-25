const express = require("express");
const router = express.Router();
const complaintsController = require("../controllers/complaintsController.js");
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

router.route("/")
    .get(complaintsController.index)
    .post(upload.single('complaint[image]'), complaintsController.createComplaint);

router.get("/new", complaintsController.renderNewForm);

router.get("/:id", complaintsController.showComplaint);

module.exports = router;