const express = require('express');
const {getUser} = require('../controller/getUser.controller');

const router = express.Router();

router.get('/get-user', getUser);

module.exports = router;