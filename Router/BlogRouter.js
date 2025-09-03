const { Router } = require('express');
const blogRouter = Router();
const multer = require('multer');
const createNewBlog = require('../Model/NewBlogSchema');
const createNewComment = require('../Model/NewCommentSchema');

const getAllUser = require('../Model/NewUserSchema');


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        return cb(null, "./Public/Image/");
    },
    filename: function (req, file, cb) {
        const createName = Date.now() + '-' + Math.round(Math.random() * 1E9)
        return cb(null, createName + file.originalname);
    }
});

const upload = multer({ storage });


blogRouter.get('/createblog', function (req, res) {
    return res.render('AddBlog');
});

blogRouter.post('/createblog', upload.single('img'), async function (req, res) {
    const { title, body } = req.body;
    const ImageFile = req.file;
    const getToken=req.cookies['token'];
    if(getToken != undefined){
    const getUser = await getAllUser.findOne({ token: getToken });
    console.log(" user ", getUser);

    await createNewBlog.create({
        title,
        body,
        blogImage: "/Image/"+ImageFile.filename,
        blogCreateBy: getUser._id,
        blogCreateByImage: getUser.profileImage,
        token:req.cookies['token']

    });
    return res.redirect('/');
}
else {
    return res.redirect('/user/SignIn');
}
});


blogRouter.get('/blogview/:id', async function (req, res) {
    const getBlogId = req.params.id;
const getCommentById=await createNewComment.find({blogId:getBlogId});
// console.log(" get Comment ", getCommentById);
    const getBlog = await createNewBlog.findOne({ _id: getBlogId });
    console.log("My blog ",getBlog);
    return res.render('BlogView', { getBlog,getCommentById });
});


blogRouter.post('/comment/:id', async function (req, res) {
    const blogId = req.params.id;
    const { comment } = req.body;
    // console.log(comment);
    const getToken = req.cookies['token'];
    if(getToken != undefined){
        const getUserDetail = await getAllUser.findOne({ token: getToken });
        console.log(" My User Detail ",getUserDetail);
    
        await createNewComment.create({
            comment,
            blogId,
            commentByName: getUserDetail.fullName,
            commentByImage: getUserDetail.profileImage,
            commentById: getUserDetail._id
        })
        return res.redirect(`/blog/blogview/${blogId}`);

    }
    else{
        return res.redirect('/user/SignIn');
    }
})


module.exports = blogRouter;