const jwt = require("jsonwebtoken");

const createToken = (_id)=>{
    return jwt.sign({_id}, process.env.JWT_SECRET,{
        expiresIn:"3d"              //token will be exxpiring in 3 dqys by this the user has to login again so increased security
    })
}

module.exports = createToken