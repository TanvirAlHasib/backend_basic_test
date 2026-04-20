const express = require('express');
const {registerUser} = require('../controller/registration.controller');

const router = express.Router();

router.post('/create-user', registerUser);

module.exports = router;