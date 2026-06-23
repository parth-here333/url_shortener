const express = require('express');
require("dotenv").config();
const pool = require("./src/config/db");
const app = require('./src/app');

pool.query("SELECT NOW()")
    .then((res) => {
        console.log("Database Connected ✅");
        console.log(res.rows[0]);
    })
    .catch((err) => {
        console.log(err.message);
    });

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

