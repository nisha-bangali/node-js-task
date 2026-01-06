const User = require("../models/userModel")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")


const generateToken = async(user)=>{
   return jwt.sign({user : user._id}, process.env.secreteKey, {expiresIn: '7d'})
}

const registerUser = async(req, res)=> {
    const {name, email, password} = req.body;
    try{
        if(!name && !email && !password){
            return res.json({message:"All fields are require"})
        }

        const passwordHashed = await bcrypt.hash(password, 10);
        const newUser = await new User({
            name,
            email,
            password: passwordHashed
        })


        await newUser.save()
        const token = generateToken(newUser)
        res.json({message:"User created successfully", token})

    }catch(error){
        console.log(error)
        res.json({message: error})
    }
}


const loginUser = async(req,res)=>{
    const {email, password} = req.body
    try {
        if(!email || !password){
            res.json({message: "Email and password are required"})
        }
        const user = await User.findOne({email})
        if(!user){
           return res.json({message: "User not Found"})
        }
      
       const isMatched = await bcrypt.compare(password, user.password)
       if(!isMatched){
        return res.json({message: "password incorrect"})
       }

       const token = await generateToken(user)
      return res.json({message: "user login successfully", email, token})        

    } catch (error) {
        res.json({message: error})
        console.log(error)
        
    }
}

module.exports ={
    registerUser,
    loginUser,
}