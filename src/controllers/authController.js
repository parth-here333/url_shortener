const bcrypt = require("bcrypt");
const { createUser, getUserByEmail } = require("../model/userModel");
const jwt = require("jsonwebtoken");

async function signup(req,res){

    const {
        name,
        email,
        password
    } = req.body;

    const hashedPassword =
        await bcrypt.hash(
            password,
            10
        );

    const user =
        await createUser(
            name,
            email,
            hashedPassword
        );

    //res.send("Sign in succes!");
    res.redirect("/");
}

async function login(req, res) {

    const { email, password } = req.body;

    const user = await getUserByEmail(email);

    if (!user) {
        return res
            .status(401)
            .send("Invalid Credentials");
    }

    const isMatch = await bcrypt.compare(
            password,
            user.password
        );

    if (!isMatch) {
        return res
            .status(401)
            .send("Invalid Credentials");
    }

    const token = jwt.sign({
        id: user.id,
        name: user.name,
        email: user.email
        },
        process.env.JWT_SECRET,{
            expiresIn: "1h"
        }
    );
    res.json({
        token
    });
    // res.redirect("/dashboard");
}

async function logout(req, res) {

    req.session.destroy((err) => {

        if (err) {
            return res
                .status(500)
                .send("Logout Failed");
        }

        res.clearCookie("connect.sid");

        res.redirect("/auth/login");
    });
}

module.exports = {
    signup,
    login,
    logout
};