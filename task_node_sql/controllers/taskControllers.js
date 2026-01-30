const db = require('../config/db');


const createData = (req, res) => {
    const { title, description, status, created_at } = req.body;

    const sql = "INSERT INTO tasks(title, description, status, created_at) VALUES(?, ?, ?, ?)";

    db.query(sql, [title, description, status, created_at], (err, data) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ message: "Internal Server error", error: err.sqlMessage });
        } else {
            return res.status(201).json({
                title,
                description,
                status,
                created_at
            });
        }
    });
};


const getData = (req, res) => {
    const sql = "select * from tasks";

    db.query(sql, (err, data) => {
        if (err) {
            console.log(err)
            return res.status(500).json({ message: "Internal server error" })
        }
        else {
            return res.status(200).json(data)
        }
    })
};

const singleData = (req, res) => {
    const id = req.params.id;
    const sql = "select * from tasks where id = ?"

    db.query(sql, [id], (err, data) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ message: "Internal server error" })
        }
        else {
            return res.status(200).json(data)
        }
    })
};

const updateData = (req, res) => {
    const id = req.params.id;
    const { title, description, status, created_at } = req.body;
    const sql = "update tasks set title = ? , description = ? , status = ? , created_at = ? where id = ?"

    db.query(sql, [title, description, status, created_at, id], (err, data) => {
        if (err) {
            console.log(err)
            return res.status(500).json({ message: "Internal server error" })
        }
        if (data.affectedRows === 0) {
            return res.status(404).json({ message: "data not found" })
        }
        else {
            res.status(200).json({ message: `${id} data is updated successfully` })
        }
    })
};

const deleteData = (req, res) => {
    const id = req.params.id;
    const sql = "delete from tasks where id = ?"

    db.query(sql, [id], (err, data) => {
        if (err) {
            console.log(err)
            return res.status(500).json({ message: "Internal server error" })
        }
        else {
            return res.status(200).json({ message: `${id} data is deleted successfully` })
        }
    })
}

module.exports = { createData, getData, singleData, updateData, deleteData }