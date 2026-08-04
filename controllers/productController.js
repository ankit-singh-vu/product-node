let productModel = require("../models/productModel")

exports.getAll= async (req,res) => {
    console.log("getAll")
    let product = await productModel.find()
    res.json({
        message: "getAll",
        data : product
    })
}

exports.getOne= async (req,res) => {
    console.log("getOne")
    let id = req.params.id;
    let product = await productModel.findById(id)
    res.json({
        message: "getOne",
        data : product
    })
}

exports.deleteOne= async (req,res) => {
    console.log("deleteOne")
    let id = req.params.id;
    let product = await productModel.deleteOne({
        _id: id
    })
    res.json({
        message: "deleteOne",
        data : product
    })
}

exports.create= async (req,res) => {
    console.log("req.body", req.body)
    console.log("create")
    let {name, cost } = req.body;
    let product = await productModel.create({name, cost })
    res.json({
        message: "create",
        data : product
    })
}

exports.updateOne= async (req,res) => {
    console.log("updateOne")
    let id = req.params.id;
    let {name, cost } = req.body;
    let product = await productModel.updateOne({
        _id: id
    },
    {
        $set: {
            name : name,
            cost : cost
        }
    })

    res.json({
        message: "updateOne",
        data : product
    })
}