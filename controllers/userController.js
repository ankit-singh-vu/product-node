let userModel = require("../models/userModel")
let bcrypt =  require("bcrypt")
exports.getAll= async (req, res) => {
    console.log("getAll")
    let user = await userModel.find().select("-password").lean()
    res.json({
        message: "getAll",
        data : user
    })
}

exports.getOne= async (req, res) => {
    console.log("getOne")
    let id = req.params.id;
    let user = await userModel.findById(id).select("-password").lean()
    res.json({
        message: "getOne",
        data : user
    })
}

exports.deleteOne= async (req, res) => {
    console.log("deleteOne")
    let id = req.params.id;
    let user = await userModel.deleteOne({
        _id: id
    })
    res.json({
        message: "deleteOne",
        data : user
    })
}

exports.create= async (req, res) => {
    console.log("req.body", req.body)
    console.log("create")
    let {name, email, password } = req.body;
    let hashed_pw = await bcrypt.hash(password, 10);

    let user = await userModel.create({name, email , password: hashed_pw})
    res.json({
        message: "create",
        data : user
    })
}

exports.updateOne= async (req, res) => {
    console.log("updateOne")
    let id = req.params.id;
    let {name, email } = req.body;
    let user = await userModel.updateOne({
        _id: id
    },
    {
        $set: {
            name : name,
            email : email
        }
    })

    res.json({
        message: "updateOne",
        data : user
    })
}