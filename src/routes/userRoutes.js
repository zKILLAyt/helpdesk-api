const express = require('express');
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.post("/users", userController.createUser);
router.post("/login", userController.login);
router.get("/me", authMiddleware, userController.profile);

module.exports = router;
