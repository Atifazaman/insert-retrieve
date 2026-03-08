const express= require('express')
const app=express()
const db=require("./utils/Database")
const userRoute=require("./routes/usersRoutes")
const busesRoute=require("./routes/busesRoutes")


app.use(express.json())
app.use("/users",userRoute)
app.use("/buses",busesRoute)


app.listen(3000,()=>{
    console.log("Server is running")
})