const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

require('./database');
const app = express();

const userRouter = require('./routes/userRoutes');
const taskRouter = require('./routes/taskRoutes');

app.use(
    cors({
        origin: ['http://localhost:5173'],
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        credentials: true
    })
);

app.use(cookieParser());
app.use(express.json());

app.use('/api/user', userRouter);
app.use('/api/task', taskRouter);

app.use('/api', (req, res) => {
    res.status(200).json({message: 'Hi from express server.'});
});


app.listen(3000, ()=> console.log('Server is running on port 3000'));