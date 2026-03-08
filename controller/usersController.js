const { get } = require('../routes/usersRoutes')
const db=require('../utils/Database')

const addEntries=(req,res)=>{
const {name,email}=req.body
const insertQuery=`INSERT INTO users(name,email)VALUES(?,?)`
db.execute(insertQuery,[name,email],(err)=>{
    if(err){
        console.log(err.message)
        res.status(500).send(err.message)
        db.end()
        return
    }
    console.log("Values has been added to the database")
    res.status(200).send(`User with name: ${name} added successfully`)
})
}
const getDetails=(req,res)=>{
    const getQuery=`Select * from users`
    db.execute(getQuery,(err,result)=>{
        if(err){
            console.log(err.message)
            res.status(500).send(err.message)
            db.end()
            return
        }
        if(result.length===0){
            res.status(404).send("No users")
            return
        }
        res.send(result)
    })
}
module.exports={
    addEntries,
  getDetails
}