const express=require("express")
const busesRoute=express.Router()
const busesController=require('../controller/busesController')

busesRoute.get("/available/:seats",busesController.getSeats)
busesRoute.post("/",busesController.addBus)

module.exports=busesRoute