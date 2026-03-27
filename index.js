const express = require("express")
const app = express()
const mongoose = require("mongoose")

app.use(express.urlencoded({ extended: true }));
app.use(express.json())

const ejs = require("ejs")
app.set("view engine", "ejs")

const dotenv = require("dotenv")
dotenv.config()

const userRouter = require("./routers/userRouter")
app.use("/api/v1", userRouter)

const productRouter = require("./routers/productRoute")
app.use("/api/v1", productRouter)


mongoose.connect(process.env.DATABASE_URI)
// .then(()=>{
//   console.log("Database connected successful")
// }
// )
// .catch((error)=>{
//   console.log("Database failed to connect")
//   console.log(error.message)
// })
try {
  console.log("database connected suceesfully")
  
} catch (error) {
  console.log("failed to connect")
  console.log(error.message)
  
}
let newProducts = [
  {
    name: "Classic Cotton T-Shirt",
    texture: "Soft cotton",
    design: "Plain round neck",
    quality: "High",
    company: "Nike",
    location: "USA",
    price: "$25"
  },
  {
    name: "Slim Fit Jeans",
    texture: "Denim",
    design: "Slim fit",
    quality: "High",
    company: "Levi's",
    location: "USA",
    price: "$60"
  },
  {
    name: "Hooded Sweatshirt",
    texture: "Fleece",
    design: "Hood with front pocket",
    quality: "Very High",
    company: "Adidas",
    location: "Germany",
    price: "$55"
  },
  {
    name: "Polo Shirt",
    texture: "Cotton pique",
    design: "Short sleeve with collar",
    quality: "High",
    company: "Puma",
    location: "Germany",
    price: "$40"
  },
  {
    name: "Formal Shirt",
    texture: "Silk blend",
    design: "Long sleeve button-down",
    quality: "Premium",
    company: "Hugo Boss",
    location: "Italy",
    price: "$120"
  },
  {
    name: "Ankara Gown",
    texture: "Wax cotton",
    design: "Traditional African pattern",
    quality: "High",
    company: "Vlisco",
    location: "Netherlands",
    price: "$80"
  },
  {
    name: "Casual Shorts",
    texture: "Polyester",
    design: "Elastic waist",
    quality: "Medium",
    company: "H&M",
    location: "Sweden",
    price: "$20"
  },
  {
    name: "Leather Jacket",
    texture: "Genuine leather",
    design: "Zipper front",
    quality: "Premium",
    company: "Zara",
    location: "Spain",
    price: "$150"
  },
  {
    name: "Office Blazer",
    texture: "Wool blend",
    design: "Single button",
    quality: "High",
    company: "Marks & Spencer",
    location: "UK",
    price: "$130"
  },
  {
    name: "Summer Dress",
    texture: "Chiffon",
    design: "Floral pattern",
    quality: "High",
    company: "Forever 21",
    location: "USA",
    price: "$45"
  },
  {
    name: "Track Pants",
    texture: "Poly-cotton",
    design: "Side stripe",
    quality: "High",
    company: "Under Armour",
    location: "USA",
    price: "$50"
  },
  {
    name: "Traditional Agbada",
    texture: "Aso-oke",
    design: "Embroidered neckline",
    quality: "Premium",
    company: "Deola Sagoe",
    location: "Nigeria",
    price: "$300"
  },
  {
    name: "Winter Coat",
    texture: "Wool",
    design: "Long coat",
    quality: "Very High",
    company: "Burberry",
    location: "UK",
    price: "$500"
  },
  {
    name: "Sports Jersey",
    texture: "Mesh fabric",
    design: "Printed logo",
    quality: "High",
    company: "Nike",
    location: "USA",
    price: "$70"
  },
  {
    name: "Casual Skirt",
    texture: "Cotton",
    design: "A-line",
    quality: "Medium",
    company: "Uniqlo",
    location: "Japan",
    price: "$35"
  },
  {
    name: "Tank Top",
    texture: "Ribbed cotton",
    design: "Sleeveless",
    quality: "Medium",
    company: "Calvin Klein",
    location: "USA",
    price: "$30"
  },
  {
    name: "Pyjama Set",
    texture: "Soft cotton",
    design: "Button-up top",
    quality: "High",
    company: "Victoria’s Secret",
    location: "USA",
    price: "$65"
  },
  {
    name: "Denim Jacket",
    texture: "Denim",
    design: "Button front",
    quality: "High",
    company: "Wrangler",
    location: "USA",
    price: "$90"
  },
  {
    name: "Corporate Trousers",
    texture: "Wool blend",
    design: "Straight cut",
    quality: "High",
    company: "Zegna",
    location: "Italy",
    price: "$140"
  },
  {
    name: "Beach Wear",
    texture: "Lycra",
    design: "Two-piece set",
    quality: "High",
    company: "Rip Curl",
    location: "Australia",
    price: "$75"
  }
]



// app.get("/products", (req, res)=>{

//     res.send(clothingProducts)
// })

app.get("/products", (req, res) => {

  res.render("products", { newProducts })

})
app.get("/addproduct", (req, res) => {
  res.render("addProducts")

})
app.post("/addproduct", (req, res) => {
  //const {name, design, company, location, price, quality} = req.body
  const realProduct = {
    name: req.body.name,
    design: req.body.design,
    company: req.body.company,
    location: req.body.location,
    price: req.body.price,
    quality: req.body.quality
  }

  newProducts.push(realProduct)
  res.render("products", { newProducts })
})

app.post("/delete/:id", (req, res) => {

  // console.log(req.params.id)
  const { id } = req.params
  // console.log(id)
  newProducts.splice(id, 1)
  res.render("products", { newProducts })


})

app.get("/editProduct/:id", (req, res) => {

  res.render("editProduct")

})
app.post("/editProduct/:id", (req, res) => {
  const { id } = req.params
 // console.log(id)

 // const {name, design, company, location, price, quality} = req.body
  const editProduct = {
    name: req.body.name,
    design: req.body.design,
    company: req.body.company,
    location: req.body.location,
    price: req.body.price,
    quality: req.body.quality

  }
  newProducts.splice(id,1,editProduct)
  res.render("products", {newProducts})


})



let PORT = process.env.PORT
app.listen(PORT, (error) => {

  if (error) {
    console.log(error)
  }
  else {
    console.log(`Server is listening at port ${PORT}`)
  }
})




