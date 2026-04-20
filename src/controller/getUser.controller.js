const userModel = require('../model/user.model');
const jwt = require('jsonwebtoken');

async function getUser(req, res){
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: 'Unauthorized'
        });
    };

    try{

        const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
        const user = await userModel.findOne({email: decode.email});
        res.status(200).json({
            name: user.name,
            email: user.email
        });

    } catch (error) {
        res.status(401).json({
            message: 'Token is not valid'
        });
    };
}

module.exports = {getUser};