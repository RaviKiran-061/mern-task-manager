const Joi = require("joi");
const Task = require('../models/task');

// validation
const taskSchema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    status: Joi.string().required(),
    userId: Joi.string().required(),
    priority: Joi.string().required(),
});


const addNewTask = async (req, res) => {
    const {title, description, status, userId, priority} = await req.body;

    const { error } = taskSchema.validate({title, description, status, userId, priority});

    if(error){
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }

    try {

        const newlyCreatedTask = await Task.create({
            title,
            description,
            status,
            userId,
            priority,
        });

        if(newlyCreatedTask) {
            return res.status(200).json({
                success: true,
                message: "Task created successfully."
            });
        } else {
            return res.status(400).json({
                success: false,
                message: 'Oops! something went wrong. Please try again.'
            });
        }
        
    } catch (error) {
        console.log(error)

        return res.status(500).json({
            success: false,
            message: 'Some error occured.'
        });
    }
}


const  getAllTasks = async (req, res) => {
    const { id } = req.params;
    try {
        const extractAllTasksById = await Task.find({userId: id});

        if(extractAllTasksById) {
            return res.status(200).json({
                success: true,
                taskList: extractAllTasksById,
            });
        } else {
            return res.status(400).json({
                success: false,
                message: 'OOps! something went wrong.'
            });
        }
        
    } catch (error) {
        console.log(error)

        return res.status(500).json({
            success: false,
            message: 'Some error occured.'
        });
    }
}

const  updateTask = async (req, res) => {
    const { title, description, status, priority, userId, _id} = await req.body;
    try {
        const updateTask = await Task.findByIdAndUpdate(
            { _id },
            {
                title,
                description,
                status,
                priority,
                userId,
            },
            { new: true }
        );

        if(updateTask){
            return res.status(200).json({
                success: true,
                message: 'Task updated successfully.'
            });
        } else {
            return res.status(400).json({
                success: false,
                message: 'OOps! something went wrong.'
            });
        }

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: 'Some error occured.'
        });
    }
}

const  deleteTask = async (req, res) => {
    const { id } = req.params;
    try {
        if(!id) {
            return res.status(400).json({
                success: false,
                message: 'Task ID is required.'
            });
        } 
        
        const deleteTask = await Task.findByIdAndDelete(id);
        if(deleteTask) {
            return res.status(200).json({
                success: true,
                message: 'Task deleted successfully.'
            });
        } else {
            return res.status(400).json({
                success: false,
                message: 'OOps! something wrong happened.'
            });
        }
    } catch (error) {
        console.log(error)

        return res.status(500).json({
            success: false,
            message: 'Some error occured.'
        });
    }
}


module.exports = { addNewTask, getAllTasks, deleteTask, updateTask };