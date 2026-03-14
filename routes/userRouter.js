const express = require('express');
const { createUser } = require('../controllers/userController');
const { userValidator } = require('../middlewares/validation');
const { getAllUsers } = require('../controllers/userController');
const { getOneUser } = require('../controllers/userController');
const { updateUser } = require('../controllers/userController');
const { deleteUser } = require('../controllers/userController');
const router = express.Router();

router.post('/users', userValidator, createUser);
router.get('/users',getAllUsers);
router.get('/user/:id', getOneUser);
router.put('/users/:id',userValidator, updateUser);
router.delete('/user/:id', deleteUser)

module.exports = router;