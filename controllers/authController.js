let userModel = require("../models/userModel")
let bcrypt =  require("bcrypt")
let jwt = require("jsonwebtoken")

exports.login= async (req,res) => {
    console.log("login")
    let { email, password } = req.body;
    let user = await userModel.findOne({
        email: email
    }).lean()

    if (!user) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    let isMatch = await bcrypt.compare(password, user.password);

    if(isMatch){
        let user_payload= {
            name : user.name,
            email : user.email,
        }
        let accessToken = jwt.sign(user_payload, process.env.JWT_SIGNATURE)

        res.json({
            message: "login",
            data : {
                accessToken: accessToken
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

