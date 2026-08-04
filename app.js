require("dotenv").config();
// console.log("process.env.MONGOURI", process.env.MONGOURI)
let express = require("express")
let app = new express();
let router = express.Router()
let productRoutes = require("./routes/productRoutes");
let userRoutes = require("./routes/userRoutes");
let authRoutes = require("./routes/authRoutes");
let authMiddleware = require("./middlewares/authMiddleware");



require("./db/connection");
app.listen(process.env.PORT, function(){
    console.log("server running on port", process.env.PORT)
})

app.use(express.json())

// app.get("/", function(req,res){
//     console.log("API")
//     res.json({
//         message: "API using app"
//     })
// })


router.get("/", function(req,res){
    console.log("API")
    res.json({
        message: "API"
    })
})
router.use("/products", authMiddleware, productRoutes);
router.use("/users", userRoutes);
router.use("/auth", authRoutes);

app.use(router)

