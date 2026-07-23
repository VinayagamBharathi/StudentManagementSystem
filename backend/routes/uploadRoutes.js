const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

// Upload a single image
router.post("/", upload.single("image"), (req, res) => {

    res.status(200).json({
        success: true,
        message: "Image uploaded successfully",
        file: req.file
    });

});

module.exports = router;