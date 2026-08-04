let mongoose = require("mongoose")
let connnection = mongoose.connect(process.env.MONGOURI)
    .then((result)=>{
        console.log("mongodb connected")
    })

module.exports = connnection;
