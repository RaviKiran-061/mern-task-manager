const {Schema, model} = require('mongoose');


const TaskSchema = new Schema({
    title: String,
    description:  String,
    status: String,
    userId: String,
    priority: String,
});

const Task = model('Task', TaskSchema);

module.exports = Task;