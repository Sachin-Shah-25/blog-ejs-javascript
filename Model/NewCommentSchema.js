const {Schema,model}=require('mongoose');


const createNewComment= new Schema({
    comment:{
        type:String
    },
    blogId:{
        type:String
    },
    commentByName:{
        type:String,
        default:"Unknown"
    },
    commentByImage:{
        type:String,
        default:"/Image/profile.png"
    },
    commentById:{
        type:String
    },
});

const createComment=model('comment',createNewComment);
module.exports=createComment;