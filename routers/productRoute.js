
const express = require("express")

const { verifyUser } = require("../controllers/user.controller")
const { addProduct, fetchProduct } = require("../controllers/productController")


const router = express.Router()

router.post("/addproduct", verifyUser, addProduct  )
router.get("/fetchproduct", verifyUser, fetchProduct )


module.exports = router