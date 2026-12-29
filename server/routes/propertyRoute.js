const {create,delet, update, updateMine, status, get, getAll, getSingle, getMyProperties}=require("../controllers/propertyConstroller")
const { requireAdmin, optionalAuthenticatedUser, requireAuthenticatedUser } = require("../helper/adminSession")
const express=require("express")

const propertyRoute= express.Router()

propertyRoute.post("/create",optionalAuthenticatedUser,create)

propertyRoute.get("/mine",requireAuthenticatedUser,getMyProperties)
propertyRoute.patch("/mine/:id",requireAuthenticatedUser,updateMine)

propertyRoute.get("/getproperty",get)

propertyRoute.get("/getproperty/:id",getSingle)

propertyRoute.get("/getall",requireAdmin,getAll)

propertyRoute.delete("/delete/:id",requireAdmin,delet)

propertyRoute.patch("/update/:id",requireAdmin,update)

propertyRoute.patch("/status/:id",requireAdmin,status)



module.exports=propertyRoute
