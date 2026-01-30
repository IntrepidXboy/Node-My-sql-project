const express= require('express');
const router = express.Router();
const db = require('../config/db')

const {createData , getData , singleData , updateData , deleteData} = require('../controllers/taskControllers')

router.post('/' , createData);
router.get('/' , getData)
router.get('/:id' , singleData)
router.put('/:id' , updateData)
router.delete('/:id' , deleteData)

module.exports = router;