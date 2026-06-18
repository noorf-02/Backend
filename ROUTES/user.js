const express = require('express');
const router = express.Router();
const { createUser, getUsers } = require('../CONTROLLER/user')

router.post('/register', createUser);
router.get('/users', getUsers);

module.exports = router