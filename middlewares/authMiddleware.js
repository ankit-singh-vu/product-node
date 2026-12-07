let jwt = require("jsonwebtoken")

function verifyAccessToken(req, res, next){
    let headers = req.headers;

    if(headers.authorization){  
        // console.log("headers", headers)
        let token = headers.authorization.split(" ")[1]
        // console.log("token", token)
        try{
            let isValidToken = jwt.verify(token, process.env.JWT_SIGNATURE);
            // console.log("isValidToken",isValidToken);
            next();
        }
        catch(err){
            res
            .status(401)
            .json({
                message: "Unauthorized"
            })
        }
    }else{
        res
        .status(401)
        .json({
            message: "Unauthorized"
        })
    }
}


module.exports = verifyAccessToken;