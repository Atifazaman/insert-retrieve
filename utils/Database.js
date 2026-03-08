const mysql=require('mysql2')
const connection=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"aaaa",
    database:"students"
})

const userTableQuery=`CREATE TABLE IF NOT EXISTS users(id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(25),email VARCHAR(30))`
const busesTableQuery=`CREATE TABLE IF NOT EXISTS buses(id INT AUTO_INCREMENT PRIMARY KEY, bus_name VARCHAR(25),total_seats INT,available_seats INT)`

Promise.all([
    connection.execute(userTableQuery),
    connection.execute(busesTableQuery)
])
.then(()=>{
    console.log("Tables have been created")
})
.catch((err)=>{
    console.log(err)
})


    


module.exports=connection