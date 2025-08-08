const JWT = require('jsonwebtoken');

const secret = "$uperman@123";

function createForTheUSer(user) {
    const payload = {
        _id : user._id,
        email: user.email,
        profileImg: user.profileImg,
        role : user.role
    }


    const token = JWT.sign(payload,secret);
    return token;
}

function validateToken(token){
    const payload = JWT.verify(token,secret);
    return payload;
}

module.exports ={
    createForTheUSer,
    validateToken
}