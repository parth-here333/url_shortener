const express = require('express');

const path = require('path');

const cookieParser = require('cookie-parser');      // cookie parsing

const urlRoutes = require('./routes/urlRoutes');

const session = require("express-session");         // session creation

const authRoutes = require("./routes/authRoutes");  //auth routes

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(cookieParser());       //cookie 

app.use(                         //session middleware
    session({
        secret: "my-secret-key",
        resave: false,
        saveUninitialized: true,
    })
);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/', urlRoutes);

app.use("/auth", authRoutes);


module.exports = app;