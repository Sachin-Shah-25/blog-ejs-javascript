const {Router}=require('express');
const router=Router();
const multer=require('multer');




const storage=multer.diskStorage({
    destination:function(req,file,cb){
        return cb(null,'./Public/Image/');
    },
    filename:function(req,file,cb){

        return cb(null, Date.now() + file.originalname)
    }
});

const upload=multer({storage});

router.get('/upload',function(req,res){
   
   return res.render('ImageFile');
})

router.post('/upload',upload.single('imageFile'),function(req,res){
    console.log(req.file);
    console.log(req.body);

    res.send({"ImageFile":"Done"});
});

module.exports= router;



