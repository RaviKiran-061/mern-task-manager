const Joi = require('joi');
const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// register schema for validation
const registerSchema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
});

// login schema for validation
const loginSchema = Joi.object({
    email: Joi.string().required(),
    password: Joi.string().min(6).required(),
});

// token generating function using jwt
const generateToken = (getId) => {
    return jwt.sign({getId}, 'My-secret-key-salt', {
        expiresIn: 3 * 24 * 60 * 60,
    });
}

// main function for resgistering user
const registerUser = async (req, res, next) => {

    // get user from form body
    const { name, email, password } = await req.body;

    // validation usin joi schema
    const { error } = registerSchema.validate({ name, email, password });

    // if error than return error with message
    if(error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }

    try {
        // find user on database with this email
        const isUserEmailAlreadyExists = await User.findOne({email});

        // return message if already exists
        if(isUserEmailAlreadyExists) {
            return res.status(400).json({
                success: false,
                message: 'Email already exists! Try different email to register.'
            });
        } else {
            // hashing password 
            const hashPassword = await bcrypt.hash(password, 12);

            // create user
            const newlyCreatedUser = await User.create({
                name,
                email,
                password: hashPassword,
            });

            // after user created, generating token 
            if(newlyCreatedUser) {
                const token = generateToken(newlyCreatedUser?._id);

                // creating cookie to store user info
                res.cookie('token', token, {
                    withCredentials: true,
                    httpOnly: false,
                });

                // sending success response
                res.status(201).json({
                    success: true,
                    message: 'User registered successfully.',
                    userData: {
                        name: newlyCreatedUser.name,
                        email: newlyCreatedUser.email,
                        _id: newlyCreatedUser._id,
                    },
                });

                next();
            }
        }

    } catch(error) {
        console.log('Registration Error', error);

        return res.status(500).json({
            success: false,
            message: 'Oops! something went wrong. Please try again.'
        });
    }
}


const loginUser = async (req, res, next) => {
    const { email, password } = await req.body;

    const { error } = loginSchema.validate({ email, password });

    if(error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }

    try {
        const getUser = await User.findOne({ email });
        if(!getUser) {
            return res.json({
                success: false,
                message: 'Incorrect Email.',
            });
        }

        const checkAuth = await bcrypt.compare(password, getUser.password);
        if(!checkAuth) {
            return res.json({
                success:false,
                message: 'Incorrect password.'
            });
        }

        const token = generateToken(getUser?._id)
        res.cookie("token", token, {
            withCredentials: false,
            httpOnly: false,
        });

        res.status(201).json({
            success: true,
            message: 'Logging successful, Welcome to the app.'
        });

        next();
    } catch (error) {
        console.log('login Error', error);

        return res.status(500).json({
            success: false,
            message: 'Oops! something went wrong. Please try again.'
        });
    }

}

const logout = async (req, res) => {
    res.cookie('token', '', {
        withCredentials: true,
        httpOnly: false,
    });

    return res.status(200).json({
        success: true,
        message: 'logout successfully.'
    });
} 

module.exports = { 
    registerUser, 
    loginUser,
    logout,
 };