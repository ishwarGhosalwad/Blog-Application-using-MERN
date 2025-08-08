const { validateToken } = require("../services/auth");

function checkForValidCookie(tokenName) {
    return (req,res,next) => {
        const tokenCookie = req.cookies[tokenName];

        if(!tokenCookie){
            return next();
        }
        
        try {
            const userPayload = validateToken(tokenCookie);
            req.user = userPayload;
        }catch(err){}
        return next();
    };
}


module.exports = {
    checkForValidCookie
}