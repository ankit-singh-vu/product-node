let mongoose = require("mongoose");

let productSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },
        cost: {
            type: String,
            required: true
        }
    }
);


let product =  mongoose.model("product", productSchema);
module.exports = product;