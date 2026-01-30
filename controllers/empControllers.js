// Create Emmployee

const createEmployee = (req, res) => {
    const { emp_id, emp_name, emp_email, emp_age } = req.body;

    const sql = "insert into employee(emp_id , emp_name , emp_email , emp_age) values(? , ? , ? , ?)" // confused about '?' this works as a placeholder in sql.

    db.query(sql, [emp_id, emp_name, emp_email, emp_age], (err, data) => {
        if (err) {
            console.log(err)
            return res.status(500).json({ message: "Internal server error" })
        } else {
            return res.status(201).json({
                emp_id,
                emp_name,
                emp_email,
                emp_age
            })
        }
    })


};

// Get all employee
const getEmployee = (req, res) => {
    const sql = "select * from employee"

    db.query(sql, (err, data) => {
        if (err) {
            console.log(err)
            return res.status(500).json({ message: "Internal server problem" })
        }
        else {
            res.status(200).json(data)
        }
    })
}; 

// Get single employee 
const singleEmployee = (req, res) => {

    const id = req.params.id;
    const sql = "select * from employee where emp_id = ?";

    db.query(sql, [id], (err, data) => {
        if (err) {
            console.log(err)
            return res.status(500).json({ message: "Internal server error" })
        }
        else {
            res.status(200).json(data);
        }
    })

};

// Update Employee 
const updateEmployee = (req , res)=>{
    const id = req.params.id;
    const {emp_name, emp_email, emp_age} = req.body;
    const sql = "update employee set emp_name = ? , emp_email = ? , emp_age = ? where emp_id = ?";

    db.query(sql ,[emp_name, emp_email, emp_age, id], (err , data)=>{
        if(err){
            console.log(err)
            return res.status(500).json({message:"Internal server error"})
        }
        if(data.affectedRows === 0){
            return res.status(404).json({message:"Employee not found"})
        }
        else{
            res.status(200).json({message: `${id} is updated successfully`})
        }
    })
};

// delete single employee
const deleteEmployee = (req ,res)=>{
    const id = req.params.id;
    const sql = "delete from employee where emp_id = ?"

    db.query(sql , [id] , (err , data)=>{
        if(err){
            console.log(err)
            return res.status(500).json({message:"Internal server error"})
        }
        else{
            res.status(200).json({message:`${id} is deleted successfully`})
        }
    })
};

module.exports = {createEmployee , getEmployee , singleEmployee , updateEmployee , deleteEmployee}