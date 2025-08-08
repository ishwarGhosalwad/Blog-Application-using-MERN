const  {Router} = require('Express')
const User =  require('../model/user');
const { createForTheUSer } = require('../services/auth');

const routes = Router();

routes.get('/signin',(req,res) => {
    res.render('signin');
})

routes.get('/signup',(req,res)=> {
    res.render('signup');
})

routes.get('/logout', (req, res) => {
    res.clearCookie("token");
    res.redirect('/user/signin');
});

routes.post('/signin', async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.render("signin", {
                error: "Incorrect email or password"
            });
        }

        // 2. Validate password
        const isValid = user.validatePassword(password);
        if (!isValid) {
            return res.render("signin", {
                error: "Incorrect email or password"
            });
        }

        // 3. Generate token (assuming you have a function for that)
        const token = createForTheUSer(user); // This function should return a JWT or session token

        // 4. Set cookie and redirect
        res.cookie("token", token);  // Set the token in a cookie
        return res.redirect('/');    // Redirect to home after successful login

    } catch (err) {
        console.error("Login Error:", err);
        return res.render("signin", {
            error: "Something went wrong. Try again."
        });
    }
});


routes.post('/signup', async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        await User.create({
            fullName,
            email,
            password,
        });

        return res.redirect('/');
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).send('Internal Server Error');
    }
});


module.exports = routes;