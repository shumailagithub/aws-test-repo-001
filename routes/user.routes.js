const express = require('express');
const {createFunction} = require("../controllers/user.controllers")
const {createValidationFunction} = require("../middlewares/user.middleware")
const router = express.Router()

//--------------------------Create user
router.post("/create", createValidationFunction , createFunction)



module.exports = router;