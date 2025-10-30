const { Router } = require('express');
const userRouter = Router();

const { registerUser, loginUser, logout } = require('../controllers/userController');
const { userAuthVerification } = require('../middlewares/authmiddleware');

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.post('/auth', userAuthVerification);
userRouter.post('/logout', logout);

module.exports = userRouter;