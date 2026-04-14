const express = require('express')
const router = express.Router()

const EmployeeController= require('../controllers/EmployeeController')
const Employee= require('../models/Employee')

router.post('/add-emp',EmployeeController.createEmployee)
router.get('/allemployees',EmployeeController.getEmployees)
router.get('/employee/:id',EmployeeController.singleEmployee)
router.put('/update/:id',EmployeeController.updateEmployee)
router.delete('/delete/:id',EmployeeController.deleteEmployee)

module.exports=router;