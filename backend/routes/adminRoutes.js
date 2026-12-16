
const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const authorizeRole = require("../middleware/authorizeRole");

router.get(
    "/dashboard",
    authMiddleware,
    authorizeRole("admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome to the admin dashboard!",
            user: req.user
        });
    }
);

module.exports = router;
