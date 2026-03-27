const express = require("express")
const { createUser, getUser, deleteUser, login, verifyUser } = require("../controllers/user.controller")
const router = express.Router()

router.post("/signup", createUser)
router.get("/getuser", verifyUser, getUser)
router.delete("/deleteuser/:id", deleteUser)
router.post("/login", verifyUser, login)


module.exports= router





















// const express = require("express")
// const { createUser } = require("../controllers/user.controller")
// const router = express.Router()

// router.post("/signup", createUser)

// module.exports= router