const express=require('express');
const app=express();
const path=require('path');
const flash=require('connect-flash');
const session=require('express-session');
const cookieParser = require('cookie-parser');
const router=require('./Router/mainRouter');
const bodyParser=require('body-parser');

app.use(bodyParser.json());
app.set('view engine','ejs');
app.set(express.urlencoded({extended:false}));
app.set('View',path.resolve('./View'));
app.use(express.static('./Public'));
app.use(cookieParser());
app.use('/img',router);

app.use(session({
    secret:"NoKey",
    resave:false,
    saveUninitialized:true
}));
app.use(flash());

app.use('/user',function(req,res,next){
 
    next();
});

app.get('/',function(req,res){
    // return res.render('Home',{"Page":"PageFound"});
    return res.render('Home');
});

app.get('/user/signup',function(req,res){
    res.locals.a=req.flash('a');
    res.locals.b=req.flash('b');
    return res.render('SignUp');
});
app.get('/user/jquery',function(req,res){

     res.json({"message":"Jquery Data Found "});
})
app.post('/user/jquery',function(req,res){
    // const {Name,email}=req.body;
    // console.log("Dta found ");
    // Name= "My Name Is : "+Name;
    // email="My Email Is : "+email;
    // res.json({"message":{Name:Name,email:email}});
    console.log(req.body);
    res.json({"message":"kjf"});
})
app.post('/user/signup',function(req,res){
   
    // res.locals.b=req.flash('b');
    // req.flash('a',`<div class="alert alert-success" role="alert">
    //        <span>Account Ban Gya Hai Aage Badh Jaa</span>
    //       </div>`);
    req.flash('a',`<div class="modal-dialog modal-sm" onclick="myfun()" ><script>  function myfun(){
        console.log("Hello Word " );
        };
        console.log(window);
        console.log(document.querySelector('.modal-sm'));
        document.querySelector('.modal-sm').addEventListener('click',function(){
        console.log("You Click ")});
        console.log("Scrpt");
        </script> <h1>Thanks For Creating Account </h1></div>`);
    // req.flash('b',`<div class="alert alert-danger" role="alert">
    //            <span>Error Hai Bhai </span>
    //            </div>`);
    return res.redirect('/user/signup');
});





app.listen(5000,function(){
    console.log(" server Started At : ",5000);
})