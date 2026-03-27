const productModel = require("../models/product.model")


const addProduct = async(req, res)=>{

    const {productName, texture, design, company, location, price } = req.body

   try {
     const product = await productModel.create({productName, texture, design, company, location, price, createdBy:req.user.id})
     res.status(201).send({
        message: "Product created successfully",
        data: product
     })

    } catch (error) {
        console.log(error.message)
        res.status(401).send({
            message: "Product fails to create"
        })
    
   }

}

const fetchProduct = async(req, res)=>{

    try {

        const product = await productModel.find().populate("createdBy", "email")
        const {id, role} = req.user
        if(role !== "admin"){
            res.status(401).send({
                message: "Forbidden request"
            })
            return
        }
        res.status(200).send({
            message: "Products fetch successfully",
            product
        })
        
    } catch (error) {
        console.log(error)
        res.status(403).send({
            message: "Access denied"
        })
    }
}

module.exports = {
    addProduct,
    fetchProduct
    }