const db=require('../utils/Database')

const getSeats=(req,res)=>{
    const {seats}=req.params
    const getSeatQuery=`Select * from buses where available_seats>?`
    db.execute(getSeatQuery,[seats],(err,result)=>{
        if(err){
            console.log(err.message)
            res.status(500).send(err.message)
            db.end()
            return
        }
        if(result.length===0){
            res.status(404).send("No available seats")
            return
        }
         res.status(200).send(result)
    })
    
}

const addBus=(req,res)=>{
const {bus_name,total_seats,available_seats}=req.body
const insertQuery=`INSERT INTO buses(bus_name,total_seats,available_seats)VALUES(?,?,?)`
db.execute(insertQuery,[bus_name,total_seats,available_seats],(err)=>{
    if(err){
        console.log(err.message)
        res.status(500).send(err.message)
        db.end()
        return
    }
    console.log("Values has been added to the database")
    res.status(200).send(`Bus details has been added successfully`)
})
}

module.exports={
    getSeats,addBus
}