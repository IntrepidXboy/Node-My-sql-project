const express = require('express')
const router = express.Router();
const db = require('../config/db');
const {createEmployee , getEmployee , singleEmployee , updateEmployee , deleteEmployee} = require('../controllers/empControllers')

// post all employee data
router.post('/', createEmployee)

// Get all employee data :-
router.get('/', getEmployee)

// Get single employee data
router.get('/:id', singleEmployee)

// Delete single employee:-

router.delete('/:id' , deleteEmployee)

// Update single employee:-
router.put('/:id' , updateEmployee)

module.exports = router;
