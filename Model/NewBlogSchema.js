const {Schema,model}=require('mongoose');


const newBlogSchema=new Schema({
    title:{
        type:String
    },
    body:{
        type:String
    },
    blogImage:{
        type:String
    },
    blogCreateBy:{
        type:String
    },
    
    blogCreateByImage:{
        type:String,
        default:'Image/profile.png'
    },
    token:{
        type:String
    }
});


const createNewBlog= model('AllBlogs',newBlogSchema);

module.exports=createNewBlog;