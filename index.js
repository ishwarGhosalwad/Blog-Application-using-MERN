const Express = require('express');
const path = require('path');
const userRoute = require('./routes/user');
const userBlog = require('./routes/blog');
const blog =  require('./model/blog');
const app = Express();
const PORT = 8000;
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const { checkForValidCookie } = require('./middleware/auth');

// app.use('/uploads', Express.static('public/uploads'));
app.use(Express.static(path.resolve("./public")));
app.use(Express.urlencoded({ extended: false }));
app.use(cookieParser())
app.use(checkForValidCookie("token"))
app.set('view engine', 'ejs');
app.set('views',path.resolve('./views'))
mongoose.connect('mongodb://127.0.0.1:27017/blogify').then(() => {
    console.log("MongoDb connected");
})
// app.use((req, res, next) => {
//   res.locals.user = req.user; // Make user available in all views
//   console.log("userData", req.user);
//   next();
// });

app.get('/', async (req,res) => {
    const blogData = await blog.find({}).sort({ createdAt: -1 });
    res.render('home',{
        blog : blogData,
        user: req.user,
    });
})

app.use('/user',userRoute);
app.use('/user/blog',userBlog)

app.listen(PORT, () => {
    console.log(`Serve started at ${PORT}`)
})

