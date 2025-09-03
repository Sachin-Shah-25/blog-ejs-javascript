const {Schema,model}=require('mongoose');
const {createHmac,randomBytes}=require('crypto');

const newUserSchema=new Schema({
    fullName:{
        type:String
    },
    email:{
        type:String
    },
    password:{
        type:String
    },
    profileImage:{
            type:String,
            default:'/Image/profile.png'
    },
    salt:{
        type:String
    },
    password:{
        type:String
    },
    token:{
        type:String
    }
});

newUserSchema.pre('save',async function(next){
    const getUser=this // (this means User Object)
    console.log("getPass",getUser.password);
    const salt=randomBytes(16).toString();
    console.log("salt ", salt);
    const hasPassword=createHmac('sha256',salt)
    .update(getUser.password)
    .digest('hex');
    
    console.log("password ", hasPassword);
   
    this.salt=salt;
    this.password=hasPassword;
    next();
});
newUserSchema.static('checkPassword', async function(email,password){
    const getUser= await this.findOne({email:email});
    console.log("getUser ", getUser)
    const getSalt=getUser.salt;
    const createHash=createHmac('sha256',getSalt)
    .update(password)
    .digest('hex');

    console.log(" get Pasw ",createHash);

    if(createHash!= getUser.password) return false;
    return getUser.token;
})
const createNewUser= model('AllUser',newUserSchema);
module.exports=createNewUser;