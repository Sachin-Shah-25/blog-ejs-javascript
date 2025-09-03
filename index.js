const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');

const mainRouer=require('./Router/MainRouter');
const blogRouter=require('./Router/BlogRouter');
const getAllBlogs=require('./Model/NewBlogSchema');
const mongoose=require('mongoose');
const cookieParser=require('cookie-parser');

const app = express();

app.use(express.urlencoded({extended:false}));
app.set('view engine', 'ejs');
app.set('Views',path.resolve('./Public'));
app.use(express.static('./Public'));
app.use(cookieParser());
mongoose.connect("mongodb://127.0.0.1/AllBlog").then(()=>{
    console.log("Database Conncted");
})
app.use(session({
  secret: 'your_secret_key',
  resave: false,
  saveUninitialized: true,
}));

app.use(flash());

app.use((req, res, next) => {
  res.locals.success_msg = req.flash('success_msg');
  res.locals.error_msg = req.flash('error_msg');
  next();
});

// app.use('/',function(req,res,next){

// });
app.use('/user',mainRouer);
// app.use('/blog/comment',(req,res,next)=>{
// const getToken=req.cookies['token'];
// if(getToken== undefined) {
//   req.flash("error_msg","Account Not Found Please Login Again! ");
//   return res.redirect('/user/signin');
// }
// console.log(getToken);
//   next();
// })
app.use('/blog',blogRouter);

app.get('/flash', (req, res) => {
  req.flash('success_msg', 'Flash message added successfully!');
  res.redirect('/');
});

app.get('/', async (req, res) => {
  const getToken=req.cookies['token'];
  console.log("Find tolken ", getToken);
  const getBlogs=await getAllBlogs.find();
  console.log(getBlogs);
  if(Array.from(getBlogs).length>0  ){
    if(getToken != undefined){
      console.log("Find  ", getToken);
      const getUserImage=await getAllBlogs.findOne({token:getToken});
      const getImage=getUserImage.blogCreateByImage;
     return res.render('home',{getBlogs,getImage}); 
     
    }
    // console.log(getBlogs, getImage);
    return res.render('home',{getBlogs}); 
  }
  else {
   return res.render('home'); 

  }
});



// Start the server
const PORT = 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
