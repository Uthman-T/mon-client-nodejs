const express = require("express");
const router = express.Router();

const UsersController = require("../controllers/users.controllers");
const authMiddleware = require("../middlewares/auth.middlewares");

router.get("/profile", authMiddleware.checkAuth, UsersController.profile);

module.exports = router;
