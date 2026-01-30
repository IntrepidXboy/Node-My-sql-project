const mysql2 = require('mysql2');

const db = mysql2.createConnection({
    host : "localhost" , 
    user : "root",
    password: "lavidpro124",
    database : "task_db"
})

db.connect((err)=>{
    if(err){
        console.log("Database Connection Error")
    }
    else{
        console.log("Database connected")
    }
})

module.exports = db;