const express=require("express")
const usersRoute=express.Router()
const userController=require("../controller/usersController")

usersRoute.post("/",userController.addEntries)
usersRoute.get("/",userController.getDetails)

module.exports=usersRoute