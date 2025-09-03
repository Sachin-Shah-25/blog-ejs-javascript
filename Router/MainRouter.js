const express = require('express');
const mainRouter = express.Router();
const flask = require('express-flash');
const create_New_User = require('../Model/NewUserSchema');
const createToken = require('../Authen/CreateToken');
const createNewUser = require('../Model/NewUserSchema');
const multer=require('multer');



const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        return cb(null, "./Public/UserImage/");
    },
    filename: function (req, file, cb) {
        const createName = Date.now() + '-' + Math.round(Math.random() * 1E9)
        return cb(null, createName + file.originalname);
    }
});
const upload=multer({storage});
mainRouter.get('/signup', function (req, res) {
    return res.render('SignUp');
});
mainRouter.post('/signup',upload.single('img'), async function (req, res){
    const { fullName, email, password } = req.body;
    const getUserImage=req.file;
    console.log(getUserImage);
    
    // req.flash("success_msg","Hello"); 
    try {
        console.log('!');
        const getToken = createToken(req.body);
        console.log('2');
        await create_New_User.create({
            fullName,
            email,
            password,
            token: getToken,
            profileImage:"/UserImage/"+getUserImage.filename
        });
        res.cookie('token', getToken);
        // req.flash("Success","Account Created!");
        return res.render('message', { "Success": "Account Created" });

    }
    catch {
        return res.render('message');

    }

});
mainRouter.get('/message', function (req, res) {
    return res.render('message');
})
mainRouter.get('/home', function (req, res) {
    req.flash('success_msg', 'Flash message added successfully!');
    return res.redirect('/');
});

mainRouter.get('/signin', function (req, res) {

    return res.render('signin');
});
mainRouter.post('/signin', async function (req, res) {
    const { email, password } = req.body;
    const checkUserDetailAndGetToken = await createNewUser.checkPassword(email, password);
    if (!checkUserDetailAndGetToken) throw new Error("User Not Found ");
    res.cookie('token', checkUserDetailAndGetToken)
    return res.redirect('/');
});

mainRouter.get('/logout',function(req,res){
console.log("Logout");
    return res.clearCookie('token') .redirect('/');
});

mainRouter.post('/setprofile',upload.single('userImage'),async function(req,res){
    const myImageFile=req.file;
    const ImageFile = req.file;
    const getUser = await createNewUser.findOne({ token: req.cookies['token'] });
    console.log("First ",getUser);
    getUser.profileImage="/UserImage/"+ImageFile.filename;
    console.log("MyImage",getUser);

    const setProf="/UserImage/"+ImageFile.filename;
    console.log("get Path ",setProf);
    req.flash("Success",setProf);
    return res.redirect('/user/signup');
});

module.exports = mainRouter;