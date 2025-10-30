
const jwt = require('jsonwebtoken');
const user = require('../models/user');

const userAuthVerification = async (req, res, next) => {
    const token = req.cookies.token;
    if(!token) {
        return res.json({
            success: false,
            message: 'Token is not available or invalid token'
        });
    }

    if(token) {
        try {
            const decodeToken = jwt.verify(token, 'My-secret-key-salt');
            const userInfo = await user.findById(decodeToken.getId);

            if(userInfo){
                return res.status(200).json({
                    success: true,
                    userInfo,
                });
            }
        } catch (error) {
            return res.status(401).json({
                success: false,
                message: 'User not authenticated.'
            });
        }
    }
}

module.exports = { userAuthVerification }