let userModel = require("../models/userModel")
let bcrypt =  require("bcrypt")
let jwt = require("jsonwebtoken")

exports.login= async (req,res) => {
    console.log("login")
    let { email, password } = req.body;
    let user = await userModel.findOne({
        email: email
    }).lean()
    let isMatch = await bcrypt.compare(password, user.password);

    if(isMatch){
        let accesToken = jwt.sign(user, process.env.JWT_SIGNATURE)

        res.json({
            message: "login",
            data : {
                accesToken: accesToken
            }
        })
    }else{
        res
        .status(401)
        .json({
            message: "Unauthorized"
        })
    }
}

