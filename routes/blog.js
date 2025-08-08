const  {Router} = require('Express')
const multer = require('multer');
const blog =  require('../model/blog');
const Comment =  require('../model/Comment');
const path = require('path');
const fs = require('fs');
const user = require('../model/user')

const routes = Router();

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadPath = path.join(__dirname, '../public/uploads');
    
        if (!fs.existsSync(uploadPath)) {
          fs.mkdirSync(uploadPath, { recursive: true }); // ✅ auto-create if missing
        }
    
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + file.originalname
      cb(null, uniqueSuffix);
    }
  });
  
const upload = multer({ storage: storage });

routes.get('/',(req,res) => {
    res.render('home')
})

routes.get('/addblog',(req,res) => {
    res.render('addBlog')
})

routes.post('/uploads',upload.single('image'), async (req, res) => {
    const { title, body } = req.body;
    const file = req.file;
    
    if (!file) {
      return res.status(400).json({ error: 'Image file is required' });
    }

    await blog.create({
        title, 
        body,
        createdBy: req.user._id,
        coverImgUrl: `/uploads/${file.filename}`,
    });

    return res.redirect('/');
})

routes.get('/:id',async (req,res)=> {
    const Blog = await blog.findById(req.params.id).populate("createdBy");
    const comments = await Comment.find({ blogId: req.params.id }).populate(
        "createdBy"
      );
    //   console.log(cmts);
    return res.render("blog", {
        user: req.user,
        Blog,
        comments
    });
})

routes.post('/comment/:id', async (req,res)=> {
    console.log("in creation of comments")
    console.log(req.body.content,req.params.id, req.user._id,)
   await Comment.create({
    content: req.body.content,
    blogId: req.params.id,
    createdBy: req.user._id,
   })
   return res.redirect(`/blog/${req.params.id}`);
})

module.exports = routes;