const express = require('express');
const authRouter = require('./route/auth.route');
const getUserRouter = require('./route/get_user.route');
const cookieParser = require('cookie-parser');

const app = express();

app.use(express.json());
app.use(cookieParser());

// routers
app.use('/api/auth', authRouter);
app.use('/api/user', getUserRouter);


module.exports = app;