const mysql2 = require('mysql2');

const db = mysql2.createConnection({
    host : 'localhost' ,
    user : 'root' ,
    password : 'lavidpro124' ,
    database : 'it'
})

db.connect((err)=>{
    if(err){
        console.log("Database connection error")
    }
    else{
        console.log("Database connected")
    }
});

module.exports = db;
