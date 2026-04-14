const Employee=require('../models/Employee')
const createEmployee=async(req,res)=>{
    try{
        const {name,email,password} = req.body;
        const employee=new Employee({
            name,
            email,
            password
        })
        await employee.save();
        res.status(201).json({
            message: "Employee created successfully",
            employee
        });
    }
    catch(error){
        console.log("Error Occured");
    }
}


const getEmployees=async(req,res)=>{
    try{
        const employees=await Employee.find();
        res.status(200).json(employees);
    }
    catch(error){
        console.log("Error occured : ",error)
        res.status(500).json({message:"server error"})
    }
}


const singleEmployee=async(req,res)=>{
    try{
        const employee = await Employee.findById(req.params.id);
        if(!employee){
            return res.status(404).json({message:"Employee not found"})
        }
        res.status(200).json(employee)
    }
    catch(error){
        console.error("there is an error",error)
        res.status(500).json({message: "server error"})
    }
}



const updateEmployee=async(req,res)=>{
    try{
        const{name,email,password}=req.body;
        const myEmployee=await Employee.findByIdAndUpdate(req.params.id,{name,email,password})
        if(!myEmployee){
            res.status(404).json({message:"Employee not found"});
        }
        res.status(200).json(myEmployee)
    }
    catch(error){
        console.error('there is an error: ', error)
        res.status(500).json({message:"Server error"})
    }
}



const deleteEmployee =async(req,res)=>{
    try{
        const employee=await Employee.findByIdAndDelete(req.params.id);
        if(!employee){
            res.status(404).json({message: "no employee found"})
        }
        res.status(200).json({message:"Employee deleted Succesfully"})
    }
    catch(error){
        console.error("Error Occured",error);
        res.status(500).json({message:"Error Occured"})
    }
}

module.exports= { createEmployee , getEmployees, singleEmployee, updateEmployee, deleteEmployee } 