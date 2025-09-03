const jwt=require('jsonwebtoken');

function createToken(user){

const secret="NoName@#$@#%";
 const payload={
    fullName:  user.fullName,
    email:user.email 
};

return jwt.sign(payload,secret);
}
module.exports=createToken;