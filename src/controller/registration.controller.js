const userModel = require('../model/user.model');
const jwt = require('jsonwebtoken');

async function registerUser(req, res){
    const {name, email, password} = req.body;

    if(await userModel.findOne({email})){
        return res.status(400).json({
            message: 'User already exists'
        });
    }

    await userModel.create({
        name,
        email,
        password
    });

    const token = jwt.sign({email}, process.env.JWT_SECRET_KEY);
    res.cookie('token', token);

    res.status(201).json({
        message: 'User registered successfully'
    });

}

module.exports = {registerUser};