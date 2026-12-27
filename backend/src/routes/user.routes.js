const express = require('express');
const router = express.Router();

const {
    getUsers,
    getUserById,
    registerUser
} = require('../controllers/user.controller');

const {
    registerUserSchema
} = require('../validators/user.validator');

const validate = require('../middlewares/validate.middleware');

router.get('/', getUsers);
router.get('/:id', getUserById);

router.post('/', validate(registerUserSchema), registerUser);
module.exports = router;